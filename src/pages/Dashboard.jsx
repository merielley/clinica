import Cartao from '../components/Cartao'

function Dashboard() {
  return (
    <main className="conteudo">
      <h2>Dashboard</h2>

      <div className="cards">
        <Cartao
          titulo="Pacientes"
          descricao="Gerencie os pacientes da clínica."
        />

        <Cartao
          titulo="Médicos"
          descricao="Consulte os médicos cadastrados."
        />
      </div>
    </main>
  )
}

export default Dashboard