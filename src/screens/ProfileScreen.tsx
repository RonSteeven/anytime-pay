import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store';
import { RootStackParamList } from '../types';
import { HomeLayout } from '../layouts';
import { logout } from '../services/auth';

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Profile'>;

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  const { user, isUserLoading } = useAuthStore();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <HomeLayout
      userName={user?.fullName || 'User'}
      userImageUrl={undefined}
      onNotificationPress={() => console.log('Notification pressed')}
      onSettingsPress={() => console.log('Settings pressed')}
      onHomePress={() => navigation.navigate('Home')}
      onNudgePress={() => navigation.navigate('Nudge')}
      onProfilePress={() => navigation.navigate('Profile')}
      activeTab="Profile"
      screenName="Profile"
      isLoading={isUserLoading}
    >
      <View
        style={styles.contentContainer}
        accessible={true}
        accessibilityRole="text"
        accessibilityLabel="Profile Screen"
      >
        <Text style={styles.text} accessibilityRole="header">Profile Screen</Text>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Logout"
          accessibilityHint="Sign out of your account"
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </HomeLayout>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  logoutButton: {
    marginTop: 24,
    backgroundColor: '#1A1A1A',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 10,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default ProfileScreen;

