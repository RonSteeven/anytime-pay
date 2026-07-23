import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '../config';
import { User } from '../types/user';

interface AuthState {
  sessionToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isUserLoading: boolean; // Loading state for user data fetching
  isInitialized: boolean;
  nudgeUrl: string | null; // URL from nudge messages API

  // Actions
  setSessionToken: (token: string) => Promise<void>;
  setUser: (user: User | null) => Promise<void>;
  setNudgeUrl: (url: string | null) => void;
  clearAuth: () => Promise<void>;
  initializeAuth: () => Promise<void>;
  fetchAndStoreUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  sessionToken: null,
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isUserLoading: false,
  isInitialized: false,
  nudgeUrl: null,

  setSessionToken: async (token: string) => {
    try {
      console.log('🔐 [STORE] Storing session token in SecureStore...');
      // Store token securely
      await SecureStore.setItemAsync(STORAGE_KEYS.SESSION_TOKEN, token);
      set({
        sessionToken: token,
        isAuthenticated: true,
      });
      console.log('✅ [STORE] Session token stored, isAuthenticated: true');
    } catch (error) {
      console.error('❌ [STORE] Failed to store session token:', error);
      throw error;
    }
  },

  setUser: async (user: User | null) => {
    try {
      if (user) {
        console.log('👤 [STORE] Storing user data in SecureStore...');
        await SecureStore.setItemAsync(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
        console.log('✅ [STORE] User data stored successfully');
      } else {
        console.log('👤 [STORE] Clearing user data from SecureStore...');
        await SecureStore.deleteItemAsync(STORAGE_KEYS.USER_DATA);
      }
      set({ user });
    } catch (error) {
      console.error('❌ [STORE] Failed to store user data:', error);
      throw error;
    }
  },

  setNudgeUrl: (url: string | null) => {
    set({ nudgeUrl: url });
  },

  clearAuth: async () => {
    try {
      console.log('🔐 [STORE] Deleting session token from SecureStore...');
      await SecureStore.deleteItemAsync(STORAGE_KEYS.SESSION_TOKEN);
      await SecureStore.deleteItemAsync(STORAGE_KEYS.USER_DATA);
      set({
        sessionToken: null,
        user: null,
        isAuthenticated: false,
        nudgeUrl: null,
      });
      console.log('✅ [STORE] Auth cleared, isAuthenticated: false');
    } catch (error) {
      console.error('❌ [STORE] Failed to clear auth:', error);
    }
  },

  initializeAuth: async () => {
    set({ isLoading: true });
    try {
      const token = await SecureStore.getItemAsync(STORAGE_KEYS.SESSION_TOKEN);
      const userData = await SecureStore.getItemAsync(STORAGE_KEYS.USER_DATA);

      if (token) {
        set({
          sessionToken: token,
          isAuthenticated: true,
          user: userData ? JSON.parse(userData) : null,
        });
      }
    } catch (error) {
      console.error('Failed to initialize auth:', error);
    } finally {
      set({ isLoading: false, isInitialized: true });
    }
  },

  fetchAndStoreUser: async () => {
    set({ isUserLoading: true });
    try {
      const { sessionToken } = get();

      if (!sessionToken) {
        console.warn('⚠️ [STORE] Cannot fetch user - no session token');
        throw new Error('No session token available');
      }

      console.log('👤 [STORE] Fetching user data from API...');

      // Import dynamically to avoid circular dependency
      const { getCurrentUser } = await import('../services/user');
      const userData = await getCurrentUser();

      // Store user data
      await get().setUser(userData);

      console.log('✅ [STORE] User data fetched and stored successfully');
    } catch (error) {
      console.error('❌ [STORE] Failed to fetch and store user:', error);
      throw error;
    } finally {
      set({ isUserLoading: false });
    }
  },
}));

export default useAuthStore;

