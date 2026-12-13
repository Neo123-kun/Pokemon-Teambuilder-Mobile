export const ALL_TYPES = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison',
  'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark',
  'steel', 'fairy',
] as const;

export type PokemonType = (typeof ALL_TYPES)[number];

type Matchup = { se: PokemonType[]; nve: PokemonType[]; immune: PokemonType[] };

// Attacking type -> what it hits super effectively / not very effectively / not at all
const CHART: Record<PokemonType, Matchup> = {
  normal:   { se: [], nve: ['rock', 'steel'], immune: ['ghost'] },
  fire:     { se: ['grass', 'ice', 'bug', 'steel'], nve: ['fire', 'water', 'rock', 'dragon'], immune: [] },
  water:    { se: ['fire', 'ground', 'rock'], nve: ['water', 'grass', 'dragon'], immune: [] },
  electric: { se: ['water', 'flying'], nve: ['electric', 'grass', 'dragon'], immune: ['ground'] },
  grass:    { se: ['water', 'ground', 'rock'], nve: ['fire', 'grass', 'poison', 'flying', 'bug', 'dragon', 'steel'], immune: [] },
  ice:      { se: ['grass', 'ground', 'flying', 'dragon'], nve: ['fire', 'water', 'ice', 'steel'], immune: [] },
  fighting: { se: ['normal', 'ice', 'rock', 'dark', 'steel'], nve: ['poison', 'flying', 'psychic', 'bug', 'fairy'], immune: ['ghost'] },
  poison:   { se: ['grass', 'fairy'], nve: ['poison', 'ground', 'rock', 'ghost'], immune: ['steel'] },
  ground:   { se: ['fire', 'electric', 'poison', 'rock', 'steel'], nve: ['grass', 'bug'], immune: ['flying'] },
  flying:   { se: ['grass', 'fighting', 'bug'], nve: ['electric', 'rock', 'steel'], immune: [] },
  psychic:  { se: ['fighting', 'poison'], nve: ['psychic', 'steel'], immune: ['dark'] },
  bug:      { se: ['grass', 'psychic', 'dark'], nve: ['fire', 'fighting', 'poison', 'flying', 'ghost', 'steel', 'fairy'], immune: [] },
  rock:     { se: ['fire', 'ice', 'flying', 'bug'], nve: ['fighting', 'ground', 'steel'], immune: [] },
  ghost:    { se: ['psychic', 'ghost'], nve: ['dark'], immune: ['normal'] },
  dragon:   { se: ['dragon'], nve: ['steel'], immune: ['fairy'] },
  dark:     { se: ['psychic', 'ghost'], nve: ['fighting', 'dark', 'fairy'], immune: [] },
  steel:    { se: ['ice', 'rock', 'fairy'], nve: ['fire', 'water', 'electric', 'steel'], immune: [] },
  fairy:    { se: ['fighting', 'dragon', 'dark'], nve: ['fire', 'poison', 'steel'], immune: [] },
};

// Damage multiplier of one attacking type against a (possibly dual-typed) defender
export function getMultiplier(attacker: PokemonType, defenderTypes: string[]): number {
  const c = CHART[attacker];
  return defenderTypes.reduce((mult, d) => {
    const t = d as PokemonType;
    if (c.immune.includes(t)) return mult * 0;
    if (c.se.includes(t)) return mult * 2;
    if (c.nve.includes(t)) return mult * 0.5;
    return mult;
  }, 1);
}

export function analyzeTeam(team: string[][]) {
  // Defensive: for each attacking type, how many members are weak / resist / immune
  const defense = ALL_TYPES.map((type) => {
    let weak = 0, resist = 0, immune = 0;
    team.forEach((types) => {
      const m = getMultiplier(type, types);
      if (m === 0) immune++;
      else if (m > 1) weak++;
      else if (m < 1) resist++;
    });
    return { type, weak, resist, immune };
  });

  // Offensive (STAB only): defending types that at least one member's own type hits super effectively
  const covered = ALL_TYPES.filter((def) =>
    team.some((types) =>
      types.some((stab) => getMultiplier(stab as PokemonType, [def]) > 1)
    )
  );
  const uncovered = ALL_TYPES.filter((t) => !covered.includes(t));

  return { defense, covered, uncovered };
}

export function getBestStabMultiplier(attackerTypes: string[], defender: PokemonType): number {
  return Math.max(
    ...attackerTypes.map((t) => getMultiplier(t as PokemonType, [defender]))
  );
}