<template>
  <v-dialog v-model="showModal" max-width="640px">
    <v-card>
      <v-card-title class="d-flex justify-space-between align-center">
        <span>{{
          isAr ? 'الترخيص والمصدر المفتوح' : 'Open Source & Legal Notice'
        }}</span>
        <v-btn icon @click="showModal = false">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text class="pt-4 text-body-2">
        <template v-if="isAr">
          <p class="mb-3">
            <strong>Tanen &amp; TanenBase</strong> (<a
              href="https://tanen.eu/ar/"
              target="_blank"
              rel="noopener noreferrer"
              >tanen.eu</a
            >) — نظام مراقبة خلايا النحل الذكي ومفتوح المصدر (معتمد من OSHWA برقم
            <code>DE000178</code>).
          </p>
          <p class="mb-3">
            <strong>إشعار حقوق النشر والتعديل (وفقاً للمادة 5 من AGPLv3):</strong><br />
            © 2026 Hussein Daj — Tanen (<a
              href="https://tanen.eu/ar/"
              target="_blank"
              rel="noopener noreferrer"
              >tanen.eu</a
            >). هذه المنصة نسخة معدّلة ومُعرّبة بتاريخ 28-11-2026 مبنية على
            منصة <strong>BEEP</strong> مفتوحة المصدر (© BEEP Foundation —
            <a
              href="https://beep.nl"
              target="_blank"
              rel="noopener noreferrer"
              >beep.nl</a
            >)، وقالب الواجهة الأمامية المرخّص بموجب MIT (© Chris Fritz)، بينما
            عتاد وبرمجيات محطة <strong>TanenBase</strong> مرخّصة بموجب
            <strong>Apache-2.0</strong> (<a
              href="https://github.com/hmd83/tanen"
              target="_blank"
              rel="noopener noreferrer"
              >github.com/hmd83/tanen</a
            >).
          </p>
          <p class="mb-3">
            <strong>الترخيص وإخلاء المسؤولية عن الضمان:</strong><br />
            يُوزّع نظام الويب والخادم بموجب رخصة
            <strong>GNU Affero General Public License v3.0 (AGPLv3)</strong>
            ورخصة <strong>MIT</strong>، ويُقدّم «كما هو»
            <strong>دون أي ضمان من أي نوع</strong> (صريح أو ضمني). يحق للمستلمين
            نسخ وتعديل وإعادة توزيع البرنامج وفق شروط رخصة GNU AGPLv3.
          </p>
          <p class="mb-1">
            <strong>الكود المصدري ونص الرخصة (المادة 13 من AGPLv3):</strong>
          </p>
          <ul>
            <li>
              <a
                :href="sourceCodeUrl"
                target="_blank"
                rel="noopener noreferrer"
                >الكود المصدري لمنصة Tanen وعتاد TanenBase (GitHub)</a
              >
            </li>
            <li>
              <a :href="licenseUrl" target="_blank" rel="noopener noreferrer"
                >عرض النص الكامل لرخصة GNU AGPLv3</a
              >
            </li>
            <li>
              المستودعات الأصلية لمشروع BEEP:
              <a
                href="https://github.com/beepnl/BEEP"
                target="_blank"
                rel="noopener noreferrer"
                >beepnl/BEEP</a
              >
              &amp;
              <a
                href="https://github.com/beepnl/beep-vue-app"
                target="_blank"
                rel="noopener noreferrer"
                >beepnl/beep-vue-app</a
              >
            </li>
          </ul>
        </template>
        <template v-else>
          <p class="mb-3">
            <strong>Tanen &amp; TanenBase</strong> (<a
              href="https://tanen.eu/en/"
              target="_blank"
              rel="noopener noreferrer"
              >tanen.eu</a
            >) — Open-source smart hive monitoring platform &amp; LoRaWAN hive
            scale (OSHWA Certified <code>DE000178</code>).
          </p>
          <p class="mb-3">
            <strong>Copyright &amp; Modification Notice (AGPLv3 §5):</strong><br />
            © 2026 Hussein Daj — Tanen (<a
              href="https://tanen.eu/en/"
              target="_blank"
              rel="noopener noreferrer"
              >tanen.eu</a
            >). Modified version (2026-11-28) based on the open-source
            <strong>BEEP</strong> platform (© BEEP Foundation —
            <a
              href="https://beep.nl"
              target="_blank"
              rel="noopener noreferrer"
              >beep.nl</a
            >) and Vue boilerplate components (© Chris Fritz, MIT License).
            <strong>TanenBase</strong> hardware &amp; firmware are licensed
            under <strong>Apache-2.0</strong> (<a
              href="https://github.com/hmd83/tanen"
              target="_blank"
              rel="noopener noreferrer"
              >github.com/hmd83/tanen</a
            >).
          </p>
          <p class="mb-3">
            <strong>License &amp; No Warranty Notice:</strong><br />
            This web platform is free software: you can redistribute it and/or
            modify it under the terms of the
            <strong>GNU Affero General Public License v3.0 (AGPLv3)</strong>.
            This program is distributed WITHOUT ANY WARRANTY; without even the
            implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR
            PURPOSE.
          </p>
          <p class="mb-1">
            <strong>Corresponding Source Code &amp; License (AGPLv3 §13):</strong>
          </p>
          <ul>
            <li>
              <a
                :href="sourceCodeUrl"
                target="_blank"
                rel="noopener noreferrer"
                >Tanen &amp; TanenBase Source Repositories (GitHub)</a
              >
            </li>
            <li>
              <a :href="licenseUrl" target="_blank" rel="noopener noreferrer"
                >View Full GNU AGPLv3 License</a
              >
            </li>
            <li>
              Upstream BEEP repositories:
              <a
                href="https://github.com/beepnl/BEEP"
                target="_blank"
                rel="noopener noreferrer"
                >beepnl/BEEP</a
              >
              &amp;
              <a
                href="https://github.com/beepnl/beep-vue-app"
                target="_blank"
                rel="noopener noreferrer"
                >beepnl/beep-vue-app</a
              >
            </li>
          </ul>
        </template>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn text color="accent" @click="showModal = false">
          {{ $t('Close') }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'LegalNoticeDialog',
  props: {
    value: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    showModal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      },
    },
    isAr() {
      const locale = this.$i18n && this.$i18n.locale
      return (
        typeof locale === 'string' &&
        (locale === 'ar' || locale.toLowerCase().startsWith('ar-'))
      )
    },
    baseApiUrl() {
      return (
        process.env.VUE_APP_BASE_API_URL ||
        process.env.VUE_APP_BASE_API_URL_FALLBACK ||
        'http://localhost:8087'
      )
    },
    licenseUrl() {
      return `${this.baseApiUrl.replace(/\/$/, '')}/LICENSE.txt`
    },
    sourceCodeUrl() {
      return (
        process.env.VUE_APP_SOURCE_CODE_URL || 'https://github.com/hmd83/tanen'
      )
    },
  },
}
</script>
