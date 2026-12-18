import raw from './moves.json';

export type MoveEntry = {
  id: number;
  name: string;
  type: string;
  cls: 'physical' | 'special' | 'status';
  power: number | null;
  acc: number | null;
  pp: number | null;
  prio: number;
  target: string | null;
  effect: string;
};

export const MOVES = raw as unknown as MoveEntry[];

const byName = new Map(MOVES.map((m) => [m.name, m]));
export const getMove = (name: string) => byName.get(name);