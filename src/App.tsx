import { useNavigate } from 'react-router';
import './App.css'
import './index.css'
import { logout } from './services/api';

function App() {
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return <button onClick={handleLogout}>Sair</button>;
}

export default App
