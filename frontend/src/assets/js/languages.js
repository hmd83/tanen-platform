import { ARABIC_VARIANTS } from '@utils/arabicLocales'

const ARABIC_REGION_MAP = {
  'ar-sy': 'ar-SY',
  'ar-lb': 'ar-SY',
  'ar-jo': 'ar-SY',
  'ar-ps': 'ar-SY',
  'ar-iq': 'ar-SY',
  'ar-sa': 'ar-SA',
  'ar-ae': 'ar-SA',
  'ar-kw': 'ar-SA',
  'ar-qa': 'ar-SA',
  'ar-bh': 'ar-SA',
  'ar-om': 'ar-SA',
  'ar-ye': 'ar-SA',
  'ar-eg': 'ar-EG',
  'ar-sd': 'ar-EG',
  'ar-tn': 'ar-TN',
  'ar-dz': 'ar-TN',
  'ar-ma': 'ar-MA',
}

const languages = {
  arabicLanguageArray: ARABIC_VARIANTS.map((variant) => ({
    lang: variant.lang,
    title: variant.title,
    subtitle: variant.subtitle,
    group: 'ar',
  })),
  otherLanguageArray: [
    { lang: 'nl', title: 'Nederlands' },
    { lang: 'cs', title: 'Čeština' },
    { lang: 'de', title: 'Deutsch' },
    { lang: 'en', title: 'English' },
    { lang: 'fr', title: 'Français' },
    { lang: 'el', title: 'Ελληνικά' },
    { lang: 'it', title: 'Italiano' },
    { lang: 'nb', title: 'Norsk bokmål' },
    // { lang: 'pl', title: 'Polski' },
    { lang: 'pt', title: 'Português' },
    { lang: 'ro', title: 'Română' },
    { lang: 'ru', title: 'Русский' },
    { lang: 'es', title: 'Spanish' },
    { lang: 'fi', title: 'Suomi' },
    { lang: 'sv', title: 'Svenska' },
    { lang: 'ua', title: 'Українська' },
  ],
  languageArray: [
    ...ARABIC_VARIANTS.map((variant) => ({
      lang: variant.lang,
      title: variant.title,
      subtitle: variant.subtitle,
      group: 'ar',
    })),
    { lang: 'nl', title: 'Nederlands' },
    { lang: 'cs', title: 'Čeština' },
    { lang: 'de', title: 'Deutsch' },
    { lang: 'en', title: 'English' },
    { lang: 'fr', title: 'Français' },
    { lang: 'el', title: 'Ελληνικά' },
    { lang: 'it', title: 'Italiano' },
    { lang: 'nb', title: 'Norsk bokmål' },
    // { lang: 'pl', title: 'Polski' },
    { lang: 'pt', title: 'Português' },
    { lang: 'ro', title: 'Română' },
    { lang: 'ru', title: 'Русский' },
    { lang: 'es', title: 'Spanish' },
    { lang: 'fi', title: 'Suomi' },
    { lang: 'sv', title: 'Svenska' },
    { lang: 'ua', title: 'Українська' },
  ],
  unpublishedLanguageArray: [
    { lang: 'bg', title: 'Български' },
    { lang: 'pl', title: 'Polski' },
    // { lang: 'en-US', title: 'English US' },
  ],
  checkBrowserLanguage() {
    let matched = 'en' // fallback
    const navLanguage = navigator.language
    if (navLanguage) {
      const lowerNav = navLanguage.toLowerCase()
      if (lowerNav === 'ar' || lowerNav.startsWith('ar-')) {
        return ARABIC_REGION_MAP[lowerNav] || 'ar'
      }
      const languagePartials = lowerNav.split('-')[0]
      this.otherLanguageArray.map((language) => {
        if (language.lang.toLowerCase() === lowerNav) {
          matched = language.lang
        } else if (language.lang.toLowerCase() === languagePartials) {
          matched = language.lang
        } else if (
          language.lang.toLowerCase().split('-')[0] === languagePartials
        ) {
          matched = language.lang
        }
        return matched
      })
      return matched
    } else {
      return matched // fallback
    }
  },
}

export default languages
