export async function obtenerPersonajes() {
  const res = await fetch("https://rickandmortyapi.com/api/character");
  if (!res.ok) throw new Error("La API no respondió");
  const data = await res.json();
  // Nos quedamos solo con los campos que usamos
  return data.results.map(({ id, name, status, species, gender, image }) => ({
    id, name, status, species, gender, image,
  }));
}
