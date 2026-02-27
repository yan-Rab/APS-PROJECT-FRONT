import toast from "react-hot-toast";

function getCookie(name: string) {
  return document.cookie
    .split("; ")
    .find(row => row.startsWith(name + "="))
    ?.split("=")[1];
}

async function get_csrf_token(){
  await fetch("http://localhost:8000/api/csrf/", {
    credentials: "include",
  });

  const csrfToken = getCookie("csrftoken");

  if (!csrfToken) {
    toast.error("Erro ao tentar efetuar login!");
    throw new Error("");
  }

  return csrfToken
}

export async function login(mail: string, password: string) {
  const csrfToken = await get_csrf_token()

  const response = await fetch("http://localhost:8000/api/login/", {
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
    throw new Error("");
  }

  return response.json();
}

export async function logout() {
  const csrfToken = await get_csrf_token()

  const response = await fetch("http://localhost:8000/api/logout/", {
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