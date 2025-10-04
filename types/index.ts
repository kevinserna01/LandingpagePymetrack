// Tipos para la landing page futurista

export type Service = {
  id: number
  title: string
  description: string
  icon: any
  features: string[]
}

export type Testimonial = {
  id: number
  name: string
  position: string
  content: string
  rating: number
}

export type Technology = {
  name: string
  color: string
}

export type TechCategory = {
  name: string
  technologies: Technology[]
}

export type ContactForm = {
  name: string
  email: string
  company: string
  service: string
  message: string
}

export type Client = {
  id: number
  name: string
  logo?: string
}
