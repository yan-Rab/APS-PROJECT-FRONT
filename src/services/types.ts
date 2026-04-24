export interface IUpdateProfile {
  full_name?: string
  email?: string
  phone?: string
  birth_date?: string
  description?: string
  institution?: number | null
  specialty?: string
  crm?: string
  profile_image?: string
}


export interface IPatientCreate {
  institution: number | null
  full_name: string
  cpf: string
  birth_date: string
  gender: string
  email: string
  phone: string
  street: string
  number: string
  neighborhood: string
  city: string
  state: string
  zip_code: string
}

export interface IPatientUpdate {
  institution?: number
  full_name?: string
  cpf?: string
  birth_date?: string
  gender?: number
  email?: string
  phone?: string
  street?: string
  number?: string
  neighborhood?: string
  city?: string
  state?: string
  zip_code?: string
}

export interface IPatientOptions {
  id: number
  full_name: string
}

export interface IExamCreate {
  institution: number | null
  profile: number | null
  patient: number | null
  classification: string
  confident: number
}

export interface IExamList {
  id: number
  institution: {
    id: number,
    name: string
  }
  patient: {
    id: number,
    full_name: string
  }
  classification: string
  confident: number
}