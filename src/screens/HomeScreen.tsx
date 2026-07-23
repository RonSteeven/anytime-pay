import React, { useEffect, useState } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store';
import { RootStackParamList, NudgeMessage } from '../types';
import { HomeLayout } from '../layouts';
import {
  AvailableBalanceCard,
  RequestFundsButton,
  NudgeCard,
  NextDeductionCard,
  WellnessScoreCard,
} from '../components';
import { fetchNudgeMessages } from '../services/user';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { isAuthenticated, user, isUserLoading, fetchAndStoreUser, setNudgeUrl } = useAuthStore();
  const [nudgeMessage, setNudgeMessage] = useState<NudgeMessage | null>(null);
  const [isNudgeLoading, setIsNudgeLoading] = useState(false);

  // Fetch user data on mount - always fetch fresh data from API
  useEffect(() => {
    const loadUserData = async () => {
      if (isAuthenticated) {
        try {
          console.log('👤 [HOME] Fetching fresh user data from API...');
          await fetchAndStoreUser();
        } catch (error: any) {
          console.error('❌ [HOME] Failed to fetch user data:', error);
        }
      }
    };

    loadUserData();
  }, [isAuthenticated, fetchAndStoreUser]);

  // Fetch nudge messages on mount
  useEffect(() => {
    const loadNudgeMessages = async () => {
      if (isAuthenticated) {
        try {
          setIsNudgeLoading(true);
          console.log('💬 [HOME] Fetching nudge messages...');
          const messages = await fetchNudgeMessages();

          // Use the first message if available
          if (messages && messages.length > 0) {
            setNudgeMessage(messages[0]);
            console.log('✅ [HOME] Nudge message loaded:', messages[0].title);

            // Store the nudge URL in the store for use in NudgeScreen
            if (messages[0].link) {
              setNudgeUrl(messages[0].link);
            }
          }
        } catch (error: any) {
          console.error('❌ [HOME] Failed to fetch nudge messages:', error);
        } finally {
          setIsNudgeLoading(false);
        }
      }
    };

    loadNudgeMessages();
  }, [isAuthenticated, setNudgeUrl]);

  // Navigate to Onboarding when user logs out
  useEffect(() => {
    if (!isAuthenticated) {
      console.log('🔐 [HOME] User logged out, navigating to Onboarding');
      navigation.reset({
        index: 0,
        routes: [{ name: 'Onboarding' }],
      });
    }
  }, [isAuthenticated, navigation]);

  return (
    <HomeLayout
      screenName="Home"
      userName={user?.fullName || 'User'}
      userImageUrl={undefined}
      onNotificationPress={() => console.log('Notification pressed')}
      onSettingsPress={() => console.log('Settings pressed')}
      onHomePress={() => navigation.navigate('Home')}
      onNudgePress={() => navigation.navigate('Nudge')}
      onProfilePress={() => navigation.navigate('Profile')}
      activeTab="Home"
      isLoading={isUserLoading}
    >
      {/* Available Balance Card */}
      <AvailableBalanceCard
        currentBalance={user?.periodApprovedAmount || 0}
        // accessedAmount={user?.amountAccessedThisPeriod || 0}
        // totalAmount={(user?.periodApprovedAmount || 0) + (user?.amountAccessedThisPeriod || 0)}
        isLoading={isUserLoading}
      />

      {/* Request Funds Button */}
      <RequestFundsButton onPress={() => console.log('Request Funds pressed')} />

      {/* Nudge Card */}
      <NudgeCard
        title={nudgeMessage?.title}
        body={nudgeMessage?.body}
        isLoading={isNudgeLoading}
      />

      {/* Next Deduction Card */}
      <NextDeductionCard
        amount={user?.nextDeductionAmount || 0}
        accessUntil={user?.withdrawUntil || 'N/A'}
        lastPayday={user?.lastPayday || 'N/A'}
        nextPayday={user?.repaymentDate || 'N/A'}
        isLoading={isUserLoading}
      />

      {/* Wellness Score Card */}
      <WellnessScoreCard score={user?.EWAScore || 0} isLoading={isUserLoading} />
    </HomeLayout>
  );
};

export default HomeScreen;

