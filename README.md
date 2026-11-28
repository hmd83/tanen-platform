# Tanen & TanenBase — Production Deployment Manual

<p>
  <img src="frontend/public/img/tanen-icon-logo.svg" alt="TanenBase" width="280" />
</p>

**Tanen** (`tanen.eu`) is an open-source smart bee colony monitoring web application and API backend tailored for **TanenBase** LoRaWAN hive scales (`https://github.com/hmd83/tanen`), with full **Arabic (`ar` + RTL)** and multi-language support.

---

## ملخص تنفيذي لمهندس البرمجيات (Arabic Overview)

يحتوي هذا المستودع على المشروع الكامل لمنصة **Tanen & TanenBase** مقسّماً إلى مجلدين رئيسيين:
1. **`backend/`**: الخادم الخلفي ولوحة الإدارة (**Laravel 6 / PHP 7.4**) مع قاعدة بيانات **MySQL (`utf8mb4`)** و **InfluxDB 2.x** (بيانات المستشعرات الزمنية) و **Redis** (الكاش والجلسات)، ويتضمن `TanenArabicSeeder` الذي يزرع اللغة العربية وتصنيفات أنواع الخلايا وسلالات النحل وقائمة الفحص القياسية تلقائياً عند تشغيل `php artisan migrate --seed --force`.
2. **`frontend/`**: تطبيق الويب التقدمي (**Vue.js 2 + Vuetify 2**) مع التعريب الكامل ودعم الاتجاه من اليمين إلى اليسار (**RTL**)، ومكوّن اختيار الدول متعدد اللغات، وهوية **Tanen / TanenBase** الرسمية، وإشعارات الترخيص القانونية (**GNU AGPLv3 / MIT**).

يوضّح هذا الدليل بالتفصيل خطوات النشر على السيرفر الحقيقي (Production)، وإعداد النطاقات وشهادات SSL، و**ضبط واختبار سيرفر البريد الإلكتروني (SMTP)** لتفعيل الحسابات والتنبيهات، وربط أجهزة **TanenBase** عبر شبكة TTN.

---

## 1. Repository Structure

```text
tanen-platform/
├── backend/                  # Laravel API & Admin Panel (serves https://api.tanen.eu)
│   ├── .env.example          # Production environment template (including SMTP mail settings)
│   ├── database/seeds/
│   │   ├── DatabaseSeeder.php
│   │   ├── MeasurementSeeder.php
│   │   └── TanenArabicSeeder.php   # Seeds Arabic language + hive types + bee races + checklist
│   ├── docker-compose.yml    # Local / Docker reference stack
│   └── NOTICE.md             # GNU AGPLv3 modification & attribution statement
├── frontend/                 # Vue.js Web Application (serves https://app.tanen.eu)
│   ├── .env.production.example     # Production frontend env template
│   ├── public/js/lang/ar.js        # Complete Arabic UI translation
│   └── NOTICE.md             # MIT / AGPLv3 attribution statement
├── LICENSE                   # GNU Affero General Public License v3.0 (keep intact)
└── NOTICE.md                 # Project-wide legal & attribution notice
```

---

## 2. Recommended Production Architecture & Domains

| Component | Recommended Subdomain | Technology / Version |
| :--- | :--- | :--- |
| **Web App (SPA)** | `https://app.tanen.eu` | Static build (`frontend/dist`) served by Nginx |
| **Backend API & Admin** | `https://api.tanen.eu` | PHP 7.4 (`php7.4-fpm`), Nginx, Laravel 6 |
| **Relational DB** | Internal (`127.0.0.1:3306`) | MySQL 5.7 / 8.0 or MariaDB 10.6+ (`utf8mb4_unicode_ci`) |
| **Time-Series DB** | Internal (`127.0.0.1:8086`) | InfluxDB 2.7+ (with v1 DBRP compatibility enabled) |
| **Cache & Sessions** | Internal (`127.0.0.1:6379`) | Redis 6+ |
| **Transactional Email** | Outbound SMTP (`587`/`465`) | Postmark / Brevo / Amazon SES / Mailgun / Custom `@tanen.eu` SMTP |

### Minimum Server Requirements
- **OS:** Ubuntu 22.04 / 24.04 LTS or Debian 12 (2+ vCPU, 4 GB+ RAM, 40 GB+ SSD).
- **PHP:** PHP `7.4` (`fpm`, `cli`, `mysql`, `gd`, `mbstring`, `xml`, `curl`, `zip`, `intl`, `bcmath`) + Composer 2.
  *(Note: On Ubuntu 22.04/24.04, install PHP 7.4 via `ppa:ondrej/php`, or deploy using Docker).*
- **Node.js (Build-time only):** Node `14.17.x` (via `nvm` or `docker run node:14.17.5`) to compile `frontend/dist`.

---

## 3. Step-by-Step Backend Deployment (`api.tanen.eu`)

### 3.1 Create the MySQL Database
```sql
CREATE DATABASE bee_data CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'tanen_db'@'localhost' IDENTIFIED BY 'STRONG_DB_PASSWORD_HERE';
GRANT ALL PRIVILEGES ON bee_data.* TO 'tanen_db'@'localhost';
FLUSH PRIVILEGES;
```

### 3.2 Configure `backend/.env`
Copy the template and generate the application key:
```bash
cd /var/www/tanen-platform/backend
cp .env.example .env
```

Edit `/var/www/tanen-platform/backend/.env` and set your production values:
```ini
APP_ENV=production
APP_KEY=                  # Will be populated by php artisan key:generate
APP_DEBUG=false           # IMPORTANT: Must be false in production!
APP_URL=https://api.tanen.eu
APP_NAME=Tanen
APP_LOCALE=ar

ALLOWED_ORIGINS="https://app.tanen.eu"

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=bee_data
DB_USERNAME=tanen_db
DB_PASSWORD=STRONG_DB_PASSWORD_HERE

INFLUXDB_HOST=127.0.0.1
INFLUXDB_PORT=8086
INFLUXDB_USER=tanen_influx
INFLUXDB_PASSWORD=STRONG_INFLUX_PASSWORD_HERE
INFLUXDB_SSL=false
INFLUXDB_VERIFYSSL=false
INFLUXDB_DBNAME=bee_data

CACHE_DRIVER=redis
SESSION_DRIVER=redis
QUEUE_CONNECTION=sync
REDIS_CLIENT=predis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

WEBAPP_URL="https://app.tanen.eu/"
WEBAPP_CREATE_ACCOUNT_URL="https://app.tanen.eu/sign-up"
WEBAPP_EMAIL_VERIFY_URL=sign-in
WEBAPP_PASSWORD_RESET_URL=password-reset
```

### 3.3 Install Dependencies, Migrate, and Seed (Including Arabic Taxonomy)
```bash
cd /var/www/tanen-platform/backend
composer install --no-dev --optimize-autoloader --ignore-platform-reqs
php artisan key:generate --force
php artisan storage:link
sudo chown -R www-data:www-data storage bootstrap/cache
sudo chmod -R 775 storage bootstrap/cache

# Runs all schema migrations + DeviceCorrectionSeeder + MeasurementSeeder + TanenArabicSeeder
php artisan migrate --seed --force

# IMPORTANT: Do NOT run `php artisan config:cache` (this codebase calls `env()` directly outside `config/`).
# Always clear config and application cache instead:
php artisan config:clear
php artisan cache:clear
php artisan route:cache
php artisan view:cache
```

---

## 4. Email / SMTP Server Configuration (إعداد سيرفر البريد الإلكتروني)

Tanen relies on transactional emails for **4 critical workflows**:
1. **New account email verification** (`/api/register` & `/api/email/resend`)
2. **Password reset codes & links** (`/api/password/email`)
3. **Hive sensor alerts** (swarming, sudden weight drop, low battery, temperature alerts)
4. **CSV / Excel data exports**

### 4.1 `.env` Variables to Update (`backend/.env`)
Open `/var/www/tanen-platform/backend/.env` and update the `MAIL_*` block with your real SMTP server credentials:

```ini
MAIL_DRIVER=smtp
MAIL_HOST=smtp.your-provider.com
MAIL_PORT=587
MAIL_USERNAME=your_smtp_username
MAIL_PASSWORD="your_smtp_password_or_api_key"
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@tanen.eu
MAIL_FROM_NAME="Tanen"
```

#### Common Provider Examples:
- **Custom Domain Mailbox (e.g. Hetzner / Strato / Ionos / cPanel for `@tanen.eu`):**
  - `MAIL_HOST=mail.tanen.eu` (or provider's SMTP hostname)
  - `MAIL_PORT=587` (`MAIL_ENCRYPTION=tls`) **or** `MAIL_PORT=465` (`MAIL_ENCRYPTION=ssl`)
  - `MAIL_USERNAME=noreply@tanen.eu`
  - `MAIL_PASSWORD="mailbox_password"`
- **Brevo (Sendinblue) / Mailgun / Postmark / Amazon SES (Recommended for high deliverability):**
  - **Brevo:** `MAIL_HOST=smtp-relay.brevo.com`, `MAIL_PORT=587`, `MAIL_ENCRYPTION=tls`
  - **Amazon SES (EU Central / Frankfurt):** `MAIL_HOST=email-smtp.eu-central-1.amazonaws.com`, `MAIL_PORT=587`, `MAIL_ENCRYPTION=tls`
  - **Mailgun (EU):** `MAIL_HOST=smtp.eu.mailgun.org`, `MAIL_PORT=587`, `MAIL_ENCRYPTION=tls`

> **CRITICAL — Clear Config Cache After Editing `.env`:**  
> Whenever you modify `MAIL_*` (or any `.env` value) in production, clear Laravel's config and app cache (do **not** run `php artisan config:cache`, because application classes call `env()` directly outside `config/`):
> ```bash
> cd /var/www/tanen-platform/backend
> php artisan config:clear
> php artisan cache:clear
> ```

### 4.2 Required DNS Records on `tanen.eu` (Deliverability)
To prevent verification emails from landing in Gmail/Outlook Spam folders, add these DNS records for `tanen.eu`:
1. **SPF (`TXT` on `@`):** Authorize your SMTP provider (e.g., `v=spf1 include:spf.brevo.com ~all` or `v=spf1 mx a ~all`).
2. **DKIM (`TXT` / `CNAME`):** Add the DKIM public key provided by your mail host / transactional email service.
3. **DMARC (`TXT` on `_dmarc.tanen.eu`):** `v=DMARC1; p=quarantine; rua=mailto:postmaster@tanen.eu`

### 4.3 Verify Outbound Email From the Server CLI
After updating `.env` and clearing config cache, run this one-liner to send a live test email and catch any TLS/auth errors immediately:
```bash
cd /var/www/tanen-platform/backend
php artisan tinker --execute="Mail::raw('Tanen production SMTP test successful.', function(\$m) { \$m->to('your-personal-email@example.com')->subject('Tanen SMTP Test'); });"
```

---

## 5. InfluxDB 2 Setup (With v1 Compatibility Layer)

The backend uses the InfluxDB v1 HTTP protocol (`influxdb/influxdb-php`), which InfluxDB 2.x supports natively via **DBRP (Database & Retention Policy) mapping** and **v1 Auth**:

```bash
# 1. Initialize InfluxDB 2
influx setup \
  --username tanen_influx \
  --password 'STRONG_INFLUX_PASSWORD_HERE' \
  --org tanen \
  --bucket bee_data \
  --force

# 2. Retrieve the bee_data bucket ID
BUCKET_ID=$(influx bucket list --name bee_data --hide-headers | awk '{print $1}')

# 3. Map v1 database "bee_data" (autogen) to the v2 bucket
influx v1 dbrp create \
  --db bee_data \
  --rp autogen \
  --bucket-id "$BUCKET_ID" \
  --default

# 4. Create v1 compatibility credentials matching INFLUXDB_USER / INFLUXDB_PASSWORD in backend/.env
influx v1 auth create \
  --username tanen_influx \
  --password 'STRONG_INFLUX_PASSWORD_HERE' \
  --read-bucket "$BUCKET_ID" \
  --write-bucket "$BUCKET_ID" \
  --org tanen
```

---

## 6. Frontend Build & Deployment (`app.tanen.eu`)

### 6.1 Configure `frontend/.env.production`
```bash
cd /var/www/tanen-platform/frontend
cp .env.production.example .env.production
```

Edit `frontend/.env.production`:
```ini
VUE_APP_GOOGLE_MAPS_KEY = YOUR_GOOGLE_MAPS_API_KEY
VUE_APP_API_URL = https://api.tanen.eu/api/
VUE_APP_BASE_API_URL = https://api.tanen.eu
VUE_APP_ASSETS_URL = "https://assets.beep.nl/static/app"
VUE_APP_PENSOFT_API_URL_FALLBACK = https://beep-offline-data.pensoft.net/api/scanner/
VUE_APP_API_URL_FALLBACK = https://api.tanen.eu/api/
VUE_APP_BASE_API_URL_FALLBACK = https://api.tanen.eu
VUE_APP_ASSETS_URL_FALLBACK = "https://assets.beep.nl/static/app"
VUE_APP_DASHBOARD_URL = https://app.tanen.eu/
VUE_APP_DASHBOARD_URL_FALLBACK = https://app.tanen.eu/
VUE_APP_SOURCE_CODE_URL = https://github.com/hmd83/tanen-platform
VUE_APP_HEATMAP_MAX = 500
```

### 6.2 Build the Production Bundle (`dist/`)
Using Docker (guarantees exact Node `14.17.5` compatibility without polluting host packages):
```bash
cd /var/www/tanen-platform/frontend
docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp -v "$PWD:/app" -w /app node:14.17.5 sh -c "npm install && npm run build"
```
This outputs static production assets to `/var/www/tanen-platform/frontend/dist`.

---

## 7. Nginx Server Blocks & SSL (Let's Encrypt)

### 7.1 `api.tanen.eu` (`/etc/nginx/sites-available/api.tanen.eu`)
```nginx
server {
    listen 80;
    server_name api.tanen.eu;
    root /var/www/tanen-platform/backend/public;
    index index.php index.html;

    client_max_body_size 32M;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/var/run/php/php7.4-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

### 7.2 `app.tanen.eu` (`/etc/nginx/sites-available/app.tanen.eu`)
```nginx
server {
    listen 80;
    server_name app.tanen.eu;
    root /var/www/tanen-platform/frontend/dist;
    index index.html;

    # Vue Router history mode fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(?:js|css|svg|png|jpg|jpeg|gif|ico|woff2?)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable both sites and issue SSL certificates:
```bash
sudo ln -s /etc/nginx/sites-available/api.tanen.eu /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/app.tanen.eu /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d api.tanen.eu -d app.tanen.eu
```

---

## 8. Background Scheduler (Cron) & First Superadmin User

### 8.1 Enable Laravel Scheduler (Alert Rules & Weather Sync)
Add to `crontab -e` (for user `www-data`):
```cron
* * * * * cd /var/www/tanen-platform/backend && /usr/bin/php artisan schedule:run >> /dev/null 2>&1
```

### 8.2 Promote Your First User to `superadmin`
1. Register your admin user via `https://app.tanen.eu/sign-up` and verify your email.
2. Promote that user to `superadmin` on the server:
```bash
cd /var/www/tanen-platform/backend
php artisan tinker --execute="\$u = App\User::where('email', 'admin@tanen.eu')->first(); \$u->attachRole(App\Role::where('name', 'superadmin')->first());"
```
3. Log into the backend management interface at `https://api.tanen.eu/login` (dashboard at `/dashboard`, measurements/dials/chart colors at `/en/measurement`, and Arabic translations at `/ar/translations`).

---

## 9. Connecting TanenBase Hardware via The Things Network (TTN)

1. In `https://app.tanen.eu/devices`, click **Add own device** and copy the generated **Device unique identifier (`key`)** (matching your device's TTN **DevEUI**).
2. Configure the **TanenBase** payload formatter (`tanen-decoder.js` from `https://github.com/hmd83/tanen`) in your TTN Application.
3. Configure a **TTN v3 Custom Webhook** (**JSON** format, **Uplink message** enabled with empty path) pointing to:
   - `POST https://api.tanen.eu/api/lora_sensors` (reads `end_device_ids.dev_eui` and `uplink_message.decoded_payload`, or `https://api.tanen.eu/api/lora_sensors_auth` with `Authorization: Bearer <token>` for higher rate limits).
4. Test posting a direct flat measurement from CLI (`POST /api/sensors`):
   ```bash
   curl -X POST "https://api.tanen.eu/api/sensors?key=YOUR_DEVICE_KEY&weight_kg=42.35&t=24.1&bv=4.52"
   ```

---

## 10. License Compliance Checklist Before Going Public (GNU AGPLv3 §13)

- Keep `LICENSE`, `NOTICE.md`, `backend/public/LICENSE.txt`, and the in-app **Open Source & Legal Notice** dialog intact.
- **Important (AGPLv3 Section 13):** While this repository can remain **Private** during internal staging and engineering setup, **before opening `app.tanen.eu` / `api.tanen.eu` to public users**, you **must** make the Corresponding Source Code of the deployed `backend/` and `frontend/` publicly accessible at no charge (WITHOUT `.env` secrets!) and set `VUE_APP_SOURCE_CODE_URL` in `frontend/.env.production` to point to that public repository URL.
