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
  createTeam: () => string; // returns the new team's id
  deleteTeam: (id: string) => void;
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
    }),
    { name: 'teams', storage: createJSONStorage(() => AsyncStorage) }
  )
);