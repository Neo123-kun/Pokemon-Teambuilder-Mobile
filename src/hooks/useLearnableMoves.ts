import { useQuery } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient';
import { fetchPokemonDetail } from '../services/pokeapi';

export function useLearnableMoves(pokemonId: number) {
  return useQuery(
    {
      queryKey: ['pokemon-detail', pokemonId],
      queryFn: () => fetchPokemonDetail(pokemonId),
      select: (detail) => detail.moves,
      staleTime: Infinity,
      gcTime: Infinity,
    },
    queryClient
  );
}