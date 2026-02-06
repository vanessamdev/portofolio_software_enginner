import { useState } from 'react'
import { FiGithub, FiLinkedin, FiInstagram, FiMail, FiSend, FiArrowLeft } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { socialLinks } from '@/data/content'
import { useScrollAnimation, useContactForm } from '@/hooks'

type ContactView = 'social' | 'form'

const socialIcons = [
  { name: 'GitHub', icon: FiGithub, url: socialLinks.find(s => s.name === 'GitHub')?.url || '#', color: 'hover:text-gray-100' },
  { name: 'LinkedIn', icon: FiLinkedin, url: socialLinks.find(s => s.name === 'LinkedIn')?.url || '#', color: 'hover:text-blue-400' },
  { name: 'Instagram', icon: FiInstagram, url: socialLinks.find(s => s.name === 'Instagram')?.url || '#', color: 'hover:text-pink-400' },
  { name: 'WhatsApp', icon: FaWhatsapp, url: socialLinks.find(s => s.name === 'WhatsApp')?.url || '#', color: 'hover:text-green-400' },
]

export default function Contact() {
  const [view, setView] = useState<ContactView>('social')
  const { ref, isVisible } = useScrollAnimation<HTMLElement>()
  const { formData, emailAddress, handleChange, handleSubmit } = useContactForm()

  return (
    <section 
      ref={ref}
      id="contact" 
      className={`py-20 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container mx-auto px-4">
        <h2 className="section-title text-center mb-4">Contato</h2>
        <p className="text-dark-400 text-center mb-12 max-w-2xl mx-auto">
          Entre em contato comigo através de:
        </p>

        {view === 'social' ? (
          <div className="max-w-md mx-auto">
            <div className="flex justify-center gap-6 mb-8">
              {socialIcons.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-xl bg-dark-800/50 border border-dark-700/50 text-dark-400 ${social.color} hover:border-primary-500/30 transition-all hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500`}
                  aria-label={social.name}
                >
                  <social.icon size={28} />
                </a>
              ))}
              <button
                onClick={() => setView('form')}
                className="p-4 rounded-xl bg-dark-800/50 border border-dark-700/50 text-dark-400 hover:text-primary-400 hover:border-primary-500/30 transition-all hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                aria-label="Enviar e-mail"
              >
                <FiMail size={28} />
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <button
              onClick={() => setView('social')}
              className="flex items-center gap-2 text-dark-400 hover:text-primary-400 transition-colors mb-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
            >
              <FiArrowLeft size={18} />
              Voltar
            </button>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-dark-100">
                  Vamos conversar?
                </h3>
                <p className="text-dark-400 leading-relaxed">
                  Tem uma ideia, dúvida ou oportunidade? Fique à vontade para me escrever — 
                  será um prazer conversar com você.
                </p>
                <p className="text-dark-400 leading-relaxed">
                  Estou sempre aberta a novos desafios, colaborações e oportunidades de 
                  aprendizado. Respondo o mais rápido possível!
                </p>
                <div className="pt-4">
                  <div className="flex items-center gap-3 text-primary-400">
                    <FiMail size={20} />
                    <span>{emailAddress}</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm text-dark-300 mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-dark-300 mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm text-dark-300 mb-2">
                    Assunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    placeholder="Assunto da mensagem"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-dark-300 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-lg text-dark-100 placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                    placeholder="Sua mensagem..."
                  />
                </div>

                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <FiSend size={18} />
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
