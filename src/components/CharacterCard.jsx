export default function CharacterCard({ personaje, onEditar, onEliminar }) {
  const { name, status, species, gender, image } = personaje;
  return (
    <article>
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{status} · {species} · {gender}</p>
      <button onClick={() => onEditar(personaje)}>Editar</button>{" "}
      <button onClick={() => onEliminar(personaje)}>Eliminar</button>
    </article>
  );
}
