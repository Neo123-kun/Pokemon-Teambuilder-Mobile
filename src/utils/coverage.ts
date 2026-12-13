import {
    ALL_TYPES,
    getBestStabMultiplier,
    getMultiplier,
    type PokemonType,
} from './typeChart';

export type Member = { pokemonId: number; types: string[] };
export type TierEntry = { type: PokemonType; members: Member[] };
export type Tier = { multiplier: number; entries: TierEntry[] };

export const DEFENSE_TIERS = [4, 2, 0.5, 0.25, 0];
export const OFFENSE_TIERS = [2, 1, 0.5, 0];

// For each tier: the attacking types that hit at least one member at that multiplier
export function buildDefenseTiers(members: Member[]): Tier[] {
  return DEFENSE_TIERS.map((multiplier) => ({
    multiplier,
    entries: ALL_TYPES.map((type) => ({
      type,
      members: members.filter((m) => getMultiplier(type, m.types) === multiplier),
    })).filter((entry) => entry.members.length > 0),
  }));
}

// Each defending type goes in the tier of the team's best multiplier against it
export function buildOffenseTiers(members: Member[]): Tier[] {
  const placed = ALL_TYPES.map((type) => {
    const results = members.map((m) => ({
      member: m,
      value: getBestStabMultiplier(m.types, type),
    }));
    const best = Math.max(...results.map((r) => r.value));
    return {
      type,
      best,
      members: results.filter((r) => r.value === best).map((r) => r.member),
    };
  });

  return OFFENSE_TIERS.map((multiplier) => ({
    multiplier,
    entries: placed
      .filter((p) => p.best === multiplier)
      .map(({ type, members: reaching }) => ({ type, members: reaching })),
  }));
}