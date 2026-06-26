import toast from "react-hot-toast";
import type { IExamCreate, IPatientCreate, IUpdateProfile } from "./types";

function getCookie(name: string) {
  return document.cookie
    .split("; ")
    .find(row => row.startsWith(name + "="))
    ?.split("=")[1]
}

async function get_csrf_token(){
  await fetch(`${import.meta.env.VITE_DOMAIN}/api/csrf/`, {
    credentials: "include",
  });

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    toast.error("Erro ao tentar efetuar login!");
    throw new Error("")
  }

  return csrfToken
}

export async function login(mail: string, password: string) {
  const csrfToken = await get_csrf_token()

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/login/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({ mail, password }),
  });

  if (!response.ok) {
    toast.error("Email ou senha inválidos");
    throw new Error("")
  }

  return response.json();
}

export async function logout() {
  const csrfToken = await get_csrf_token()

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/logout/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao fazer logout");
  }
}

export async function fetchProfile(id: number) {
  const csrfToken = await get_csrf_token()

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/profiles/${id}/`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
  })

  if (!response.ok) {
    throw new Error("Erro ao carregar Perfil");
  }

  return response.json()
}

export async function fetchInstitutionOptions() {
  const csrfToken = await get_csrf_token()

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/institutions/options/`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
  })

  if (!response.ok) {
    throw new Error("Erro ao carregar Perfil");
  }

  return response.json()
}


export async function updateProfile(profile_id: number, data: IUpdateProfile) {
  const csrfToken = await get_csrf_token()

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/profiles/${profile_id}/`, {
    method: "PATCH",
    credentials: "include",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
  })

  if (!response.ok) {
    throw new Error("Erro ao tentar atualizar Perfil");
  }

  return response.json()
}

export async function getStates() {
  const response = await fetch(
    "https://servicodados.ibge.gov.br/api/v1/localidades/estados"
  )

  const data = await response.json()

  return data
}

export async function getCitiesByState(uf: string) {
  const response = await fetch(
    `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios`
  );

  const data = await response.json();

  return data
}

export async function createPatient(data: IPatientCreate) {
  const csrfToken = await get_csrf_token()

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/patients/`, {
    method: "POST",
    credentials: "include",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
  })

  if (!response.ok) {
    throw new Error("Erro ao tentar registrar Paciente!");
  }

  return response.json()
}

export async function fetchPatientsOptions(filters={}) {
  const csrfToken = await get_csrf_token()

  let queryString = new URLSearchParams(filters).toString()
  queryString = queryString ? `?${queryString}` : ''

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/patients/options/${queryString}`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
  })

  if (!response.ok) {
    throw new Error("Erro ao tentar listar Pacientes!");
  }

  return response.json()
}

export async function fetchPatient(patient_id: number) {
  const csrfToken = await get_csrf_token()

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/patients/${patient_id}/`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
  })

  if (!response.ok) {
    throw new Error("Erro ao tentar carregar dados do Paciente!");
  }

  return response.json()
}

export async function fetchExamList(filters={}) {
  const csrfToken = await get_csrf_token()

  let queryString = new URLSearchParams(filters).toString()
  queryString = queryString ? `?${queryString}` : ''

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/exams/${queryString}`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
  })

  if (!response.ok) {
    throw new Error("Erro ao tentar listar Exames!");
  }

  return response.json()
}

export async function createExam(data: FormData) {
  const csrfToken = await get_csrf_token()

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/exams/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "X-CSRFToken": csrfToken,
      // NÃO colocar Content-Type manualmente
    },
    body: data
  })

  if (!response.ok) {
    throw new Error("Erro ao tentar registrar Exame!")
  }

  return response.json()
}

export async function classifyExam(exam_id: number) {
  const csrfToken = await get_csrf_token()

  const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/exams/${exam_id}/classify/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "X-CSRFToken": csrfToken,
    },
  })

  if (!response.ok) {
    toast.error("Erro ao classificar o exame!");
    throw new Error("Erro ao tentar classificar Exame!")
  }

  return response.json()
}

export async function createAndClassifyExam(data: FormData) {
  const exam = await createExam(data)
  
  try {
    const classified = await classifyExam(exam.id)
    return classified
  } catch {
    // Exame foi criado mas a classificação falhou
    // Retorna o exame sem classificação para não bloquear o fluxo
    toast.error("Exame salvo, mas a classificação automática falhou.");
    return exam
  }
}