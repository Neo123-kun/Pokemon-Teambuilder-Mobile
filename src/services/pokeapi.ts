const BASE = 'https://pokeapi.co/api/v2';
const POKEMON_COUNT = 1025;

export type PokemonListItem = { id: number; name: string };

export const spriteUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

export async function fetchPokemonList(): Promise<PokemonListItem[]> {
  const res = await fetch(`${BASE}/pokemon?limit=${POKEMON_COUNT}`);
  if (!res.ok) throw new Error(`PokéAPI error: ${res.status}`);
  const data = await res.json();

  // The list only gives name + url, so the ID is parsed from the url
  return data.results.map((p: { name: string; url: string }) => ({
    id: Number(p.url.split('/').filter(Boolean).pop()),
    name: p.name,
  }));
}
export async function fetchPokemonTypes(id: number): Promise<string[]> {
  const res = await fetch(`${BASE}/pokemon/${id}`);
  if (!res.ok) throw new Error(`PokéAPI error: ${res.status}`);
  const data = await res.json();
  return data.types
    .sort((a: any, b: any) => a.slot - b.slot)
    .map((t: any) => t.type.name);
}

export const artworkUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export async function fetchLearnableMoves(id: number): Promise<string[]> {
  const res = await fetch(`${BASE}/pokemon/${id}`);
  if (!res.ok) throw new Error(`PokéAPI error: ${res.status}`);
  const data = await res.json();
  return data.moves.map((m: { move: { name: string } }) => m.move.name);
}
