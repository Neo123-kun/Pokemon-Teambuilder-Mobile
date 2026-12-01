import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type SettingsState = {
  trainerName: string;
  setTrainerName: (name: string) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      trainerName: 'Trainer',
      setTrainerName: (name) => set({ trainerName: name.trim() || 'Trainer' }),
    }),
    { name: 'settings', storage: createJSONStorage(() => AsyncStorage) }
  )
);