import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const { tema, alternarTema } = useTheme();

  return (
    <nav>
      {usuario ? (
        <>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/characters">Personajes</NavLink>
          <span>{usuario.nombre}</span>
        </>
      ) : (
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Registro</NavLink>
        </>
      )}
      <button onClick={alternarTema}>{tema === "claro" ? "🌙 Oscuro" : "☀️ Claro"}</button>
      {/* Al quedar sin sesión, ProtectedRoute redirige a /login */}
      {usuario && <button onClick={logout}>Cerrar sesión</button>}
    </nav>
  );
}
