import { useQueries } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient';
import { fetchPokemonTypes } from '../services/pokeapi';

export function usePokemonTypes(ids: number[]) {
  const results = useQueries(
    {
      queries: ids.map((id) => ({
        queryKey: ['pokemon-types', id],
        queryFn: () => fetchPokemonTypes(id),
        staleTime: Infinity,
        gcTime: Infinity,
      })),
    },
    queryClient
  );

  return {
    types: results.map((r) => r.data).filter((t): t is string[] => !!t),
    isLoading: results.some((r) => r.isLoading),
    hasError: results.some((r) => r.isError),
  };
}