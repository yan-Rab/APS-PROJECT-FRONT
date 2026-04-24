import './App.css'
import './index.css'
import { Outlet } from 'react-router'
import { SideBar } from './components/sidebar';

function App() {
  return (
    <div className='app'>
      <SideBar />
      <Outlet />
    </div>
  )
}

export default App
