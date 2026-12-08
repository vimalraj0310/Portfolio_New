export interface EducationEntry {
  degree: string
  institution: string
  period: string
  detail: string
}

export interface TrainingEntry {
  title: string
  institution: string
  location: string
  description: string
}

/** From the resume — no invented qualifications. */
export const education: EducationEntry[] = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'SMASC Degree College',
    period: '2019 — 2022',
    detail: 'CGPA: 7.2',
  },
]

export const training: TrainingEntry[] = [
  {
    title: 'Java Full Stack Development',
    institution: 'Payilagam Institute',
    location: 'Velachery, Chennai',
    description: 'Intensive program covering web technologies, database management and deployment practices.',
  },
]
