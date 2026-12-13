export async function ilanlariGetir(yol = "ilanlar.json") {
  const yanit = await fetch(yol);
  if (!yanit.ok) {
    throw new Error("HTTP " + yanit.status);
  }
  return yanit.json();
}