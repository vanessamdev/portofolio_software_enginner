import type { Project, Experience, NavItem, SocialLink } from '@/types'

export const navItems: NavItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Sobre Mim', href: '#about' },
  { label: 'Projetos', href: '#projects' },
  { label: 'Experiências', href: '#experience' },
  { label: 'Contato', href: '#contact' },
]

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/vanessamdev/', icon: 'github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/vanessam-mendes', icon: 'linkedin' },
  { name: 'Instagram', url: 'https://www.instagram.com/vanessam.dev/', icon: 'instagram' },
  { name: 'WhatsApp', url: 'https://wa.me/5511960001427', icon: 'whatsapp' },
  { name: 'E-mail', url: 'mailto:vanessam.mendes@outlook.com.br', icon: 'email' },
]

export const projects: Project[] = [
  {
    id: '1',
    title: 'Blog Pessoal',
    description: 'Aplicação fullstack com Java + Spring Boot, MySQL e React. Estrutura escalável e segura.',
    image: '/projects/blog_pessoal.png',
    deployUrl: 'https://frontend-blogpessoal-phi.vercel.app/',
    technologies: ['Java', 'Spring Boot', 'MySQL', 'React'],
  },
  {
    id: '2',
    title: 'Mulheres em Foco',
    description: 'E-commerce responsivo com React + TypeScript, TailwindCSS e Spring Boot. Arquitetura MVC e RESTful.',
    image: '/projects/mulheres_em_focco.png',
    deployUrl: 'https://mulheresemfoco.netlify.app/',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Spring Boot'],
  },
  {
    id: '3',
    title: 'Monitoramento e Observabilidade',
    description: 'Stack AWS (CloudWatch, CloudTrail, X-Ray, Grafana). Arquitetura otimizada para baixo custo e escalabilidade.',
    image: '/projects/monitoramento_tcc.png',
    deployUrl: 'https://l1nk.dev/monitoramento-e-observabilidade',
    technologies: ['AWS', 'CloudWatch', 'Grafana', 'X-Ray'],
  },
  {
    id: '4',
    title: 'Challenge Amigo Secreto',
    description: 'Aplicação em HTML, CSS e JS para sorteio automático. Lógica condicional e manipulação de DOM.',
    image: '/projects/amigo_secreto.png',
    deployUrl: 'https://vmendesdev.github.io/amigo_secreto_challenge_one/',
    technologies: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    id: '5',
    title: 'JS Game',
    description: 'Jogo interativo em navegador com HTML, CSS e JS puro. Foco em lógica e experiência dinâmica.',
    image: '/projects/js_game.png',
    deployUrl: 'https://js-game-one-psi.vercel.app/',
    technologies: ['JavaScript', 'HTML', 'CSS'],
  },
]

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'Mimic',
    role: 'Estagiária em Dados & GenAI',
    period: '2024 - Presente',
    description: 'Desenvolvimento de soluções com IA generativa, análise de dados e automação de processos utilizando Python e serviços AWS.',
    logo: '/logos/logo mimic.jpg',
  },
  {
    id: '2',
    company: 'Polishop',
    role: 'Vendedora',
    period: '2020 - 2024',
    description: 'Metas superadas em +120%. Ticket médio ampliado em 25% com abordagem consultiva e treinamentos em novas lojas.',
    logo: '/logos/logo polishop.jpg',
  },
  {
    id: '3',
    company: 'Empreendedora',
    role: 'Empreendedora',
    period: '2018 - 2020',
    description: 'Atuação em vendas, renegociações e atendimento. Superação de metas (+100%) e otimização de processos digitais.',
    logo: '/logos/empreendedora.jpg',
  },
]

export const certifications = [
  {
    name: 'AWS Certified Cloud Practitioner',
    image: '/images/aws-certified-cloud-practitioner.png',
    url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  },
]

export const skills = [
  { name: 'Python', category: 'language' },
  { name: 'TypeScript', category: 'language' },
  { name: 'JavaScript', category: 'language' },
  { name: 'SQL', category: 'language' },
  { name: 'React', category: 'framework' },
  { name: 'Node.js', category: 'framework' },
  { name: 'FastAPI', category: 'framework' },
  { name: 'AWS', category: 'cloud' },
  { name: 'Docker', category: 'tool' },
  { name: 'Git', category: 'tool' },
  { name: 'Terraform', category: 'tool' },
  { name: 'Power BI', category: 'tool' },
]

export const profileImage = '/images/perfil-2026.png'
export const backgroundImage = '/images/background-portfolio.png'
