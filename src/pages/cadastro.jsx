import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { useNavigate, Link } from "react-router-dom";

export default function Cadastro() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [mensagem, setMensagem] = useState("");

  const navigate = useNavigate();

  async function cadastrar(e) {
    e.preventDefault();

    try {
      const credencial = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      const usuario = credencial.user;

      await setDoc(doc(db, "usuarios", usuario.uid), {
        uid: usuario.uid,
        nome: nome,
        sobrenome: sobrenome,
        email: email,
        dataNascimento: dataNascimento,
      });

      setMensagem("Usuário cadastrado com sucesso!");

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (erro) {
      setMensagem("Erro ao cadastrar: " + erro.message);
    }
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Cadastro</h1>

      <form onSubmit={cadastrar}>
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

        <div>
          <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <input
            type="text"
            placeholder="Sobrenome"
            value={sobrenome}
            onChange={(e) => setSobrenome(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <input
            type="date"
            value={dataNascimento}
            onChange={(e) => setDataNascimento(e.target.value)}
            required
          />
        </div>

        <br />

        <button type="submit">Cadastrar</button>
      </form>

      <br />

      <p>{mensagem}</p>

      <Link to="/">Voltar para o Login</Link>
    </div>
  );
}