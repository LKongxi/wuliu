import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

// 从localStorage加载状态
const loadAuthState = () => {
  try {
    const stored = localStorage.getItem('auth-storage');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.state || { user: null, token: null, isAuthenticated: false };
    }
  } catch (e) {
    console.error('Failed to load auth state', e);
  }
  return { user: null, token: null, isAuthenticated: false };
};

const initialState = loadAuthState();

export const useAuthStore = create<AuthState>((set) => ({
  ...initialState,
  login: (user, token) => {
    const state = { user, token, isAuthenticated: true };
    localStorage.setItem('auth-storage', JSON.stringify({ state }));
    set(state);
  },
  logout: () => {
    localStorage.removeItem('auth-storage');
    set({ user: null, token: null, isAuthenticated: false });
  },
  updateUser: (updates) => {
    set((state) => {
      const newUser = state.user ? { ...state.user, ...updates } : null;
      const newState = { ...state, user: newUser };
      localStorage.setItem('auth-storage', JSON.stringify({ state: newState }));
      return newState;
    });
  },
}));
