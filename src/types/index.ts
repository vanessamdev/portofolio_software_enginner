export interface Project {
  id: string
  title: string
  description: string
  image: string
  githubUrl?: string
  deployUrl?: string
  technologies: string[]
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  description: string
  logo?: string
}

export interface Skill {
  name: string
  icon: string
  category: 'language' | 'framework' | 'tool' | 'cloud'
}

export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface Certification {
  name: string
  image: string
  url: string
}
