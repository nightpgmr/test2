export const fa = {
  app: {
    name: 'دکترپلاس',
    description: 'پلتفرم جامع نوبت‌دهی، مدیریت مطب و ارتباط پزشک با بیمار',
  },
  nav: {
    home: 'خانه',
    doctors: 'پزشکان',
    specialties: 'تخصص‌ها',
    signIn: 'ورود',
    doctorLogin: 'ورود پزشک',
    bookAppointment: 'رزرو نوبت',
  },
  home: {
    loading: 'در حال بارگذاری محتوا...',
    loadError: 'بارگذاری محتوای صفحه اصلی با خطا مواجه شد.',
    retry: 'تلاش مجدد',
  },
  notFound: {
    code: '۴۰۴',
    title: 'صفحه پیدا نشد',
    message: 'صفحه‌ای که به دنبال آن هستید وجود ندارد یا جابه‌جا شده است.',
    backHome: 'بازگشت به خانه',
  },
  theme: {
    switchToLight: 'تغییر به حالت روشن',
    switchToDark: 'تغییر به حالت تاریک',
  },
  footer: {
    builtWith: 'ساخته‌شده با لاراول ۱۲ و ویو ۳',
    tagline: 'پلتفرم نوبت‌دهی و مدیریت مطب برای پزشکان',
  },
  routes: {
    home: 'خانه',
    login: 'ورود',
    bookAppointment: 'رزرو نوبت',
    doctorRegister: 'ثبت‌نام پزشک',
    notFound: 'صفحه پیدا نشد',
  },
  login: {
    title: 'ورود به حساب کاربری',
    subtitle: 'برای رزرو نوبت یا مدیریت مطب وارد شوید',
    email: 'ایمیل',
    password: 'رمز عبور',
    submit: 'ورود',
    doctorRegister: 'ثبت‌نام پزشک',
    patientHint: 'بیمار هستید؟ پس از ورود می‌توانید نوبت رزرو کنید.',
  },
  booking: {
    title: 'رزرو نوبت آنلاین',
    subtitle: 'اطلاعات خود را وارد کنید تا نزدیک‌ترین زمان خالی را دریافت کنید',
    fullName: 'نام و نام خانوادگی',
    phone: 'شماره موبایل',
    specialty: 'تخصص مورد نظر',
    specialtyPlaceholder: 'مثلاً قلب و عروق',
    date: 'تاریخ ترجیحی',
    submit: 'ثبت درخواست نوبت',
    success: 'درخواست نوبت شما با موفقیت ثبت شد.',
  },
  doctorRegister: {
    title: 'ثبت‌نام پزشکان',
    subtitle: 'به شبکه دکترپلاس بپیوندید و مطب خود را آنلاین کنید',
    fullName: 'نام و نام خانوادگی',
    email: 'ایمیل',
    phone: 'شماره موبایل',
    specialty: 'تخصص',
    license: 'شماره نظام پزشکی',
    submit: 'ارسال درخواست عضویت',
    success: 'درخواست عضویت شما ثبت شد. به زودی با شما تماس می‌گیریم.',
  },
  api: {
    success: 'موفق',
    created: 'با موفقیت ایجاد شد',
    unexpectedError: 'خطای غیرمنتظره‌ای رخ داد.',
    healthy: 'سامانه سالم است.',
  },
} as const

export type TranslationKey = {
  [K in keyof typeof fa]: {
    [P in keyof (typeof fa)[K]]: (typeof fa)[K][P] extends string
      ? `${K & string}.${P & string}`
      : {
          [Q in keyof (typeof fa)[K][P]]: `${K & string}.${P & string}.${Q & string}`
        }[keyof (typeof fa)[K][P]]
  }[keyof (typeof fa)[K]]
}[keyof typeof fa]

function resolvePath(obj: Record<string, unknown>, path: string): string {
  const value = path.split('.').reduce<unknown>((current, key) => {
    if (current && typeof current === 'object' && key in current) {
      return (current as Record<string, unknown>)[key]
    }

    return undefined
  }, obj)

  return typeof value === 'string' ? value : path
}

export function t(key: string): string {
  return resolvePath(fa as unknown as Record<string, unknown>, key)
}

export function initI18n(): void {
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
}
