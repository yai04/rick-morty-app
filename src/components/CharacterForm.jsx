import { useState } from "react";

const VACIO = { name: "", status: "Alive", species: "", gender: "unknown", image: "" };

export default function CharacterForm({ inicial, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(inicial ?? VACIO);
  const [error, setError] = useState("");

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  function enviar(e) {
    e.preventDefault();
    if (!datos.name.trim() || !datos.species.trim() || !datos.image.trim()) {
      return setError("Completa nombre, especie e imagen");
    }
    onGuardar(datos);
    setDatos(VACIO);
    setError("");
  }

  return (
    <form onSubmit={enviar} noValidate>
      <h2>{inicial ? "Editar personaje" : "Nuevo personaje"}</h2>
      <input name="name" placeholder="Nombre" value={datos.name} onChange={cambiar} />
      <select name="status" value={datos.status} onChange={cambiar}>
        <option>Alive</option><option>Dead</option><option>unknown</option>
      </select>
      <input name="species" placeholder="Especie" value={datos.species} onChange={cambiar} />
      <select name="gender" value={datos.gender} onChange={cambiar}>
        <option>Female</option><option>Male</option><option>Genderless</option><option>unknown</option>
      </select>
      <input name="image" placeholder="URL de la imagen" value={datos.image} onChange={cambiar} />
      {error && <p className="error">{error}</p>}
      <button>Guardar</button>
      {inicial && <button type="button" onClick={onCancelar}>Cancelar</button>}
    </form>
  );
}
