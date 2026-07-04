export type FeatureIconName =
  | 'calendar'
  | 'user'
  | 'folder'
  | 'video'
  | 'prescription'
  | 'chart'

export interface HomepageHero {
  badge: string
  title: string
  subtitle: string
  primary_button: string
  secondary_button: string
}

export interface HomepageStat {
  key: string
  value: string
  label: string
}

export interface HomepageFeature {
  icon: FeatureIconName
  title: string
  description: string
}

export interface HomepageStep {
  step: string
  title: string
  description: string
}

export interface HomepageSection<T> {
  title: string
  subtitle: string
  items: T[]
}

export interface HomepageCta {
  title: string
  subtitle: string
  button_label: string
}

export interface HomepageData {
  hero: HomepageHero
  stats: HomepageStat[]
  features: HomepageSection<HomepageFeature>
  steps: HomepageSection<HomepageStep>
  cta: HomepageCta
}
