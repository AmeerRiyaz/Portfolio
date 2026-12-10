export const profile = {
  name: 'Shaik Ameer Riyaz',
  initials: 'SR',
  title: 'Senior Project Engineer',
  tagline: 'DevOps & Platform Engineering | Application Development',
  organization: 'C-DAC (Centre for Development of Advanced Computing)',
  organizationShort: 'C-DAC',
  location: 'Hyderabad, India',
  email: 'ameerriyaz25@gmail.com',
  phone: '+91 9676725830',
  phoneHref: 'tel:+919676725830',
  linkedin: 'https://in.linkedin.com/in/ameer-riyaz',
  github: 'https://github.com/AmeerRiyaz',
  resume: '/resume.pdf',
  resumeFileName: 'Shaik-Ameer-Riyaz-Resume.pdf',
  yearsOfExperience: '5+',
  headline: [
    'Engineering Scalable Systems.',
    'Automating Infrastructure.',
    'Building Distributed Applications.',
  ],
  intro:
    'I am a Senior Project Engineer at C-DAC with 5+ years of enterprise engineering experience in cloud infrastructure, DevOps, and distributed application development. I specialize in designing scalable systems, automating infrastructure, and building reliable application deployment platforms.',
  focusAreas: [
    'Cloud Infrastructure',
    'DevOps Engineering',
    'Platform Engineering',
    'CI/CD & GitOps',
    'Backend Development',
    'Distributed Systems',
    'Infrastructure Automation',
  ],
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'publications', label: 'Research' },
  { id: 'contact', label: 'Contact' },
] as const

export const aboutHighlights = [
  {
    icon: 'architecture',
    title: 'Architecture & design',
    text: 'Architecture and technical design of distributed applications, from service boundaries and API contracts to deployment topology.',
  },
  {
    icon: 'cloud',
    title: 'AWS infrastructure automation',
    text: 'Infrastructure provisioning automated with Terraform and Ansible, with AWS networking, security, load balancing and monitoring configured as code.',
  },
  {
    icon: 'kubernetes',
    title: 'Kubernetes & Helm',
    text: 'Containerized application migrations to Kubernetes, with Docker and Helm-based deployments across on-premise infrastructure and AWS.',
  },
  {
    icon: 'cicd',
    title: 'CI/CD & GitOps',
    text: 'GitLab CI, Jenkins and Argo CD pipelines that make releases repeatable and auditable.',
  },
  {
    icon: 'backend',
    title: 'Backend development',
    text: 'REST APIs and backend services built with Python (FastAPI) and Node.js (Express.js).',
  },
  {
    icon: 'mentor',
    title: 'Guidance & knowledge sharing',
    text: 'Technical guidance and design reviews for project engineers, plus internal sessions on Kubernetes, Docker, Helm and Ansible.',
  },
] as const

export const stats = [
  { value: '5+', label: 'Years of enterprise engineering' },
  { value: '10+', label: 'Production applications deployed' },
  { value: '3', label: 'Industry certifications' },
  { value: '1', label: 'Published research paper' },
]
