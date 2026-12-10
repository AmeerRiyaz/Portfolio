export interface ExperienceGroup {
  title: string
  items: string[]
}

export interface Role {
  title: string
  organization: string
  location: string
  period: string
  current?: boolean
  groups: ExperienceGroup[]
}

export const experience: Role[] = [
  {
    title: 'Senior Project Engineer',
    organization: 'C-DAC',
    location: 'Hyderabad',
    period: 'October 2026 – Present',
    current: true,
    groups: [
      {
        title: 'Architecture & technical design',
        items: [
          'Drive architecture and technical design for distributed applications.',
          'Define service boundaries, API contracts, data layers, deployment topology, and CI/CD workflows.',
          'Design end-to-end distributed solutions using Hyperledger Fabric and Hyperledger Besu.',
        ],
      },
      {
        title: 'Technical leadership',
        items: [
          'Provide technical guidance and conduct design reviews for project engineers.',
          'Promote engineering standards and infrastructure automation.',
          'Conduct knowledge-sharing sessions on Kubernetes, Docker, Helm, Ansible, and infrastructure automation.',
        ],
      },
      {
        title: 'Research & proposals',
        items: [
          'Conduct technical research and prepare technical proposals for government and enterprise projects.',
        ],
      },
    ],
  },
  {
    title: 'Project Engineer',
    organization: 'C-DAC',
    location: 'Hyderabad',
    period: 'July 2021 – October 2026',
    groups: [
      {
        title: 'Architecture & delivery',
        items: [
          'Architected and deployed 10+ distributed applications for government and enterprise clients.',
        ],
      },
      {
        title: 'Cloud infrastructure & IaC',
        items: [
          'Automated AWS infrastructure provisioning using Terraform.',
          'Developed reusable Terraform modules.',
          'Automated provisioning of Hyperledger Fabric networks using Terraform and Ansible.',
          'Configured AWS networking, security, load balancing, and monitoring.',
        ],
      },
      {
        title: 'Kubernetes & containers',
        items: [
          'Migrated containerized applications to Kubernetes.',
          'Developed reusable Helm charts for Kubernetes deployments.',
          'Built highly available and standard Kubernetes clusters on on-premise infrastructure and AWS.',
        ],
      },
      {
        title: 'CI/CD & GitOps',
        items: [
          'Built GitLab CI/CD and Jenkins pipelines.',
          'Worked with GitHub Actions for CI/CD automation.',
          'Created shared Jenkins pipeline libraries.',
          'Integrated Argo CD for GitOps-based Kubernetes deployments.',
        ],
      },
      {
        title: 'Messaging, observability & automation',
        items: [
          'Designed Kafka-based asynchronous messaging pipelines.',
          'Implemented Prometheus and Grafana dashboards.',
          'Developed Bash automation scripts.',
        ],
      },
      {
        title: 'Backend development',
        items: [
          'Built REST APIs and backend services using Node.js, Python, FastAPI, and Express.js.',
          'Worked with RDS, DynamoDB, and MongoDB.',
        ],
      },
    ],
  },
]
