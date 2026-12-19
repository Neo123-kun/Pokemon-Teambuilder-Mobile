import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { createBuild, normalizeBuild, type PokemonBuild } from '../utils/build';

export type Team = {
  id: string;
  name: string;
  pokemon: PokemonBuild[]; // max 6
  createdAt: number;
};

type TeamState = {
  teams: Team[];
  createTeam: () => string; // returns the new team's id
  deleteTeam: (id: string) => void;
  renameTeam: (id: string, name: string) => void;
  addPokemon: (teamId: string, pokemonId: number) => void;
  removePokemon: (teamId: string, index: number) => void;
  updateBuild: (teamId: string, index: number, patch: Partial<PokemonBuild>) => void;
};

export const useTeamStore = create<TeamState>()(
  persist(
    (set, get) => ({
      teams: [],
      createTeam: () => {
        const id = Date.now().toString();
        const name = `Team ${get().teams.length + 1}`;
        set((s) => ({
          teams: [{ id, name, pokemon: [], createdAt: Date.now() }, ...s.teams],
        }));
        return id;
      },
      deleteTeam: (id) =>
        set((s) => ({ teams: s.teams.filter((t) => t.id !== id) })),
      renameTeam: (id, name) =>
        set((s) => ({
          teams: s.teams.map((t) =>
            t.id === id ? { ...t, name: name.trim() || t.name } : t
          ),
        })),
      addPokemon: (teamId, pokemonId) =>
        set((s) => ({
          teams: s.teams.map((t) =>
            t.id === teamId &&
            t.pokemon.length < 6 &&
            !t.pokemon.some((b) => b.pokemonId === pokemonId)
              ? { ...t, pokemon: [...t.pokemon, createBuild(pokemonId)] }
              : t
          ),
        })),
      removePokemon: (teamId, index) =>
        set((s) => ({
          teams: s.teams.map((t) =>
            t.id === teamId
              ? { ...t, pokemon: t.pokemon.filter((_, i) => i !== index) }
              : t
          ),
        })),
      updateBuild: (teamId, index, patch) =>
        set((s) => ({
          teams: s.teams.map((t) =>
            t.id === teamId
              ? {
                  ...t,
                  pokemon: t.pokemon.map((b, i) => (i === index ? { ...b, ...patch } : b)),
                }
              : t
          ),
        })),
    }),
    {
      name: 'teams',
      version: 3,
      storage: createJSONStorage(() => AsyncStorage),
      // Older saves hold plain ids or builds without the newest fields
      migrate: (persisted) => {
        const old = persisted as { teams?: { pokemon?: unknown[] }[] };
        if (!old.teams) return persisted as TeamState;
        const teams = old.teams.map((t) => ({
          ...t,
          pokemon: (t.pokemon ?? [])
            .map(normalizeBuild)
            .filter((b): b is PokemonBuild => b !== null),
        }));
        return { ...old, teams } as unknown as TeamState;
      },
    }
  )
);