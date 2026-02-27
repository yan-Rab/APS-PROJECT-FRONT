import { useEffect, useState } from "react";
import { Navigate } from "react-router";

export function ProtectedRoute({ children }: any) {
  const [user, setUser] = useState<any>(undefined);

  async function checkAuth() {
    const response = await fetch("http://localhost:8000/api/me/", {
      credentials: "include",
    });

    if (!response.ok) return null;

    return response.json();
  }
  useEffect(() => {
    checkAuth().then(setUser);
  }, []);

  if (user === undefined) {
    return <p>Carregando...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}