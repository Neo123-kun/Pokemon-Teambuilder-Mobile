import raw from './pokemonIndex.json';
import { isTransformation } from './transformations';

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
  // 'transform' = item/battle transformations, hidden from the picker
  form: 'base' | 'regional' | 'other' | 'transform';
  stage: 'single' | 'first' | 'middle' | 'final';
};

// The JSON from the index builder still uses its older form labels
type RawEntry = Omit<PokemonEntry, 'form'> & {
  form: 'base' | 'mega' | 'gmax' | 'regional' | 'other';
};

const resolveForm = (e: RawEntry): PokemonEntry['form'] => {
  if (isTransformation(e.name)) return 'transform';
  if (e.form === 'mega' || e.form === 'gmax') return 'transform'; // safety net
  return e.form;
};

export const POKEMON: PokemonEntry[] = (raw as unknown as RawEntry[]).map((e) => ({
  ...e,
  form: resolveForm(e),
}));

const byId = new Map(POKEMON.map((p) => [p.id, p]));
export const getPokemon = (id: number) => byId.get(id);

// For the Pokémon editor later: the transformations a species can reach
export const getTransformations = (species: number) =>
  POKEMON.filter((p) => p.species === species && p.form === 'transform');

// Temporary check: delete once you've reviewed the lists in the Metro log
if (__DEV__) {
  console.log('Hidden transformations:', POKEMON.filter((p) => p.form === 'transform').map((p) => p.name).join(', '));
  console.log('Other forms still in picker:', POKEMON.filter((p) => p.form === 'other').map((p) => p.name).join(', '));
}