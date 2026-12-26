import { useEffect, useMemo, useState } from "react";
import CharacterCard from "../components/CharacterCard.jsx";
import CharacterForm from "../components/CharacterForm.jsx";
import { obtenerPersonajes } from "../services/api.js";
import { leer, guardar, borrar } from "../services/storage.js";

export default function Characters() {
  const [lista, setLista] = useState(() => leer("personajes", null)); // null = aún no hay lista
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");

  // Si no hay lista guardada, se pide a la API
  useEffect(() => {
    if (lista !== null) return;
    obtenerPersonajes()
      .then(actualizarLista)
      .catch(() => setError("No se pudieron cargar los personajes. Recarga la página."));
  }, [lista]);

  function actualizarLista(nueva) {
    guardar("personajes", nueva);
    setLista(nueva);
  }

  function guardarPersonaje(datos) {
    if (editando) {
      actualizarLista(lista.map((p) => (p.id === datos.id ? datos : p))); // Actualizar
    } else {
      actualizarLista([{ ...datos, id: crypto.randomUUID() }, ...lista]); // Crear
    }
    setEditando(null);
  }

  function eliminar(personaje) {
    if (!confirm(`¿Eliminar a ${personaje.name}?`)) return;
    actualizarLista(lista.filter((p) => p.id !== personaje.id));
    if (editando?.id === personaje.id) setEditando(null);
  }

  function editar(personaje) {
    setEditando(personaje);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function restablecer() {
    borrar("personajes");
    setEditando(null);
    setError("");
    setLista(null);
  }

  // useMemo (opcional): solo filtra otra vez si cambia la lista o la búsqueda
  const visibles = useMemo(
    () => (lista ?? []).filter((p) => p.name.toLowerCase().includes(busqueda.toLowerCase())),
    [lista, busqueda]
  );

  if (error) return <p className="error">{error}</p>;
  if (lista === null) return <p>Cargando...</p>;

  return (
    <section>
      <h1>Personajes</h1>
      {/* key: reinicia el formulario al cambiar de personaje */}
      <CharacterForm key={editando?.id ?? "nuevo"} inicial={editando} onGuardar={guardarPersonaje} onCancelar={() => setEditando(null)} />
      <input placeholder="Buscar por nombre" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />{" "}
      <button onClick={restablecer}>Restablecer</button>
      <div className="grid">
        {visibles.map((p) => (
          <CharacterCard key={p.id} personaje={p} onEditar={editar} onEliminar={eliminar} />
        ))}
      </div>
    </section>
  );
}
