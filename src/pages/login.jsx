import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const navigate = useNavigate();

  async function fazerLogin(e) {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, senha);

      navigate("/principal");
    } catch (erro) {
      setMensagem("Usuário não cadastrado ou senha incorreta.");
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Login</h1>

      <form onSubmit={fazerLogin}>
        <div>
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        <br />

        <button type="submit">
          Entrar
        </button>
      </form>

      <br />

      <p style={{ color: "red" }}>
        {mensagem}
      </p>

      <p>
        Não possui cadastro?
      </p>

      <Link to="/cadastro">
        Cadastrar-se
      </Link>
    </div>
  );
}