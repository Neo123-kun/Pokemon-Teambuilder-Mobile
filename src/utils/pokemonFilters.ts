import type { FilterKey } from '../data/filterOptions';
import type { PokemonEntry } from '../data/pokemon';

export type Filters = Record<FilterKey, string[]>;

export const EMPTY_FILTERS: Filters = {
  generation: [], region: [], type: [], color: [], habitat: [],
  rarity: [], form: [], stage: [], eggGroup: [],
};

export const countActive = (f: Filters) =>
  Object.values(f).reduce((n, v) => n + v.length, 0);

// Within one category the choices are OR'd; across categories they are AND'd
export function applyFilters(
  list: PokemonEntry[],
  query: string,
  f: Filters
): PokemonEntry[] {
  const q = query.trim().toLowerCase();

  return list.filter((p) => {
    // Transformations are reached from the Pokémon editor, never the picker
    if (p.form === 'transform') return false;

    // Other variants appear only when a Form filter is set or the user is searching
    if (f.form.length === 0 && !q && p.form !== 'base') return false;
    if (f.form.length > 0 && !f.form.includes(p.form)) return false;

    if (q) {
      const readable = p.name.replace(/-/g, ' ');
      const hit =
        p.name.includes(q) || readable.includes(q) ||
        String(p.species) === q || String(p.id) === q;
      if (!hit) return false;
    }

    if (f.generation.length && !f.generation.includes(String(p.gen))) return false;
    if (f.region.length && !f.region.includes(p.region)) return false;
    if (f.type.length && !p.types.some((t) => f.type.includes(t))) return false;
    if (f.color.length && !(p.color && f.color.includes(p.color))) return false;
    if (f.habitat.length && !(p.habitat && f.habitat.includes(p.habitat))) return false;
    if (f.rarity.length && !f.rarity.includes(p.rarity)) return false;
    if (f.stage.length && !f.stage.includes(p.stage)) return false;
    if (f.eggGroup.length && !p.eggGroups.some((g) => f.eggGroup.includes(g))) return false;
    return true;
  });
}