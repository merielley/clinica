import Cartao from '../components/Cartao'

function Pacientes() {
  return (
    <main className="conteudo">
      <h2>Pacientes</h2>

      <Cartao
        titulo="Cadastro de pacientes"
        descricao="Área destinada ao gerenciamento dos pacientes."
      />
    </main>
  )
}

export default Pacientes