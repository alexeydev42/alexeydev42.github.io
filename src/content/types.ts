export type Language = 'en' | 'ru'

export type SectionId = 'about' | 'experience' | 'projects' | 'skills' | 'certificates'

export interface LocalizedText {
  en: string
  ru: string
}

export interface NavItem {
  id: SectionId
  title: string
}

export interface Project {
  id: string
  name: string
  image: string
  description: LocalizedText
  technologies: string[]
  repository: string
  demo?: string
  detailPath?: string
}

export interface SkillGroup {
  id: string
  title: LocalizedText
  skills: string[]
}

export type ContactId = 'github' | 'telegram' | 'email'
export interface Contact {
  id: ContactId
  url: string
  label: string
}

export interface HeroContent {
  name: string
  role: string
  jobSearchStatus: string
  intro: string
}

export interface SectionTitles {
  about: string
  experience: string
  projects: string
  skills: string
  certificates: string
}

export interface FooterPart {
  id: string
  text: string
  href?: string
}

export interface PortfolioContent {
  hero: HeroContent
  navigation: NavItem[]
  about: string[]
  sectionTitles: SectionTitles
  footer: FooterPart[]
  analyticsNote: string
}

export interface Certificate {
  id: string
  issuer: string
  title: LocalizedText
  image: LocalizedText
  url?: LocalizedText
  date?: string
}

export interface ExperienceEntry {
  id: string
  company: string
  url: string
  role: LocalizedText
  period: LocalizedText
  description: Record<Language, string[]>
}
