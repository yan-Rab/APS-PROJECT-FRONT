export interface IExamResult {
  id: number
  classification: 'benign' | 'malignant'
  confidence: number
  patient: { id: number; full_name: string }
  institution: { id: number; name: string }
  profile: { id: number; full_name: string }
  image: string
  created_at: string
}

export type examState = {
  description: string,
  institution: number | null,
  patient: {
    id: number | null
    full_name: string
  }
}