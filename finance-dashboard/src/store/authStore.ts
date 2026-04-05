import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Role } from '../types';

const ADMIN_PASSWORD = 'yogeshsaini123';

interface AuthState {
  isAuthenticated: boolean;
  role: Role;
  loginError: string;
  loginAsAdmin: (password: string) => boolean;
  loginAsViewer: () => void;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      role: 'viewer',
      loginError: '',

      loginAsAdmin: (password) => {
        if (password === ADMIN_PASSWORD) {
          set({ isAuthenticated: true, role: 'admin', loginError: '' });
          return true;
        }
        set({ loginError: 'Incorrect password. Please try again.' });
        return false;
      },

      loginAsViewer: () =>
        set({ isAuthenticated: true, role: 'viewer', loginError: '' }),

      logout: () =>
        set({ isAuthenticated: false, role: 'viewer', loginError: '' }),

      clearError: () => set({ loginError: '' }),
    }),
    { name: 'finance-auth', version: 1 },
  ),
);
