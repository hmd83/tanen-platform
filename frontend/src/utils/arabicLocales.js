const ARABIC_WEEKDAYS = [
  'الأحد',
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
]

// Luxon Info.weekdays() uses ISO Monday-first order (1=Monday .. 7=Sunday)
const ARABIC_WEEKDAYS_ISO = [
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
  'الأحد',
]

const ARABIC_WEEKDAYS_MIN = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س']

let activeAppLocale = 'ar'

export function setActiveLocale(locale) {
  if (typeof locale === 'string' && locale) {
    activeAppLocale = locale
  }
}

export function getActiveLocale() {
  return activeAppLocale
}

export const ARABIC_VARIANTS = [
  {
    lang: 'ar',
    title: 'العربية (عامة)',
    subtitle: 'الشهر الأول، الشهر الثاني، الشهر الثالث...',
    isHijri: false,
    months: [
      'الشهر الأول',
      'الشهر الثاني',
      'الشهر الثالث',
      'الشهر الرابع',
      'الشهر الخامس',
      'الشهر السادس',
      'الشهر السابع',
      'الشهر الثامن',
      'الشهر التاسع',
      'الشهر العاشر',
      'الشهر الحادي عشر',
      'الشهر الثاني عشر',
    ],
  },
  {
    lang: 'ar-SY',
    title: 'العربية - بلاد الشام',
    subtitle: 'الأشهر السريانية (كانون الثاني، شباط...)',
    isHijri: false,
    months: [
      'كانون الثاني',
      'شباط',
      'آذار',
      'نيسان',
      'أيار',
      'حزيران',
      'تموز',
      'آب',
      'أيلول',
      'تشرين الأول',
      'تشرين الثاني',
      'كانون الأول',
    ],
  },
  {
    lang: 'ar-SA',
    title: 'العربية - دول الخليج',
    subtitle: 'التاريخ الهجري (محرم، صفر، رمضان...)',
    isHijri: true,
    months: [
      'محرم',
      'صفر',
      'ربيع الأول',
      'ربيع الآخر',
      'جمادى الأولى',
      'جمادى الآخرة',
      'رجب',
      'شعبان',
      'رمضان',
      'شوال',
      'ذو القعدة',
      'ذو الحجة',
    ],
  },
  {
    lang: 'ar-EG',
    title: 'العربية - مصر',
    subtitle: 'يناير، فبراير، مارس، أبريل...',
    isHijri: false,
    months: [
      'يناير',
      'فبراير',
      'مارس',
      'أبريل',
      'مايو',
      'يونيو',
      'يوليو',
      'أغسطس',
      'سبتمبر',
      'أكتوبر',
      'نوفمبر',
      'ديسمبر',
    ],
  },
  {
    lang: 'ar-TN',
    title: 'العربية - تونس والجزائر',
    subtitle: 'جانفي، فيفري، أفريل، جويلية...',
    isHijri: false,
    months: [
      'جانفي',
      'فيفري',
      'مارس',
      'أفريل',
      'ماي',
      'جوان',
      'جويلية',
      'أوت',
      'سبتمبر',
      'أكتوبر',
      'نوفمبر',
      'ديسمبر',
    ],
  },
  {
    lang: 'ar-MA',
    title: 'العربية - المغرب',
    subtitle: 'يناير، فبراير، يوليوز، غشت، شتنبر...',
    isHijri: false,
    months: [
      'يناير',
      'فبراير',
      'مارس',
      'أبريل',
      'ماي',
      'يونيو',
      'يوليوز',
      'غشت',
      'شتنبر',
      'أكتوبر',
      'نونبر',
      'دجنبر',
    ],
  },
]

const VARIANT_MAP = ARABIC_VARIANTS.reduce((acc, variant) => {
  acc[variant.lang.toLowerCase()] = variant
  return acc
}, {})

export const HIJRI_MONTHS = VARIANT_MAP['ar-sa'].months

export function isArabicLocale(locale) {
  if (typeof locale !== 'string') return false
  const lower = locale.toLowerCase()
  return lower === 'ar' || lower.startsWith('ar-')
}

export function isHijriLocale(locale) {
  return typeof locale === 'string' && locale.toLowerCase() === 'ar-sa'
}

export function getArabicVariant(locale) {
  if (!isArabicLocale(locale)) return null
  return VARIANT_MAP[locale.toLowerCase()] || VARIANT_MAP.ar
}

export function getBaseLocale(locale) {
  if (isArabicLocale(locale)) return 'ar'
  return locale
}

export function getNumberLocale(locale) {
  if (isArabicLocale(locale)) return 'ar-u-nu-latn'
  return locale
}

export function buildArabicMessages(baseArMessages) {
  return ARABIC_VARIANTS.reduce((acc, variant) => {
    acc[variant.lang] = {
      ...baseArMessages,
      monthsFull: [...variant.months],
      monthsShort: [...variant.months],
    }
    return acc
  }, {})
}

export function formatArabicLuxonDateTime(dt, formatOpts) {
  const variant = getArabicVariant(activeAppLocale)
  const opts =
    formatOpts && typeof formatOpts === 'object'
      ? formatOpts
      : { year: 'numeric', month: 'long', day: 'numeric' }

  const hasYear = Boolean(opts.year || opts.dateStyle)
  const hasMonth = Boolean(opts.month || opts.dateStyle)
  const hasDay = Boolean(opts.day || opts.dateStyle)
  const hasWeekday = Boolean(opts.weekday)
  const hasTime = Boolean(
    opts.hour || opts.minute || opts.second || opts.timeStyle
  )
  const hasSeconds = Boolean(opts.second)

  const timePart = hasTime
    ? `${pad2(dt.hour)}:${pad2(dt.minute)}${
        hasSeconds ? ':' + pad2(dt.second) : ''
      }`
    : ''

  if (!hasYear && !hasMonth && !hasDay && !hasWeekday && hasTime) {
    return timePart
  }

  const weekdayName = hasWeekday ? ARABIC_WEEKDAYS_ISO[dt.weekday - 1] : null
  let dateParts

  if (variant.isHijri) {
    const h = getHijriParts(dt.year, dt.month, dt.day)
    const monthName = HIJRI_MONTHS[h.month - 1] || HIJRI_MONTHS[0]
    dateParts = [
      weekdayName,
      hasDay ? String(h.day) : null,
      hasMonth ? monthName : null,
      hasYear ? `${h.year} هـ` : null,
    ]
  } else {
    const monthName = variant.months[dt.month - 1] || variant.months[0]
    dateParts = [
      weekdayName,
      hasDay ? String(dt.day) : null,
      hasMonth ? monthName : null,
      hasYear ? String(dt.year) : null,
    ]
  }

  const dateText = dateParts.filter(Boolean).join(' ')
  return timePart ? `${dateText} ${timePart}`.trim() : dateText
}

export function registerArabicLuxonLocales(DateTime, Info, DatetimeComponent) {
  if (Info && !Info._tanenArabicPatched) {
    const origMonths = Info.months.bind(Info)
    Info.months = function(length, opts) {
      if (isArabicLocale(activeAppLocale)) {
        const variant = getArabicVariant(activeAppLocale)
        return [...variant.months]
      }
      return origMonths(length, opts)
    }

    const origWeekdays = Info.weekdays.bind(Info)
    Info.weekdays = function(length, opts) {
      if (isArabicLocale(activeAppLocale)) {
        return [...ARABIC_WEEKDAYS_ISO]
      }
      return origWeekdays(length, opts)
    }

    Info._tanenArabicPatched = true
  }

  if (DateTime && DateTime.prototype && !DateTime.prototype._tanenArabicPatched) {
    const origToLocaleString = DateTime.prototype.toLocaleString
    DateTime.prototype.toLocaleString = function(formatOpts) {
      if (isArabicLocale(activeAppLocale) && this.isValid) {
        return formatArabicLuxonDateTime(this, formatOpts)
      }
      return origToLocaleString.call(this, formatOpts)
    }
    DateTime.prototype._tanenArabicPatched = true
  }

  if (
    DatetimeComponent &&
    DatetimeComponent.components &&
    DatetimeComponent.components.DatetimePopup &&
    DatetimeComponent.components.DatetimePopup.components
  ) {
    const popupComponents =
      DatetimeComponent.components.DatetimePopup.components
    const calendarComp = popupComponents.DatetimeCalendar
    const monthPickerComp = popupComponents.DatetimeMonthPicker

    if (
      calendarComp &&
      calendarComp.computed &&
      !calendarComp._tanenHijriPatched
    ) {
      const origMonthName = calendarComp.computed.monthName
      calendarComp.computed.monthName = function() {
        if (isHijriLocale(activeAppLocale)) {
          const first = getHijriParts(this.newYear, this.newMonth, 1)
          const lastDay = new Date(
            Date.UTC(this.newYear, this.newMonth, 0)
          ).getUTCDate()
          const last = getHijriParts(this.newYear, this.newMonth, lastDay)
          const m1 = HIJRI_MONTHS[first.month - 1]
          const m2 = HIJRI_MONTHS[last.month - 1]
          if (first.month === last.month && first.year === last.year) {
            return `${m1} (${first.year} هـ) /`
          }
          if (first.year === last.year) {
            return `${m1} - ${m2} (${first.year} هـ) /`
          }
          return `${m1} ${first.year} - ${m2} ${last.year} هـ /`
        }
        return origMonthName.call(this)
      }
      calendarComp._tanenHijriPatched = true
    }

    if (
      monthPickerComp &&
      monthPickerComp.computed &&
      !monthPickerComp._tanenHijriPatched
    ) {
      const origMonthsComputed = monthPickerComp.computed.months
      monthPickerComp.computed.months = function() {
        const items = origMonthsComputed.call(this)
        if (isHijriLocale(activeAppLocale)) {
          return items.map((item) => {
            const mid = getHijriParts(this.year, item.number, 15)
            return {
              ...item,
              label: `${HIJRI_MONTHS[mid.month - 1]} (${mid.year} هـ)`,
            }
          })
        }
        return items
      }
      monthPickerComp._tanenHijriPatched = true
    }
  }
}

let hijriFormatter = null

function getHijriFormatter() {
  if (hijriFormatter) return hijriFormatter
  const calendars = ['en-u-ca-islamic-umalqura-nu-latn', 'en-u-ca-islamic-nu-latn']
  for (const tag of calendars) {
    try {
      const fmt = new Intl.DateTimeFormat(tag, {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        timeZone: 'UTC',
      })
      const parts = fmt.formatToParts(new Date(Date.UTC(2026, 10, 29, 12, 0, 0)))
      const yearPart = parts.find((p) => p.type === 'year')
      if (yearPart && parseInt(yearPart.value, 10) < 1700) {
        hijriFormatter = fmt
        return hijriFormatter
      }
    } catch (e) {
      // try next calendar fallback
    }
  }
  return null
}

export function getHijriParts(year, month, day) {
  const fmt = getHijriFormatter()
  if (!fmt) {
    return { year, month, day }
  }
  const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0))
  const parts = fmt.formatToParts(date)
  const map = {}
  parts.forEach((p) => {
    map[p.type] = p.value
  })
  return {
    year: parseInt(map.year, 10),
    month: parseInt(map.month, 10),
    day: parseInt(map.day, 10),
  }
}

function pad2(n) {
  return n < 10 ? '0' + n : String(n)
}

function stripBracketLiterals(fmt) {
  return fmt.replace(/\[[^\]]*\]/g, '')
}

function isHumanLocalizedDateFormat(fmt) {
  if (typeof fmt !== 'string' || !fmt) return false
  const stripped = stripBracketLiterals(fmt)
  return /\b(LLLL|llll|LLL|lll|LL|ll|L|l)\b/.test(stripped) || /M{3,4}/.test(stripped)
}

function expandHijriShorthand(fmt) {
  return fmt.replace(/\[[^\]]*\]|LLLL|llll|LLL|lll|LL|ll|L|l/g, (token) => {
    if (token.startsWith('[')) return token
    switch (token) {
      case 'LLLL':
      case 'llll':
        return 'dddd D MMMM YYYY HH:mm'
      case 'LLL':
      case 'lll':
        return 'D MMMM YYYY HH:mm'
      case 'LL':
      case 'll':
        return 'D MMMM YYYY'
      case 'L':
      case 'l':
        return 'D/M/YYYY'
      default:
        return token
    }
  })
}

export function formatHijriMoment(momentInstance, inputString, origFormat) {
  if (!momentInstance.isValid()) {
    return origFormat.call(momentInstance, inputString)
  }
  const hijri = getHijriParts(
    momentInstance.year(),
    momentInstance.month() + 1,
    momentInstance.date()
  )
  const monthName = HIJRI_MONTHS[hijri.month - 1] || HIJRI_MONTHS[0]
  const expanded = expandHijriShorthand(inputString)
  const rewritten = expanded.replace(
    /\[[^\]]*\]|YYYY|YY|MMMM|MMM|MM|M|DD|D/g,
    (token) => {
      if (token.startsWith('[')) return token
      switch (token) {
        case 'YYYY':
          return `[${hijri.year} هـ]`
        case 'YY':
          return `[${String(hijri.year).slice(-2)}]`
        case 'MMMM':
        case 'MMM':
          return `[${monthName}]`
        case 'MM':
          return `[${pad2(hijri.month)}]`
        case 'M':
          return `[${hijri.month}]`
        case 'DD':
          return `[${pad2(hijri.day)}]`
        case 'D':
          return `[${hijri.day}]`
        default:
          return token
      }
    }
  )
  return origFormat.call(momentInstance, rewritten)
}

export function registerArabicMomentLocales(moment) {
  const prevLocale = moment.locale()

  const baseConfig = {
    weekdays: ARABIC_WEEKDAYS,
    weekdaysShort: ARABIC_WEEKDAYS,
    weekdaysMin: ARABIC_WEEKDAYS_MIN,
    longDateFormat: {
      LT: 'HH:mm',
      LTS: 'HH:mm:ss',
      L: 'D/M/YYYY',
      LL: 'D MMMM YYYY',
      LLL: 'D MMMM YYYY HH:mm',
      LLLL: 'dddd D MMMM YYYY HH:mm',
    },
    postformat: (string) => string,
  }

  // Update base 'ar' (General Arabic: numbered months, full names, Western Arabic numerals 0-9)
  const generalAr = VARIANT_MAP.ar
  moment.updateLocale('ar', {
    ...baseConfig,
    months: generalAr.months,
    monthsShort: generalAr.months,
  })

  // Register regional Arabic variants inheriting plural/relativeTime/calendar rules from 'ar'
  ARABIC_VARIANTS.filter((v) => v.lang !== 'ar').forEach((variant) => {
    const code = variant.lang.toLowerCase()
    const localeConfig = {
      ...baseConfig,
      months: variant.months,
      monthsShort: variant.months,
    }
    if (moment.locales().includes(code)) {
      moment.updateLocale(code, localeConfig)
    } else {
      moment.defineLocale(code, {
        parentLocale: 'ar',
        ...localeConfig,
      })
    }
  })

  // Patch moment.fn.format once so Gulf Arabic (ar-SA) formats localized human dates in Hijri
  // while keeping machine/ISO formats (YYYY-MM-DD, YYYY-MM-DD HH:mm:ss, etc.) in Gregorian.
  if (!moment.fn._tanenHijriPatched) {
    const origFormat = moment.fn.format
    moment.fn.format = function(inputString) {
      if (
        isHijriLocale(this.locale()) &&
        isHumanLocalizedDateFormat(inputString)
      ) {
        return formatHijriMoment(this, inputString, origFormat)
      }
      return origFormat.call(this, inputString)
    }
    moment.fn._tanenHijriPatched = true
  }

  moment.locale(prevLocale)
}

function parseIsoParts(iso) {
  const parts = String(iso)
    .trim()
    .split(' ')[0]
    .split('-')
    .map((v) => parseInt(v, 10))
  return {
    year: parts[0],
    month: parts[1] || null,
    day: parts[2] || null,
  }
}

export function getVuetifyDatePickerFormatters(locale) {
  if (!isArabicLocale(locale)) {
    return {
      headerDateFormat: undefined,
      monthFormat: undefined,
      titleDateFormat: undefined,
      dayFormat: undefined,
      yearFormat: undefined,
    }
  }

  const variant = getArabicVariant(locale)

  if (variant.isHijri) {
    const formatHijriTitle = (iso) => {
      if (Array.isArray(iso)) {
        return iso.map((item) => formatHijriTitle(item)).join(' - ')
      }
      const { year, month, day } = parseIsoParts(iso)
      if (!month) {
        return `${getHijriParts(year, 7, 1).year} هـ`
      }
      if (!day) {
        const mid = getHijriParts(year, month, 15)
        return `${HIJRI_MONTHS[mid.month - 1]} ${mid.year} هـ`
      }
      const h = getHijriParts(year, month, day)
      return `${h.day} ${HIJRI_MONTHS[h.month - 1]} ${h.year} هـ`
    }

    return {
      headerDateFormat(iso) {
        const { year, month } = parseIsoParts(iso)
        if (!month) {
          const startY = getHijriParts(year, 1, 1).year
          const endY = getHijriParts(year, 12, 31).year
          return startY === endY ? `${startY} هـ` : `${startY} - ${endY} هـ`
        }
        const first = getHijriParts(year, month, 1)
        const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
        const last = getHijriParts(year, month, lastDay)
        const m1 = HIJRI_MONTHS[first.month - 1]
        const m2 = HIJRI_MONTHS[last.month - 1]
        if (first.month === last.month && first.year === last.year) {
          return `${m1} ${first.year} هـ`
        }
        if (first.year === last.year) {
          return `${m1} - ${m2} ${first.year} هـ`
        }
        return `${m1} ${first.year} - ${m2} ${last.year} هـ`
      },
      monthFormat(iso) {
        const { year, month } = parseIsoParts(iso)
        const mid = getHijriParts(year, month || 1, 15)
        return HIJRI_MONTHS[mid.month - 1]
      },
      titleDateFormat: formatHijriTitle,
      dayFormat(iso) {
        const { year, month, day } = parseIsoParts(iso)
        const h = getHijriParts(year, month || 1, day || 1)
        return String(h.day)
      },
      yearFormat(iso) {
        const { year } = parseIsoParts(iso)
        const startY = getHijriParts(year, 1, 1).year
        const endY = getHijriParts(year, 12, 31).year
        return startY === endY ? `${startY} هـ` : `${startY}/${endY} هـ`
      },
    }
  }

  const formatGregorianTitle = (iso) => {
    if (Array.isArray(iso)) {
      return iso.map((item) => formatGregorianTitle(item)).join(' - ')
    }
    const { year, month, day } = parseIsoParts(iso)
    if (!month) return String(year)
    if (!day) return `${variant.months[month - 1]} ${year}`
    return `${day} ${variant.months[month - 1]} ${year}`
  }

  return {
    headerDateFormat(iso) {
      const { year, month } = parseIsoParts(iso)
      if (!month) return String(year)
      return `${variant.months[month - 1]} ${year}`
    },
    monthFormat(iso) {
      const { month } = parseIsoParts(iso)
      return variant.months[(month || 1) - 1]
    },
    titleDateFormat: formatGregorianTitle,
    dayFormat(iso) {
      const { day } = parseIsoParts(iso)
      return String(day)
    },
    yearFormat(iso) {
      const { year } = parseIsoParts(iso)
      return String(year)
    },
  }
}
