import raw from './items.json';

export type ItemEntry = { id: number; name: string; category: string; effect: string };

export const ITEMS = raw as unknown as ItemEntry[];

const byName = new Map(ITEMS.map((i) => [i.name, i]));
export const getItem = (name: string) => byName.get(name);

export const ITEM_CATEGORIES = [...new Set(ITEMS.map((i) => i.category))].sort();

export const itemSpriteUrl = (name: string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${name}.png`;