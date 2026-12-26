import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function enviar(e) {
    e.preventDefault();
    if (!correo.trim() || !password) return setError("Completa todos los campos");
    if (!/^\S+@\S+\.\S+$/.test(correo.trim())) return setError("Correo no válido");
    if (!login(correo.trim().toLowerCase(), password)) return setError("Correo o contraseña incorrectos");
    navigate("/");
  }

  return (
    <form onSubmit={enviar} noValidate>
      <h1>Iniciar sesión</h1>
      <input type="email" placeholder="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p className="error">{error}</p>}
      <button>Entrar</button>
    </form>
  );
}
