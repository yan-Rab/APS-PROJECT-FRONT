import { useEffect } from "react";
import { Navigate } from "react-router";
import { useProfile } from "../hooks/useProfile";

export function ProtectedRoute({ children }: any) {
  const { profile, setProfile } = useProfile()

  async function checkAuth() {
    const response = await fetch(`${import.meta.env.VITE_DOMAIN}/api/me/`, {
      credentials: "include",
    });

    if (!response.ok) return null;

    return response.json();
  }
  useEffect(() => {
    checkAuth().then(setProfile);
  }, []);

  if (profile === undefined) {
    return <p>Carregando...</p>;
  }

  if (!profile) {
    return <Navigate to="/login" replace />;
  }

  return children;
}