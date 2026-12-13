import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { User } from "../types";

const memoryStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setAuthenticated: (val: boolean) => void;
  setLoading: (val: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
      setAuthenticated: (val) => set({ isAuthenticated: val, isLoading: false }),
      setLoading: (val) => set({ isLoading: val }),
      logout: () => set({ user: null, isAuthenticated: false, isLoading: false }),
    }),
    { name: "dateai-auth-storage", storage: createJSONStorage(() => memoryStorage) },
  ),
);
