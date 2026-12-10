import {
  Activity,
  Blocks,
  Cloud,
  Code2,
  Container,
  GitBranch,
  Layers,
  Radio,
  Server,
  Terminal,
  type LucideIcon,
} from 'lucide-react'

export interface SkillCategory {
  id: string
  name: string
  blurb: string
  icon: LucideIcon
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'cloud',
    name: 'Cloud Infrastructure (AWS)',
    blurb: 'Provisioning, securing and operating workloads on AWS.',
    icon: Cloud,
    skills: [
      'EC2', 'EKS', 'ECS/Fargate', 'Lambda', 'IAM', 'S3', 'VPC', 'Security Groups',
      'CloudWatch', 'ELB/ALB', 'Route 53', 'CloudFormation', 'Secrets Manager', 'SNS/SQS',
      'RDS', 'DynamoDB', 'Auto Scaling', 'Systems Manager', 'CloudTrail', 'WAF', 'ECR',
    ],
  },
  {
    id: 'containers',
    name: 'Containers & Orchestration',
    blurb: 'Packaging and running applications on Kubernetes.',
    icon: Container,
    skills: [
      'Docker', 'Kubernetes', 'Helm', 'Ingress', 'ConfigMaps', 'Secrets', 'RBAC', 'HPA',
      'PV/PVC', 'Deployments', 'Services',
    ],
  },
  {
    id: 'cicd',
    name: 'CI/CD & GitOps',
    blurb: 'Automated build, release and deployment workflows.',
    icon: GitBranch,
    skills: [
      'GitHub Actions', 'GitLab CI', 'Jenkins', 'Argo CD', 'Helm-based deployment automation',
      'Release management', 'Shared Jenkins libraries',
    ],
  },
  {
    id: 'iac',
    name: 'Infrastructure as Code',
    blurb: 'Repeatable infrastructure and configuration management.',
    icon: Layers,
    skills: [
      'Terraform', 'Terraform modules', 'Ansible', 'Infrastructure provisioning',
      'Configuration management',
    ],
  },
  {
    id: 'messaging',
    name: 'Messaging & Streaming',
    blurb: 'Asynchronous, event-driven communication between services.',
    icon: Radio,
    skills: ['Apache Kafka', 'ActiveMQ', 'SNS/SQS', 'Event-driven pipelines'],
  },
  {
    id: 'observability',
    name: 'Monitoring & Observability',
    blurb: 'Dashboards and metrics for running systems.',
    icon: Activity,
    skills: ['Prometheus', 'Grafana', 'AWS CloudWatch'],
  },
  {
    id: 'backend',
    name: 'Backend Development',
    blurb: 'APIs and services for distributed applications.',
    icon: Server,
    skills: [
      'Python', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Kafka', 'ActiveMQ',
    ],
  },
  {
    id: 'automation',
    name: 'Programming & Automation',
    blurb: 'Scripting and tooling that removes manual work.',
    icon: Terminal,
    skills: ['Python', 'Bash', 'Shell scripting', 'Git', 'cron jobs'],
  },
  {
    id: 'architecture',
    name: 'Architecture & Design',
    blurb: 'Technical design for distributed applications.',
    icon: Code2,
    skills: [
      'Distributed application architecture', 'Solution design', 'API contracts',
      'Event-driven architecture', 'Kubernetes deployment topology', 'Blockchain network design',
    ],
  },
  {
    id: 'blockchain',
    name: 'Blockchain Specialization',
    blurb: 'An additional specialization in enterprise distributed ledgers.',
    icon: Blocks,
    skills: ['Hyperledger Fabric', 'Hyperledger Besu', 'IPFS', 'Solidity', 'Smart Contracts'],
  },
]
