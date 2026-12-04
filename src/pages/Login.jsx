function Login({ entrar }) {
  return (
    <div className="login">
      <h2>Bem-vindo à Clínica Médica</h2>
      <p>Faça seu acesso ao sistema</p>

      <input type="email" placeholder="Seu e-mail" />
      <input type="password" placeholder="Sua senha" />

      <button onClick={entrar}>Entrar</button>
    </div>
  )
}

export default Login