import raw from './pokemonIndex.json';

export type PokemonEntry = {
  id: number;            // Pokémon id (what teams store; sprites use this)
  name: string;          // slug, e.g. "charizard-mega-x"
  species: number;       // Pokédex number
  gen: number;
  region: string;
  types: string[];
  color: string | null;
  habitat: string | null;
  eggGroups: string[];
  rarity: 'normal' | 'baby' | 'legendary' | 'mythical';
  form: 'base' | 'mega' | 'gmax' | 'regional' | 'other';
  stage: 'single' | 'first' | 'middle' | 'final';
};

export const POKEMON = raw as unknown as PokemonEntry[];

const byId = new Map(POKEMON.map((p) => [p.id, p]));
export const getPokemon = (id: number) => byId.get(id);