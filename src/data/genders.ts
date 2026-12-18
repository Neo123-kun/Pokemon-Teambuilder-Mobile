import type { Gender } from '../utils/build';
import raw from './genders.json';

// "mf" = either, "m" = male only, "f" = female only, "g" = genderless
const CODES = raw as unknown as Record<string, 'mf' | 'm' | 'f' | 'g'>;

export function gendersForSpecies(species: number): Gender[] {
  switch (CODES[String(species)]) {
    case 'm': return ['male'];
    case 'f': return ['female'];
    case 'g': return ['genderless'];
    default: return ['male', 'female'];
  }
}