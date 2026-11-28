<template>
  <select :value="selectedCode" @change="onChange($event.target.value)">
    <option value="">{{ placeholderText }}</option>
    <option
      v-for="item in localizedCountries"
      :key="item.code"
      :value="item.code"
    >
      {{ item.name }}
    </option>
  </select>
</template>

<script>
const COUNTRY_CODES = [
  'AF', 'AX', 'AL', 'DZ', 'AS', 'AD', 'AO', 'AI', 'AQ', 'AG', 'AR', 'AM', 'AW',
  'AU', 'AT', 'AZ', 'BS', 'BH', 'BD', 'BB', 'BY', 'BE', 'BZ', 'BJ', 'BM', 'BT',
  'BO', 'BQ', 'BA', 'BW', 'BV', 'BR', 'IO', 'BN', 'BG', 'BF', 'BI', 'CV', 'KH',
  'CM', 'CA', 'KY', 'CF', 'TD', 'CL', 'CN', 'CX', 'CC', 'CO', 'KM', 'CG', 'CD',
  'CK', 'CR', 'CI', 'HR', 'CU', 'CW', 'CY', 'CZ', 'DK', 'DJ', 'DM', 'DO', 'EC',
  'EG', 'SV', 'GQ', 'ER', 'EE', 'SZ', 'ET', 'FK', 'FO', 'FJ', 'FI', 'FR', 'GF',
  'PF', 'TF', 'GA', 'GM', 'GE', 'DE', 'GH', 'GI', 'GR', 'GL', 'GD', 'GP', 'GU',
  'GT', 'GG', 'GN', 'GW', 'GY', 'HT', 'HM', 'VA', 'HN', 'HK', 'HU', 'IS', 'IN',
  'ID', 'IR', 'IQ', 'IE', 'IM', 'IL', 'IT', 'JM', 'JP', 'JE', 'JO', 'KZ', 'KE',
  'KI', 'KP', 'KR', 'KW', 'KG', 'LA', 'LV', 'LB', 'LS', 'LR', 'LY', 'LI', 'LT',
  'LU', 'MO', 'MG', 'MW', 'MY', 'MV', 'ML', 'MT', 'MH', 'MQ', 'MR', 'MU', 'YT',
  'MX', 'FM', 'MD', 'MC', 'MN', 'ME', 'MS', 'MA', 'MZ', 'MM', 'NA', 'NR', 'NP',
  'NL', 'NC', 'NZ', 'NI', 'NE', 'NG', 'NU', 'NF', 'MK', 'MP', 'NO', 'OM', 'PK',
  'PW', 'PS', 'PA', 'PG', 'PY', 'PE', 'PH', 'PN', 'PL', 'PT', 'PR', 'QA', 'RE',
  'RO', 'RU', 'RW', 'BL', 'SH', 'KN', 'LC', 'MF', 'PM', 'VC', 'WS', 'SM', 'ST',
  'SA', 'SN', 'RS', 'SC', 'SL', 'SG', 'SX', 'SK', 'SI', 'SB', 'SO', 'ZA', 'GS',
  'SS', 'ES', 'LK', 'SD', 'SR', 'SJ', 'SE', 'CH', 'SY', 'TW', 'TJ', 'TZ', 'TH',
  'TL', 'TG', 'TK', 'TO', 'TT', 'TN', 'TR', 'TM', 'TC', 'TV', 'UG', 'UA', 'AE',
  'GB', 'US', 'UM', 'UY', 'UZ', 'VU', 'VE', 'VN', 'VG', 'VI', 'WF', 'EH', 'YE',
  'ZM', 'ZW',
]

export default {
  name: 'LocalizedCountrySelect',
  props: {
    value: {
      type: String,
      default: '',
    },
    country: {
      type: String,
      default: '',
    },
    placeholder: {
      type: String,
      default: '',
    },
    usei18n: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    locale() {
      return (this.$i18n && this.$i18n.locale) || 'en'
    },
    selectedCode() {
      const code = (this.country || this.value || '').toUpperCase()
      return COUNTRY_CODES.includes(code) ? code : ''
    },
    placeholderText() {
      if (this.placeholder) {
        return this.placeholder
      }
      if (this.$t) {
        return `${this.$t('Select')} ${this.$t('Country')}`
      }
      return 'Select Country'
    },
    localizedCountries() {
      let displayNames = null
      try {
        if (typeof Intl !== 'undefined' && Intl.DisplayNames) {
          displayNames = new Intl.DisplayNames([this.locale], {
            type: 'region',
          })
        }
      } catch (e) {
        displayNames = null
      }

      return COUNTRY_CODES.map((code) => {
        let name = code
        if (displayNames) {
          try {
            name = displayNames.of(code) || code
          } catch (e) {
            name = code
          }
        }
        return { code, name }
      }).sort((a, b) => a.name.localeCompare(b.name, this.locale))
    },
  },
  methods: {
    onChange(code) {
      this.$emit('input', code)
    },
  },
}
</script>
