import { createBrowserRouter } from "react-router";
import App from '../App'
import Login from "../pages/login";
import '../index.css'
import '../App.css'
import { ProtectedRoute } from "./auth";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
  },
  {
    path: "/login",
    element: <Login />,
  },
]);