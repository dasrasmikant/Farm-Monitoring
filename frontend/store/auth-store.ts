import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  _hasHydrated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  setHasHydrated: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      _hasHydrated: false,
      setHasHydrated: (value) => set({ _hasHydrated: value }),
      login: (email: string, password: string) => {
        if (!email?.trim() || !password?.trim()) return false;
        set({
          user: {
            id: "1",
            name: "Farm User",
            email: email.trim(),
            role: "admin",
          },
          isLoggedIn: true,
        });
        return true;
      },
      logout: () => set({ user: null, isLoggedIn: false }),
    }),
    {
      name: "farm-auth",
      partialize: (state) => ({ user: state.user, isLoggedIn: state.isLoggedIn }),
      skipHydration: true,
      onRehydrateStorage: () => (state, err) => {
        useAuthStore.getState().setHasHydrated(true);
      },
    }
  )
);
