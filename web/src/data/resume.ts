import data from './resume.json'

export interface Link {
  label: string
  url: string
}

export interface Experience {
  period: string
  position: string
  organization: string
  employment: string | null
  description: string
  overlapNote: string | null
}

export interface Award {
  title: string
  year: string
}

export interface Recognition {
  awards: { organization: string; items: Award[] }
  universityPartnership: { organization: string; position: string; year: string; note: string }
  internationalLearning: {
    event: string
    duration: string
    location: string
    organizer: string
    trainer: string
    participants: string
    role: string
    year: string | null
    note: string
  }
  mediaFeature: {
    publication: string
    url: string
    date: string
    headline: string
    credit: string
    note: string
  }
}

export interface Project {
  id: string
  no: string
  category: string
  name: string
  tagline: string
  tags: string[]
  url: string | null
  overview: string
  capabilities: string[]
  technology: string[]
  note: string | null
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface Education {
  institution: string
  qualification: string
  year: string
  note: string
}

export interface Certification {
  name: string
  provider: string
  year: string
}

export interface Resume {
  person: { name: string; title: string; tagline: string; intro: string; location: string }
  cta: { explore: string; resume: string; contact: string }
  contact: { email: string | null; phone: string | null; github: string | null; linkedin: string | null; links: Link[] }
  experience: Experience[]
  recognition: Recognition
  projects: Project[]
  skills: SkillGroup[]
  education: Education[]
  certifications: Certification[]
  languages: { name: string }[]
}

export const RESUME = data as Resume
