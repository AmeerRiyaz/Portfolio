export interface Certification {
  name: string
  short: string
  issuer: string
  url: string
}

export const certifications: Certification[] = [
  {
    name: 'Certified Kubernetes Application Developer',
    short: 'CKAD',
    issuer: 'Credly verified badge',
    url: 'https://www.credly.com/badges/ebfce6d5-e235-4207-82f9-30904af68db5',
  },
  {
    name: 'Hyperledger Fabric Certified Practitioner',
    short: 'HFCP',
    issuer: 'Credly verified badge',
    url: 'https://www.credly.com/badges/9b81a7a3-294f-4f9b-bfde-67b0cc3b6bd1',
  },
  {
    name: 'Besu Certified Professional',
    short: 'BCP',
    issuer: 'Credly verified badge',
    url: 'https://www.credly.com/badges/f96ae64a-c0ba-4730-86f1-a619c6a26471/public_url',
  },
]

export interface EducationItem {
  degree: string
  institution: string
  detail?: string
  period: string
}

export const education: EducationItem[] = [
  {
    degree: 'M.Tech in Software Engineering',
    institution: 'BITS Pilani',
    detail: 'Work Integrated Learning Programme',
    period: '2022 – 2024',
  },
  {
    degree: 'B.Tech in Electronics and Communication Engineering',
    institution: 'Guru Nanak Institution Technical Campus, Hyderabad',
    period: '2016 – 2020',
  },
]
