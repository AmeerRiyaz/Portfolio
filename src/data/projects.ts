export interface Project {
  id: string
  number: string
  title: string
  summary: string
  problem: string
  architecture: string
  /** Ordered nodes rendered as a simple flow diagram. */
  diagram: string[]
  contributions: string[]
  technologies: string[]
  /**
   * Public repository or demo link. Leave undefined while the work is
   * confidential; the card then shows a "private" note instead of a link.
   */
  repoUrl?: string
}

export const projects: Project[] = [
  {
    id: 'cloud-automation',
    number: '01',
    title: 'Cloud Infrastructure Automation',
    summary:
      'Repeatable AWS infrastructure provisioned as code with Terraform and configured with Ansible.',
    problem:
      'Application deployments need cloud environments that are consistent, reviewable and quick to recreate. Provisioning them by hand does not scale across multiple projects.',
    architecture:
      'Reusable Terraform modules provision AWS networking, security and compute. Ansible then handles configuration management on top of the provisioned infrastructure.',
    diagram: ['Terraform modules', 'AWS networking & security', 'EC2 / EKS / ECS-Fargate', 'Ansible configuration'],
    contributions: [
      'Automated AWS infrastructure provisioning using Terraform.',
      'Developed reusable Terraform modules.',
      'Configured AWS networking, security, load balancing, and monitoring.',
      'Used Ansible for configuration management.',
    ],
    technologies: ['AWS', 'Terraform', 'Ansible', 'EC2', 'EKS', 'ECS/Fargate', 'VPC', 'IAM', 'CloudWatch'],
  },
  {
    id: 'kubernetes-gitops',
    number: '02',
    title: 'Kubernetes & GitOps Platform',
    summary:
      'Containerized applications migrated to Kubernetes and delivered through CI/CD and GitOps workflows.',
    problem:
      'Teams need a dependable path from source code to a running Kubernetes workload, with releases that are repeatable and traceable.',
    architecture:
      'Applications are packaged with Docker and deployed through Helm charts. GitLab CI and Jenkins build and release them, and Argo CD reconciles cluster state from Git.',
    diagram: ['Source in Git', 'GitLab CI / Jenkins', 'Helm charts', 'Argo CD', 'Kubernetes'],
    contributions: [
      'Migrated containerized applications to Kubernetes.',
      'Developed reusable Helm charts and managed releases.',
      'Built CI/CD pipelines with GitHub Actions, GitLab CI and Jenkins.',
      'Created shared Jenkins pipeline libraries.',
      'Integrated Argo CD for GitOps-based deployments.',
      'Built Kubernetes clusters on on-premise infrastructure and AWS.',
    ],
    technologies: ['Kubernetes', 'Docker', 'Helm', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Argo CD', 'Prometheus', 'Grafana'],
  },
  {
    id: 'blockchain-apps',
    number: '03',
    title: 'Distributed Blockchain Applications',
    summary:
      'Enterprise blockchain networks and the applications built on them, as an additional specialization.',
    problem:
      'Use cases such as digital identity, document verification, e-voting and supply-chain auditing need tamper-evident, multi-party records that sit alongside conventional backend systems.',
    architecture:
      'Hyperledger Fabric and Hyperledger Besu networks made up of peers, orderers, channels and smart contracts, integrated with backend services and deployed as distributed applications.',
    diagram: ['Client application', 'Backend services', 'Fabric / Besu network', 'Peers, orderers & channels', 'Smart contracts'],
    contributions: [
      'Designed Hyperledger Fabric and Hyperledger Besu network architecture.',
      'Automated provisioning of Fabric networks using Terraform and Ansible.',
      'Integrated blockchain networks with backend services.',
      'Deployed the resulting distributed applications.',
    ],
    technologies: ['Hyperledger Fabric', 'Hyperledger Besu', 'Smart Contracts', 'Solidity', 'IPFS', 'Terraform', 'Ansible'],
  },
  {
    id: 'event-driven',
    number: '04',
    title: 'Event-Driven Backend Systems',
    summary:
      'Asynchronous backend services communicating over Kafka, exposed through REST APIs.',
    problem:
      'Distributed application components need to communicate reliably without being tightly coupled to one another.',
    architecture:
      'Backend services built with FastAPI and Node.js publish and consume events over Apache Kafka, and expose REST APIs to the rest of the application.',
    diagram: ['REST APIs', 'FastAPI / Node.js services', 'Apache Kafka', 'Application components'],
    contributions: [
      'Designed Kafka-based asynchronous messaging pipelines.',
      'Built REST APIs and backend services using Python, FastAPI, Node.js, and Express.js.',
      'Integrated services with distributed application components.',
      'Worked with RDS, DynamoDB, and MongoDB.',
    ],
    technologies: ['Apache Kafka', 'Python', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'DynamoDB', 'RDS'],
  },
]
