import { useState } from 'react'
import Cabecalho from './components/Cabecalho'
import MenuLateral from './components/MenuLateral'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Pacientes from './pages/Pacientes'
import Medicos from './pages/Medicos'
import './App.css'

function App() {
  const [pagina, setPagina] = useState('Login')

  return (
    <>
      <Cabecalho />

      {pagina === 'Login' ? (
        <Login entrar={() => setPagina('Dashboard')} />
      ) : (
        <div className="layout">
          <MenuLateral mudarPagina={setPagina} />

          {pagina === 'Dashboard' && <Dashboard />}
          {pagina === 'Pacientes' && <Pacientes />}
          {pagina === 'Médicos' && <Medicos />}
        </div>
      )}
    </>
  )
}

export default App
