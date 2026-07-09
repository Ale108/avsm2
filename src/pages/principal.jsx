import { useEffect, useState } from "react";
import { auth, db } from "../services/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Principal() {
  const [usuario, setUsuario] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {

      if (!user) {
        navigate("/");
        return;
      }

      try {
        const docRef = doc(db, "usuarios", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUsuario(docSnap.data());
        }
      } catch (erro) {
        console.log(erro);
      }

    });

    return () => unsubscribe();
  }, [navigate]);

  async function sair() {
    await signOut(auth);
    navigate("/");
  }

  if (!usuario) {
    return <h2>Carregando...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Página Principal</h1>

      <h3>Dados do Usuário</h3>

      <p>
        <strong>Nome:</strong> {usuario.nome}
      </p>

      <p>
        <strong>Sobrenome:</strong> {usuario.sobrenome}
      </p>

      <p>
        <strong>Data de nascimento:</strong> {usuario.dataNascimento}
      </p>

      <br />

      <button onClick={sair}>
        Sair
      </button>
    </div>
  );
}