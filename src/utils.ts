
export function getFormatedDate(date: Date) {
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function buildFullName(firstName: string, lastName: string) {
  const first = firstName?.trim() || ""
  const last = lastName?.trim() || ""

  return [first, last].filter(Boolean).join(" ")
}

export function splitFullName(fullName: string) {
  if (!fullName || !fullName.trim()) {
    return { firstName: "", lastName: "" }
  }

  const parts = fullName.trim().split(/\s+/)

  const firstName = parts[0]
  const lastName = parts.length > 1 ? parts.slice(1).join(" ") : ""

  return { firstName, lastName }
}

export const examClassificationColors = {
  'benign': 'primary',
  'malignant': 'error',
  'normal': 'success',
  '---': 'default'
}
