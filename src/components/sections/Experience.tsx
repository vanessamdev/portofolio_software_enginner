import { experiences } from '@/data/content'
import { useScrollAnimation } from '@/hooks'
import Image from '@/components/ui/Image'
import { FiBriefcase } from 'react-icons/fi'

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>()

  return (
    <section 
      ref={ref}
      id="experience" 
      className={`py-20 bg-dark-900/30 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container mx-auto px-4">
        <h2 className="section-title text-center mb-4">Experiências</h2>
        <p className="text-dark-400 text-center mb-12 max-w-2xl mx-auto">
          Minha trajetória profissional e acadêmica
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {experiences.map((exp, index) => (
            <article 
              key={exp.id} 
              className="card group hover:scale-[1.02] transition-transform"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-dark-800">
                  {exp.logo ? (
                    <Image 
                      src={exp.logo} 
                      alt={exp.company}
                      className="w-full h-full"
                      fallback={<FiBriefcase className="text-primary-400" size={24} />}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-500/20 to-accent-500/20">
                      <FiBriefcase className="text-primary-400" size={24} />
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-dark-100 group-hover:text-primary-400 transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-primary-400 text-sm font-medium mb-1">
                    {exp.company}
                  </p>
                  <p className="text-dark-500 text-xs mb-3">
                    {exp.period}
                  </p>
                  <p className="text-dark-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
