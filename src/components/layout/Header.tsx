import { useState } from 'react'
import { FiMenu, FiX, FiDownload } from 'react-icons/fi'
import { navItems } from '@/data/content'
import { useActiveSection } from '@/hooks'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const sectionIds = navItems.map(item => item.href.replace('#', ''))
  const activeSection = useActiveSection(sectionIds)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-md border-b border-dark-800/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="text-sm md:text-base text-dark-300">
            <span className="text-primary-400 font-medium">Desenvolvedora Full-Stack</span>
            <span className="hidden sm:inline text-dark-500 mx-2">|</span>
            <span className="hidden sm:inline">Dados & GenAI</span>
          </div>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Navegação principal">
            {navItems.map((item) => (
              <a 
                key={item.href} 
                href={item.href} 
                className={`nav-link text-sm ${activeSection === item.href.replace('#', '') ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/cv-vanessa-mendes.pdf"
              download
              className="btn-secondary flex items-center gap-2 text-sm py-2 px-4"
            >
              <FiDownload size={16} />
              Download CV
            </a>
          </nav>

          <button
            className="lg:hidden text-dark-300 hover:text-primary-400 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-dark-800 pt-4 animate-fade-in" aria-label="Menu mobile">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-link text-base ${activeSection === item.href.replace('#', '') ? 'nav-link-active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/cv-vanessa-mendes.pdf"
                download
                className="btn-secondary flex items-center justify-center gap-2 mt-2"
              >
                <FiDownload size={16} />
                Download CV
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
