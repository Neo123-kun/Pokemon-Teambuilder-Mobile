// Forms the Pokémon editor will offer later instead of the picker.
// This is the one place to add or remove forms from that group.

// Reached by using an item
const ITEM_PATTERNS = [
  /-mega(-[a-z])?$/,  // Mega Evolution (Mega Stones)
  /-primal$/,         // Primal Reversion (Red/Blue Orb)
  /-gmax$/,           // Gigantamax
  /-eternamax$/,
  /-ultra$/,          // Ultra Burst (Ultranium Z)
  /^ogerpon-/,        // masks
  /^arceus-/,         // plates
  /^silvally-/,       // memories
  /^genesect-/,       // drives
];

const ITEM_FORMS = new Set([
  'giratina-origin', 'dialga-origin', 'palkia-origin',
  'zacian-crowned', 'zamazenta-crowned',
  'shaymin-sky', 'hoopa-unbound',
  'tornadus-therian', 'thundurus-therian', 'landorus-therian', 'enamorus-therian',
  'kyurem-black', 'kyurem-white',
  'necrozma-dusk-mane', 'necrozma-dawn-wings',
  'calyrex-ice', 'calyrex-shadow',
]);

// Change during battle through an ability, a move, or the weather
const BATTLE_PATTERNS = [
  /^castform-/,       // sunny, rainy, snowy
  /^cramorant-/,      // gulping, gorging
];

const BATTLE_FORMS = new Set([
  'darmanitan-zen', 'darmanitan-galar-zen',
  'aegislash-blade',
  'wishiwashi-school',
  'mimikyu-busted',
  'eiscue-noice',
  'morpeko-hangry',
  'palafin-hero',
  'zygarde-complete',
  'greninja-battle-bond', 'greninja-ash',
  'meloetta-pirouette',
  'cherrim-sunshine',
  'terapagos-terastal', 'terapagos-stellar',
]);

export const isTransformation = (name: string) =>
  ITEM_PATTERNS.some((p) => p.test(name)) ||
  ITEM_FORMS.has(name) ||
  BATTLE_PATTERNS.some((p) => p.test(name)) ||
  BATTLE_FORMS.has(name);