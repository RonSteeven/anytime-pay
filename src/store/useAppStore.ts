import { create } from 'zustand';

interface AppState {
  isLoading: boolean;
  isAuthenticated: boolean;
  user: null | {
    id: string;
    name: string;
    email: string;
  };
  setLoading: (isLoading: boolean) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  setUser: (user: AppState['user']) => void;
  reset: () => void;
}

const initialState = {
  isLoading: false,
  isAuthenticated: false,
  user: null,
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,
  setLoading: (isLoading) => set({ isLoading }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setUser: (user) => set({ user }),
  reset: () => set(initialState),
}));

export default useAppStore;

