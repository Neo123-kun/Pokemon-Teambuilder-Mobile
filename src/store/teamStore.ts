import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Team = {
  id: string;
  name: string;
  pokemon: number[]; // Pokédex IDs, max 6
  createdAt: number;
};

type TeamState = {
  teams: Team[];
  createTeam: () => string;
  deleteTeam: (id: string) => void;
  renameTeam: (id: string, name: string) => void;
  addPokemon: (teamId: string, pokemonId: number) => void;
  removePokemon: (teamId: string, index: number) => void;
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
            !t.pokemon.includes(pokemonId)
              ? { ...t, pokemon: [...t.pokemon, pokemonId] }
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
    }),
    { name: 'teams', storage: createJSONStorage(() => AsyncStorage) }
  )
);