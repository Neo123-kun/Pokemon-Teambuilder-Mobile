import { getNature } from '../data/natures';
import { STAT_KEYS, type Stats } from './build';

// Standard formula from the main games, for a chosen level
export function calcStats(
  base: Stats,
  ivs: Stats,
  evs: Stats,
  natureName: string,
  level: number
): Stats {
  const nature = getNature(natureName);
  const out = {} as Stats;

  for (const k of STAT_KEYS) {
    const core = Math.floor(((2 * base[k] + ivs[k] + Math.floor(evs[k] / 4)) * level) / 100);

    if (k === 'hp') {
      out.hp = base.hp === 1 ? 1 : core + level + 10; // Shedinja always has 1 HP
    } else {
      // Integer math avoids floating-point rounding errors with the 1.1 / 0.9 multiplier
      const percent = nature.plus === k ? 110 : nature.minus === k ? 90 : 100;
      out[k] = Math.floor(((core + 5) * percent) / 100);
    }
  }
  return out;
}