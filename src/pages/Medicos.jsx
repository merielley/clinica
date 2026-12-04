import Cartao from '../components/Cartao'

function Medicos() {
  return (
    <main className="conteudo">
      <h2>Médicos</h2>

      <Cartao
        titulo="Cadastro de médicos"
        descricao="Área destinada ao gerenciamento dos médicos."
      />
    </main>
  )
}

export default Medicos