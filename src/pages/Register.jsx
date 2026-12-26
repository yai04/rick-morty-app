import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [datos, setDatos] = useState({ nombre: "", correo: "", password: "", confirmar: "" });
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  function enviar(e) {
    e.preventDefault();
    const nombre = datos.nombre.trim();
    const correo = datos.correo.trim().toLowerCase();
    const { password, confirmar } = datos;

    if (!nombre || !correo || !password || !confirmar) return setError("Completa todos los campos");
    if (!/^\S+@\S+\.\S+$/.test(correo)) return setError("Correo no válido");
    if (password.length < 6) return setError("La contraseña necesita al menos 6 caracteres");
    if (password !== confirmar) return setError("Las contraseñas no coinciden");
    if (!register(nombre, correo, password)) return setError("Ese correo ya está registrado");
    navigate("/login");
  }

  return (
    <form onSubmit={enviar} noValidate>
      <h1>Registro</h1>
      <input name="nombre" placeholder="Nombre" value={datos.nombre} onChange={cambiar} />
      <input name="correo" type="email" placeholder="Correo" value={datos.correo} onChange={cambiar} />
      <input name="password" type="password" placeholder="Contraseña" value={datos.password} onChange={cambiar} />
      <input name="confirmar" type="password" placeholder="Confirmar contraseña" value={datos.confirmar} onChange={cambiar} />
      {error && <p className="error">{error}</p>}
      <button>Crear cuenta</button>
    </form>
  );
}
