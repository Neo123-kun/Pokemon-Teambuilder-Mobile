import { ITEMS } from './items';
import { POKEMON } from './pokemon';

// [item, form] pairs
const MEGAS: [string, string][] = [
  ['venusaurite', 'venusaur-mega'], ['charizardite-x', 'charizard-mega-x'],
  ['charizardite-y', 'charizard-mega-y'], ['blastoisinite', 'blastoise-mega'],
  ['beedrillite', 'beedrill-mega'], ['pidgeotite', 'pidgeot-mega'],
  ['alakazite', 'alakazam-mega'], ['slowbronite', 'slowbro-mega'],
  ['gengarite', 'gengar-mega'], ['kangaskhanite', 'kangaskhan-mega'],
  ['pinsirite', 'pinsir-mega'], ['gyaradosite', 'gyarados-mega'],
  ['aerodactylite', 'aerodactyl-mega'], ['mewtwonite-x', 'mewtwo-mega-x'],
  ['mewtwonite-y', 'mewtwo-mega-y'], ['ampharosite', 'ampharos-mega'],
  ['steelixite', 'steelix-mega'], ['scizorite', 'scizor-mega'],
  ['heracronite', 'heracross-mega'], ['houndoominite', 'houndoom-mega'],
  ['tyranitarite', 'tyranitar-mega'], ['sceptilite', 'sceptile-mega'],
  ['blazikenite', 'blaziken-mega'], ['swampertite', 'swampert-mega'],
  ['gardevoirite', 'gardevoir-mega'], ['sablenite', 'sableye-mega'],
  ['mawilite', 'mawile-mega'], ['aggronite', 'aggron-mega'],
  ['medichamite', 'medicham-mega'], ['manectite', 'manectric-mega'],
  ['sharpedonite', 'sharpedo-mega'], ['cameruptite', 'camerupt-mega'],
  ['altarianite', 'altaria-mega'], ['banettite', 'banette-mega'],
  ['absolite', 'absol-mega'], ['glalitite', 'glalie-mega'],
  ['salamencite', 'salamence-mega'], ['metagrossite', 'metagross-mega'],
  ['latiasite', 'latias-mega'], ['latiosite', 'latios-mega'],
  ['lopunnite', 'lopunny-mega'], ['garchompite', 'garchomp-mega'],
  ['lucarionite', 'lucario-mega'], ['abomasite', 'abomasnow-mega'],
  ['galladite', 'gallade-mega'], ['audinite', 'audino-mega'],
  ['diancite', 'diancie-mega'],
];

const OTHERS: [string, string][] = [
  ['red-orb', 'groudon-primal'], ['blue-orb', 'kyogre-primal'],
  ['rusted-sword', 'zacian-crowned'], ['rusted-shield', 'zamazenta-crowned'],
  ['griseous-orb', 'giratina-origin'], ['griseous-core', 'giratina-origin'],
  ['adamant-crystal', 'dialga-origin'], ['lustrous-globe', 'palkia-origin'],
  ['ultranium-z', 'necrozma-ultra'],
  ['wellspring-mask', 'ogerpon-wellspring-mask'],
  ['hearthflame-mask', 'ogerpon-hearthflame-mask'],
  ['cornerstone-mask', 'ogerpon-cornerstone-mask'],
  ['douse-drive', 'genesect-douse'], ['shock-drive', 'genesect-shock'],
  ['burn-drive', 'genesect-burn'], ['chill-drive', 'genesect-chill'],
];

// Arceus plates and Silvally memories, one per type
const PLATES: Record<string, string> = {
  fire: 'flame-plate', water: 'splash-plate', electric: 'zap-plate', grass: 'meadow-plate',
  ice: 'icicle-plate', fighting: 'fist-plate', poison: 'toxic-plate', ground: 'earth-plate',
  flying: 'sky-plate', psychic: 'mind-plate', bug: 'insect-plate', rock: 'stone-plate',
  ghost: 'spooky-plate', dragon: 'draco-plate', dark: 'dread-plate', steel: 'iron-plate',
  fairy: 'pixie-plate',
};
const TYPE_ITEMS: [string, string][] = Object.keys(PLATES).flatMap((t) => [
  [PLATES[t], `arceus-${t}`] as [string, string],
  [`${t}-memory`, `silvally-${t}`] as [string, string],
]);

const PAIRS = [...MEGAS, ...OTHERS, ...TYPE_ITEMS];

// form name -> the items that unlock it. Pairs whose item isn't in the item data are
// skipped, so those forms stay freely selectable instead of becoming unreachable.
const itemNames = new Set(ITEMS.map((i) => i.name));
export const FORM_ITEMS = new Map<string, Set<string>>();
for (const [item, form] of PAIRS) {
  if (!itemNames.has(item)) continue;
  if (!FORM_ITEMS.has(form)) FORM_ITEMS.set(form, new Set());
  FORM_ITEMS.get(form)!.add(item);
}

export const isFormAvailable = (formName: string, item: string | null) => {
  const needed = FORM_ITEMS.get(formName);
  return !needed || (item !== null && needed.has(item));
};

// Temporary check: delete once you've looked at the Metro log
if (__DEV__) {
  const formNames = new Set(POKEMON.map((p) => p.name));
  console.log('Item forms, items not in item data:', PAIRS.filter(([i]) => !itemNames.has(i)).map(([i]) => i).join(', '));
  console.log('Item forms, forms not in Pokémon data:', PAIRS.filter(([, f]) => !formNames.has(f)).map(([, f]) => f).join(', '));
}