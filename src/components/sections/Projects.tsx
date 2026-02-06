import { useState, useRef, TouchEvent } from 'react'
import { FiGithub, FiExternalLink, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { projects } from '@/data/content'
import { useScrollAnimation } from '@/hooks'
import Image from '@/components/ui/Image'

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const { ref, isVisible } = useScrollAnimation<HTMLElement>()

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current
    const minSwipeDistance = 50

    if (Math.abs(diff) > minSwipeDistance) {
      if (diff > 0) {
        nextProject()
      } else {
        prevProject()
      }
    }
  }

  return (
    <section 
      ref={ref}
      id="projects" 
      className={`py-20 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="container mx-auto px-4">
        <h2 className="section-title text-center mb-4">Projetos</h2>
        <p className="text-dark-400 text-center mb-12 max-w-2xl mx-auto">
          Alguns dos projetos que desenvolvi durante meus estudos e trabalho
        </p>

        {/* Desktop Carousel */}
        <div className="hidden lg:block relative">
          <div className="flex items-center gap-4">
            <button
              onClick={prevProject}
              className="p-3 rounded-full bg-dark-800 hover:bg-dark-700 text-dark-300 hover:text-primary-400 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              aria-label="Projeto anterior"
            >
              <FiChevronLeft size={24} />
            </button>

            <div 
              className="flex-1 overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {projects.map((project) => (
                  <div key={project.id} className="w-full flex-shrink-0 px-4">
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={nextProject}
              className="p-3 rounded-full bg-dark-800 hover:bg-dark-700 text-dark-300 hover:text-primary-400 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              aria-label="Próximo projeto"
            >
              <FiChevronRight size={24} />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-6" role="tablist">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                  index === currentIndex ? 'bg-primary-500 w-6' : 'bg-dark-600'
                }`}
                aria-label={`Ir para projeto ${index + 1}`}
                aria-selected={index === currentIndex}
                role="tab"
              />
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Stack with Swipe */}
        <div 
          className="lg:hidden space-y-6"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
  return (
    <article className="card overflow-hidden group">
      <div className="aspect-video bg-dark-800 rounded-lg mb-4 overflow-hidden">
        <Image 
          src={project.image} 
          alt={project.title}
          className="w-full h-full group-hover:scale-105 transition-transform duration-300"
          fallback={<span className="text-4xl">🚀</span>}
        />
      </div>
      
      <h3 className="text-xl font-semibold text-dark-100 mb-2 group-hover:text-primary-400 transition-colors">
        {project.title}
      </h3>
      
      <p className="text-dark-400 text-sm mb-4 line-clamp-2">
        {project.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-xs bg-dark-800 text-primary-400 rounded-md"
          >
            {tech}
          </span>
        ))}
      </div>
      
      <div className="flex gap-4">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-dark-400 hover:text-primary-400 transition-colors"
          >
            <FiGithub size={16} />
            Código
          </a>
        )}
        {project.deployUrl && (
          <a
            href={project.deployUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-dark-400 hover:text-accent-400 transition-colors"
          >
            <FiExternalLink size={16} />
            Demo
          </a>
        )}
      </div>
    </article>
  )
}
