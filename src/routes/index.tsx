import { createBrowserRouter } from "react-router";
import App from '../App'
import Login from "../pages/login";
import '../index.css'
import '../App.css'
import { ProtectedRoute } from "./auth";
import Diagnosis from "../pages/diagnosis";
import Settings from "../pages/settings";
import History from "../pages/history";
import Dashboard from "../pages/dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '/dashboard',
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        )
      },
      {
        path: '/diagnosis',
        element: (
          <ProtectedRoute>
            <Diagnosis />
          </ProtectedRoute>
        )
      },
      {
        path: '/history',
        element: (
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        )
      },
       {
        path: '/settings',
        element: (
          <ProtectedRoute>
            <Settings/>
          </ProtectedRoute>
        )
      },
      
    ]
  },
  {
    path: "/login",
    element: <Login />,
  },
]);