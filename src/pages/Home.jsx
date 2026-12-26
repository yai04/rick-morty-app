import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Home() {
  const { usuario } = useAuth();
  return (
    <section>
      <h1>¡Bienvenido, {usuario.nombre}!</h1>
      <p>Gestiona tu propia lista de personajes de Rick and Morty: crea, edita y elimina.</p>
      <Link to="/characters">Ir a los personajes →</Link>
    </section>
  );
}
