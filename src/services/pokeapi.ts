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

import type { StatKey, Stats } from '../utils/build';

const STAT_NAMES: Record<string, StatKey> = {
  hp: 'hp',
  attack: 'atk',
  defense: 'def',
  'special-attack': 'spa',
  'special-defense': 'spd',
  speed: 'spe',
};

export type PokemonAbility = { name: string; hidden: boolean };
export type PokemonDetail = {
  moves: string[];
  baseStats: Stats;
  abilities: PokemonAbility[];
};

export async function fetchPokemonDetail(id: number): Promise<PokemonDetail> {
  const res = await fetch(`${BASE}/pokemon/${id}`);
  if (!res.ok) throw new Error(`PokéAPI error: ${res.status}`);
  const data = await res.json();

  const baseStats = {} as Stats;
  for (const s of data.stats) {
    const key = STAT_NAMES[s.stat.name];
    if (key) baseStats[key] = s.base_stat;
  }

  const abilities: PokemonAbility[] = [...data.abilities]
    .sort((a: { slot: number }, b: { slot: number }) => a.slot - b.slot)
    .map((a: { ability: { name: string }; is_hidden: boolean }) => ({
      name: a.ability.name,
      hidden: a.is_hidden,
    }));

  return {
    moves: data.moves.map((m: { move: { name: string } }) => m.move.name),
    baseStats,
    abilities,
  };
}

type LangEntry = { language: { name: string } };

export async function fetchAbilityEffect(name: string): Promise<string> {
  const res = await fetch(`${BASE}/ability/${name}`);
  if (!res.ok) throw new Error(`PokéAPI error: ${res.status}`);
  const data = await res.json();
  const clean = (s: string) => s.replace(/\s+/g, ' ').trim();

  const effect = (data.effect_entries as (LangEntry & { short_effect: string })[]).find(
    (e) => e.language.name === 'en'
  );
  if (effect?.short_effect) return clean(effect.short_effect);

  // Newer abilities may have no effect text, so fall back to the in-game description
  const flavor = (data.flavor_text_entries as (LangEntry & { flavor_text: string })[]).filter(
    (e) => e.language.name === 'en'
  );
  return flavor.length ? clean(flavor[flavor.length - 1].flavor_text) : '';
}
