import { formatName } from '../utils/format';
import { ALL_TYPES } from '../utils/typeChart';
import { POKEMON } from './pokemon';

export type FilterKey =
  | 'generation' | 'region' | 'type' | 'color' | 'habitat'
  | 'rarity' | 'form' | 'stage' | 'eggGroup';

export type Option = { value: string; label: string };
export type Section = { key: FilterKey; title: string; options: Option[] };

const unique = (values: (string | null)[]) =>
  [...new Set(values.filter((v): v is string => !!v))].sort();

const toOptions = (values: string[], labels: Record<string, string> = {}): Option[] =>
  values.map((v) => ({ value: v, label: labels[v] ?? formatName(v) }));

const GEN_ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
const REGION_ORDER = [
  'kanto', 'johto', 'hoenn', 'sinnoh', 'unova', 'kalos', 'alola', 'galar', 'paldea', 'hisui',
];
const EGG_LABELS: Record<string, string> = {
  water1: 'Water 1', water2: 'Water 2', water3: 'Water 3',
  ground: 'Field', plant: 'Grass', humanshape: 'Human-Like',
  indeterminate: 'Amorphous', 'no-eggs': 'Undiscovered',
};

const presentRegions = new Set(POKEMON.map((p) => p.region));

export const FILTER_SECTIONS: Section[] = [
  {
    key: 'generation',
    title: 'Generation',
    options: GEN_ROMAN.map((r, i) => ({ value: String(i + 1), label: `Gen ${r}` })),
  },
  {
    key: 'region',
    title: 'Region / Origin',
    options: toOptions(REGION_ORDER.filter((r) => presentRegions.has(r))),
  },
  { key: 'type', title: 'Type', options: toOptions([...ALL_TYPES]) },
  { key: 'color', title: 'Color', options: toOptions(unique(POKEMON.map((p) => p.color))) },
  { key: 'habitat', title: 'Habitat', options: toOptions(unique(POKEMON.map((p) => p.habitat))) },
  {
    key: 'rarity',
    title: 'Rarity',
    options: [
      { value: 'normal', label: 'Normal' },
      { value: 'baby', label: 'Baby' },
      { value: 'legendary', label: 'Legendary' },
      { value: 'mythical', label: 'Mythical' },
    ],
  },
  {
    key: 'form',
    title: 'Form / Variant',
    options: [
      { value: 'base', label: 'Base' },
      { value: 'mega', label: 'Mega' },
      { value: 'gmax', label: 'Gigantamax' },
      { value: 'regional', label: 'Regional' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    key: 'stage',
    title: 'Evolution Stage',
    options: [
      { value: 'single', label: "Doesn't evolve" },
      { value: 'first', label: 'First stage' },
      { value: 'middle', label: 'Middle stage' },
      { value: 'final', label: 'Final stage' },
    ],
  },
  {
    key: 'eggGroup',
    title: 'Egg Group',
    options: toOptions(unique(POKEMON.flatMap((p) => p.eggGroups)), EGG_LABELS),
  },
];