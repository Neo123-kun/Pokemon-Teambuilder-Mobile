export type NatureStat = 'atk' | 'def' | 'spa' | 'spd' | 'spe';
export const NATURE_STATS: NatureStat[] = ['atk', 'def', 'spa', 'spd', 'spe'];

// Row = stat raised, column = stat lowered. The diagonal is neutral.
const MATRIX = [
  ['hardy', 'lonely', 'adamant', 'naughty', 'brave'],
  ['bold', 'docile', 'impish', 'lax', 'relaxed'],
  ['modest', 'mild', 'bashful', 'rash', 'quiet'],
  ['calm', 'gentle', 'careful', 'quirky', 'sassy'],
  ['timid', 'hasty', 'jolly', 'naive', 'serious'],
];

export type Nature = { name: string; plus: NatureStat | null; minus: NatureStat | null };

export const NATURES: Nature[] = MATRIX.flatMap((row, r) =>
  row.map((name, c) => ({
    name,
    plus: r === c ? null : NATURE_STATS[r],
    minus: r === c ? null : NATURE_STATS[c],
  }))
);

export const getNature = (name: string) =>
  NATURES.find((n) => n.name === name) ?? NATURES[0];