import { create } from 'zustand';
import { authApi } from '@/lib/api';
import toast from 'react-hot-toast';

interface User {
  id: string;
  email: string;
  storage_used: number;
  storage_limit: number;
  tier: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      const response = await authApi.login({ email, password });
      set({ user: response.user });
      // Store token in localStorage or cookies
      localStorage.setItem('token', response.token);
    } catch (error) {
      toast.error('Login failed');
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    try {
      await authApi.logout();
      set({ user: null });
      localStorage.removeItem('token');
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Logout failed');
    }
  },

  register: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      const response = await authApi.register({ email, password });
      set({ user: response.user });
      localStorage.setItem('token', response.token);
      toast.success('Account created successfully');
    } catch (error) {
      toast.error('Registration failed');
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
}));