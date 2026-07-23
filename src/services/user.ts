import { User } from '../types/user';
import { NudgeMessage, NudgeLocale } from '../types/nudge';
import { Platform, NativeModules } from 'react-native';

/**
 * User API service
 * Uses mock data - no backend involved
 */

const MOCK_NETWORK_DELAY = 500;

let mockUser: User = {
  accountID: '123e4567-e89b-12d3-a456-426614174000',
  activeAdvances: 2,
  activeEmployee: true,
  advanceApprovalStatus: 'approved',
  amountAccessedThisPeriod: 500,
  bookedAdvancesThisMonth: 1,
  capAdvances: 3,
  dateOfBirth: '1990-01-01',
  declinedReasons: '',
  employmentStatus: 'active',
  EWAScore: 85,
  firstTimeUser: false,
  fullName: 'Syeda Example',
  income: 3000,
  lastPayday: '2025-12-15',
  maxApprovedAmount: 1000,
  minimumAmount: 100,
  monthlyIncome: 3000,
  nextDeductionAmount: 250,
  overdueAdvances: 0,
  periodApprovedAmount: 1000,
  pushNotificationEnabled: true,
  repaymentDate: '2025-12-30',
  totalHistoricAdvances: 5,
  withdrawUntil: '2025-12-31',
};

const MOCK_NUDGE_MESSAGES: Record<NudgeLocale, NudgeMessage[]> = {
  'en-US': [
    {
      title: 'Build your financial wellness',
      body: 'Small steps today can lead to a stronger financial future. Explore Nudge to learn more.',
      link: 'https://nudge-veep.com',
    },
  ],
  'es-ES': [
    {
      title: 'Construye tu bienestar financiero',
      body: 'Pequeños pasos hoy pueden llevar a un futuro financiero más sólido. Explora Nudge para saber más.',
      link: 'https://nudge-veep.com',
    },
  ],
  'es-MX': [
    {
      title: 'Construye tu bienestar financiero',
      body: 'Pequeños pasos hoy pueden llevar a un futuro financiero más sólido. Explora Nudge para saber más.',
      link: 'https://nudge-veep.com',
    },
  ],
  'pt-BR': [
    {
      title: 'Construa seu bem-estar financeiro',
      body: 'Pequenos passos hoje podem levar a um futuro financeiro mais forte. Explore o Nudge para saber mais.',
      link: 'https://nudge-veep.com',
    },
  ],
};

/**
 * Fetches the current user's information (mock data)
 * @returns Promise<User> - The current user's data
 */
export const getCurrentUser = async (): Promise<User> => {
  console.log('👤 [USER] Fetching current user data (mock)...');
  await new Promise((resolve) => setTimeout(resolve, MOCK_NETWORK_DELAY));
  console.log('✅ [USER] User data fetched successfully (mock)');
  return { ...mockUser };
};

/**
 * Updates the current user's information (mock data)
 * @param userData - Partial user data to update
 * @returns Promise<User> - The updated user data
 */
export const updateCurrentUser = async (userData: Partial<User>): Promise<User> => {
  console.log('👤 [USER] Updating user data (mock)...');
  await new Promise((resolve) => setTimeout(resolve, MOCK_NETWORK_DELAY));
  mockUser = { ...mockUser, ...userData };
  console.log('✅ [USER] User data updated successfully (mock)');
  return { ...mockUser };
};

/**
 * Gets the device locale
 * @returns string - Device locale (e.g., 'en-US', 'es-ES')
 */
const getDeviceLocale = (): NudgeLocale => {
  try {
    let locale: string;

    if (Platform.OS === 'ios') {
      locale = NativeModules.SettingsManager?.settings?.AppleLocale ||
               NativeModules.SettingsManager?.settings?.AppleLanguages?.[0] ||
               'en-US';
    } else {
      locale = NativeModules.I18nManager?.localeIdentifier || 'en-US';
    }

    // Normalize locale format (e.g., 'en_US' -> 'en-US')
    locale = locale.replace('_', '-');

    // Map to supported locales
    if (locale.startsWith('es-ES')) return 'es-ES';
    if (locale.startsWith('es-MX')) return 'es-MX';
    if (locale.startsWith('es')) return 'es-ES'; // Default Spanish to es-ES
    if (locale.startsWith('pt-BR')) return 'pt-BR';
    if (locale.startsWith('pt')) return 'pt-BR'; // Default Portuguese to pt-BR

    // Default to en-US
    return 'en-US';
  } catch (error) {
    console.warn('⚠️ [USER] Failed to get device locale, defaulting to en-US:', error);
    return 'en-US';
  }
};

/**
 * Fetches nudge messages for the user (mock data)
 * @param locale - Optional locale override. If not provided, uses device locale
 * @returns Promise<NudgeMessage[]> - Array of nudge messages
 */
export const fetchNudgeMessages = async (locale?: NudgeLocale): Promise<NudgeMessage[]> => {
  const selectedLocale = locale || getDeviceLocale();
  console.log('💬 [NUDGE] Fetching nudge messages (mock)...');
  console.log('🌍 [NUDGE] Locale:', selectedLocale);

  await new Promise((resolve) => setTimeout(resolve, MOCK_NETWORK_DELAY));

  const messages = MOCK_NUDGE_MESSAGES[selectedLocale] ?? MOCK_NUDGE_MESSAGES['en-US'];
  console.log('✅ [NUDGE] Nudge messages fetched successfully (mock)');
  return messages;
};
