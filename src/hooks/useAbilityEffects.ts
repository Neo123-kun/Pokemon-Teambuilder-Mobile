import { useQueries } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient';
import { fetchAbilityEffect } from '../services/pokeapi';

type Effect = { text?: string; failed: boolean };

export function useAbilityEffects(names: string[]) {
  const results = useQueries(
    {
      queries: names.map((name) => ({
        queryKey: ['ability-effect', name],
        queryFn: () => fetchAbilityEffect(name),
        staleTime: Infinity,
        gcTime: Infinity,
      })),
    },
    queryClient
  );

  const effects: Record<string, Effect> = {};
  names.forEach((name, i) => {
    effects[name] = { text: results[i].data, failed: results[i].isError };
  });
  return effects;
}