import { useQuery } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient';
import { fetchPokemonDetail } from '../services/pokeapi';

export function usePokemonDetail(id: number) {
  return useQuery(
    {
      queryKey: ['pokemon-detail', id],
      queryFn: () => fetchPokemonDetail(id),
      staleTime: Infinity,
      enabled: id > 0,
      gcTime: Infinity,
    },
    queryClient
  );
}