import { useState } from 'react'
import { socialLinks } from '@/data/content'

const emailAddress = socialLinks.find(s => s.name === 'E-mail')?.url.replace('mailto:', '') || ''

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

export function useContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:${emailAddress}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Nome: ${formData.name}\nE-mail: ${formData.email}\n\n${formData.message}`)}`
    window.location.href = mailtoLink
  }

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return {
    formData,
    emailAddress,
    handleChange,
    handleSubmit,
    resetForm,
  }
}
