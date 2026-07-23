import { useAuthStore } from '../store/useAuthStore';

const MOCK_LOGIN_DELAY = 800;
const MOCK_SESSION_TOKEN = 'mock-session-token';

/**
 * Simulates the login flow using mock data (no backend/BFF involved)
 */
export const initiateLogin = async (): Promise<void> => {
  console.log('🔐 [AUTH] Starting mock login flow...');

  await new Promise((resolve) => setTimeout(resolve, MOCK_LOGIN_DELAY));

  const { setSessionToken } = useAuthStore.getState();
  await setSessionToken(MOCK_SESSION_TOKEN);
  console.log('✅ [AUTH] Mock login successful!');
};

/**
 * Logout - clears the local session
 */
export const logout = async (): Promise<void> => {
  const { clearAuth } = useAuthStore.getState();

  console.log('🔐 [AUTH] Starting logout...');
  await clearAuth();
  console.log('✅ [AUTH] Logout complete');
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return useAuthStore.getState().isAuthenticated;
};

/**
 * Get current session token
 */
export const getSessionToken = (): string | null => {
  return useAuthStore.getState().sessionToken;
};
