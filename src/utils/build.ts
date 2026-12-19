import { getPokemon } from '../data/pokemon';

export const STAT_KEYS = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const;
export type StatKey = (typeof STAT_KEYS)[number];
export type Stats = Record<StatKey, number>;

export const STAT_LABELS: Record<StatKey, string> = {
  hp: 'HP', atk: 'Attack', def: 'Defense', spa: 'Sp. Atk', spd: 'Sp. Def', spe: 'Speed',
};

export const MAX_IV = 31;
export const MAX_EV = 252;
export const MAX_EV_TOTAL = 510;
export const DEFAULT_LEVEL = 100;

export type Gender = 'male' | 'female' | 'genderless';

export type PokemonBuild = {
  pokemonId: number;          // the Pokémon picked from the list
  formId: number | null;      // transformed form in use; null = as picked
  item: string | null;        // item slug, e.g. "life-orb"
  moves: (string | null)[];   // 4 move slugs
  nature: string;             // nature slug, e.g. "adamant"
  teraType: string;           // a type slug or "stellar"
  gender: Gender | null;
  ivs: Stats;
  evs: Stats;
  ability: string | null;     // ability slug, e.g. "intimidate"
};

export const allStats = (v: number): Stats => ({
  hp: v, atk: v, def: v, spa: v, spd: v, spe: v,
});

export const createBuild = (pokemonId: number): PokemonBuild => ({
  pokemonId,
  formId: null,
  item: null,
  moves: [null, null, null, null],
  nature: 'hardy',
  teraType: getPokemon(pokemonId)?.types[0] ?? 'normal',
  gender: null,
  ivs: allStats(MAX_IV),
  evs: allStats(0),
  ability: null,
});

// Upgrades anything saved by an older version of the app (plain ids or builds missing new fields)
export function normalizeBuild(raw: unknown): PokemonBuild | null {
  if (typeof raw === 'number') return createBuild(raw);
  if (raw && typeof raw === 'object' && typeof (raw as PokemonBuild).pokemonId === 'number') {
    const b = raw as PokemonBuild;
    return { ...createBuild(b.pokemonId), ...b };
  }
  return null;
}

// The id to use for sprites and types: the transformed form if one is applied
export const effectiveId = (b: PokemonBuild) => b.formId ?? b.pokemonId;