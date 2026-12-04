function MenuLateral({ mudarPagina }) {
  return (
    <aside className="menu">
      <h2>Menu</h2>

      <button onClick={() => mudarPagina('Dashboard')}>Dashboard</button>
      <button onClick={() => mudarPagina('Pacientes')}>Pacientes</button>
      <button onClick={() => mudarPagina('Médicos')}>Médicos</button>
      <button onClick={() => mudarPagina('Login')}>Sair</button>
    </aside>
  )
}

export default MenuLateral