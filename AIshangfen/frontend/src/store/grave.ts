import { create } from 'zustand';
import { Grave } from '../types';

interface GraveState {
  graves: Grave[];
  currentGrave: Grave | null;
  setGraves: (graves: Grave[]) => void;
  addGrave: (grave: Grave) => void;
  updateGrave: (id: string, updates: Partial<Grave>) => void;
  deleteGrave: (id: string) => void;
  setCurrentGrave: (grave: Grave | null) => void;
}

export const useGraveStore = create<GraveState>((set) => ({
  graves: [],
  currentGrave: null,
  setGraves: (graves) => set({ graves }),
  addGrave: (grave) => set((state) => ({ graves: [...state.graves, grave] })),
  updateGrave: (id, updates) =>
    set((state) => ({
      graves: state.graves.map((g) => (g.id === id ? { ...g, ...updates } : g)),
      currentGrave:
        state.currentGrave?.id === id
          ? { ...state.currentGrave, ...updates }
          : state.currentGrave,
    })),
  deleteGrave: (id) =>
    set((state) => ({
      graves: state.graves.filter((g) => g.id !== id),
      currentGrave: state.currentGrave?.id === id ? null : state.currentGrave,
    })),
  setCurrentGrave: (grave) => set({ currentGrave: grave }),
}));
