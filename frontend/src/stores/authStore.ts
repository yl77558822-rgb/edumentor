import { create } from 'zustand';
import { api } from '@/services/api-client';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: any | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email, password) => {
        try {
          const response: any = await api.post('/auth/login', { email, password });
          set({ user: response.data.user, token: response.data.token, isAuthenticated: true });
          localStorage.setItem('token', response.data.token);
        } catch (error) {
          throw error;
        }
      },

      register: async (data) => {
        try {
          const response: any = await api.post('/auth/register', data);
          set({ user: response.data, token: null, isAuthenticated: false });
        } catch (error) {
          throw error;
        }
      },

      logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
