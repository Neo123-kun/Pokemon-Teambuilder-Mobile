import { useQuery } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient';
import { fetchLearnableMoves } from '../services/pokeapi';

export function useLearnableMoves(pokemonId: number) {
  return useQuery(
    {
      queryKey: ['learnable-moves', pokemonId],
      queryFn: () => fetchLearnableMoves(pokemonId),
      staleTime: Infinity,
      gcTime: Infinity,
    },
    queryClient
  );
}