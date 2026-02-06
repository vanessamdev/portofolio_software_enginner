import { skills, certifications } from '@/data/content'
import { useScrollAnimation } from '@/hooks'
import Image from '@/components/ui/Image'
import { 
  SiPython, SiTypescript, SiJavascript, SiReact, SiNodedotjs, 
  SiAmazonwebservices, SiDocker, SiGit, SiTerraform, SiPowerbi,
  SiFastapi, SiPostgresql
} from 'react-icons/si'

const iconMap: Record<string, React.ReactNode> = {
  'Python': <SiPython />,
  'TypeScript': <SiTypescript />,
  'JavaScript': <SiJavascript />,
  'SQL': <SiPostgresql />,
  'React': <SiReact />,
  'Node.js': <SiNodedotjs />,
  'FastAPI': <SiFastapi />,
  'AWS': <SiAmazonwebservices />,
  'Docker': <SiDocker />,
  'Git': <SiGit />,
  'Terraform': <SiTerraform />,
  'Power BI': <SiPowerbi />,
}

export default function About() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>()

  return (
    <section 
      ref={ref}
      id="about" 
      className={`py-20 bg-dark-900/30 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container mx-auto px-4">
        <h2 className="section-title text-center mb-4">Sobre Mim</h2>
        <p className="text-dark-400 text-center mb-12 max-w-2xl mx-auto">
          Conheça um pouco mais sobre minha jornada
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-dark-300 leading-relaxed">
              Atualmente, faço parte do time <span className="text-primary-400 font-medium">Data e GenIA</span>, 
              explorando soluções inteligentes e escaláveis. Possuo certificação 
              <span className="text-primary-400 font-medium"> AWS Cloud Practitioner</span>, formação em 
              Desenvolvimento Web Full Stack e AWS re/Start.
            </p>
            <p className="text-dark-300 leading-relaxed">
              Além de certificações em <span className="text-accent-400 font-medium">Oracle Foundations</span> e 
              participação em bootcamps de Análise de Dados e Desenvolvimento de Software.
            </p>
            <p className="text-dark-300 leading-relaxed">
              Fora das linhas de código, há espaço para o que me inspira: amo caminhar, ler e 
              mergulhar em boas séries. Tenho um espírito curioso e eclético, adoro aprender 
              sobre temas diversos e acredito que o conhecimento, em todas as formas, é o que 
              nos mantém em constante evolução.
            </p>

            {certifications.length > 0 && (
              <div className="pt-4">
                <h3 className="text-lg font-semibold text-dark-100 mb-4">Certificações</h3>
                <div className="flex flex-wrap gap-4">
                  {certifications.map((cert) => (
                    <a
                      key={cert.name}
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                      aria-label={cert.name}
                    >
                      <Image 
                        src={cert.image} 
                        alt={cert.name}
                        className="w-24 h-24 rounded-lg bg-dark-800/50 p-2 border border-dark-700/50 hover:border-primary-500/50 transition-all group-hover:scale-105"
                        fallback={<span className="text-2xl">🏆</span>}
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xl font-semibold text-dark-100 mb-6">
              Tecnologias & Ferramentas
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="card flex flex-col items-center gap-2 p-4 hover:scale-105 transition-transform"
                >
                  <span className="text-2xl text-primary-400">
                    {iconMap[skill.name] || '💻'}
                  </span>
                  <span className="text-xs text-dark-300 text-center">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
