import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Role } from '../types';

interface RoleState {
  role: Role;
  setRole: (r: Role) => void;
  isAdmin: () => boolean;
}

export const useRoleStore = create<RoleState>()(
  persist(
    (set, get) => ({
      role: 'admin',
      setRole: (role) => set({ role }),
      isAdmin: () => get().role === 'admin',
    }),
    { name: 'finance-role' },
  ),
);
