import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { profileImage, socialLinks } from '@/data/content'
import { useScrollAnimation } from '@/hooks'
import Image from '@/components/ui/Image'

const githubUrl = socialLinks.find(s => s.name === 'GitHub')?.url || '#'
const linkedinUrl = socialLinks.find(s => s.name === 'LinkedIn')?.url || '#'

export default function Home() {
  const { ref: textRef, isVisible: textVisible } = useScrollAnimation<HTMLDivElement>()
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation<HTMLDivElement>()

  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div 
            ref={textRef}
            className={`order-2 lg:order-1 transition-all duration-700 ${
              textVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <p className="text-primary-400 font-mono text-sm mb-4">Olá, eu sou</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark-50 mb-4">
              Vanessa Mendes
            </h1>
            <h2 className="text-xl md:text-2xl text-dark-300 mb-6">
              Desenvolvedora{' '}
              <span className="text-gradient font-semibold">Full-Stack</span>
            </h2>
            <p className="text-dark-400 text-lg leading-relaxed mb-8 max-w-lg">
              Apaixonada por tecnologia e pela constante busca por aprendizado. 
              Após mais de uma década atuando na área comercial, encontrei na 
              engenharia de software o ambiente perfeito para unir lógica, 
              criatividade e propósito.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="btn-primary">
                Ver Projetos
              </a>
              <a href="#contact" className="btn-secondary">
                Entre em Contato
              </a>
            </div>
            <div className="flex gap-4 mt-8">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-400 hover:text-primary-400 transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={24} />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-400 hover:text-primary-400 transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={24} />
              </a>
            </div>
          </div>

          <div 
            ref={imageRef}
            className={`order-1 lg:order-2 flex justify-center transition-all duration-700 delay-200 ${
              imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden border-2 border-primary-500/30 shadow-2xl shadow-primary-500/10">
                <Image 
                  src={profileImage} 
                  alt="Vanessa Mendes" 
                  className="w-full h-full"
                  fallback={<span className="text-6xl">👩‍💻</span>}
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-500 to-accent-600 rounded-xl -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 border-2 border-accent-500/50 rounded-xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
