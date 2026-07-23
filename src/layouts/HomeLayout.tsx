import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NavBar } from '../components/NavBar';
import { Tabs } from '../types';

interface HomeLayoutProps {
  userName: string;
  userImageUrl?: string;
  screenName?: string;
  onNotificationPress?: () => void;
  onSettingsPress?: () => void;
  onHomePress?: () => void;
  onNudgePress?: () => void;
  onProfilePress?: () => void;
  activeTab?: Tabs;
  isLoading?: boolean;
  children: React.ReactNode;
}

export const HomeLayout: React.FC<HomeLayoutProps> = ({
  userName,
  userImageUrl,
  screenName,
  onNotificationPress,
  onSettingsPress,
  onHomePress,
  onNudgePress,
  onProfilePress,
  activeTab = 'Home',
  isLoading = false,
  children,
}) => {
  const isHomeScreen = screenName === 'Home';
  const handleTabPress = (tab: Tabs) => {
    if (tab === 'Home' && onHomePress) {
      onHomePress();
    } else if (tab === 'Nudge' && onNudgePress) {
      onNudgePress();
    } else if (tab === 'Profile' && onProfilePress) {
      onProfilePress();
    }
  };

  return (
    <View style={styles.container}>
      {/* Gradient Header */}
      <LinearGradient
        colors={['#85BF3F', '#000000']}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientHeader}
      >
        <SafeAreaView edges={['top']} style={styles.safeArea}>
          {/* Header Content */}
          <View style={styles.headerContent}>
            {/* Top Row: Screen Name (if not Home) and Action Buttons */}
            <View style={styles.topRow}>
              {!isHomeScreen && <View style={styles.spacer} />}
              {!isHomeScreen && (
                <Text style={styles.screenNameText} accessibilityRole="header">{screenName}</Text>
              )}
              {/* Action Buttons */}
              <View style={[styles.actionButtons, isHomeScreen && styles.actionButtonsHome]}>
                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={onNotificationPress}
                  accessible={true}
                  accessibilityRole="button"
                  accessibilityLabel="Notifications"
                  accessibilityHint="View your notifications"
                >
                  <Ionicons name="notifications-outline" size={20} color="#FFFFFF" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={onSettingsPress}
                  accessible={true}
                  accessibilityRole="button"
                  accessibilityLabel="Settings"
                  accessibilityHint="Open settings"
                >
                  <Ionicons name="settings-outline" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>

            {/* User Info */}
            <View
              style={styles.userInfo}
              accessible={true}
              accessibilityRole="text"
              accessibilityLabel={isLoading ? 'Loading user information' : `${isHomeScreen ? 'Welcome, ' : ''}${userName}`}
            >
              {/* User Avatar */}
              <View style={styles.avatarContainer} accessible={false}>
                {userImageUrl ? (
                  <Image
                    source={{ uri: userImageUrl }}
                    style={styles.avatar}
                    accessible={true}
                    accessibilityRole="image"
                    accessibilityLabel={`${userName}'s profile picture`}
                  />
                ) : (
                  <View style={[styles.avatar, styles.avatarPlaceholder]}>
                    <Text style={styles.avatarText}>
                      {userName.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                )}
              </View>

              {/* Welcome Text (only on Home) / User Name */}
              <View style={styles.welcomeContainer} accessible={false}>
                {isHomeScreen && <Text style={styles.welcomeText}>Welcome,</Text>}
                {isLoading ? (
                  <View style={styles.loadingNameContainer}>
                    <ActivityIndicator size="small" color="#FFFFFF" accessibilityLabel="Loading" />
                    <Text style={styles.userName}>Loading</Text>
                  </View>
                ) : (
                  <Text style={styles.userName}>{userName}</Text>
                )}
              </View>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <NavBar activeTab={activeTab} onTabPress={handleTabPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  gradientHeader: {
    paddingBottom: 20,
    height: '25%',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 36,
    paddingBottom: 24,
  },
  headerContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  spacer: {
    width: 52, // Same width as actionButtons to balance the layout
  },
  screenNameText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButtonsHome: {
    marginLeft: 'auto',
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  avatarPlaceholder: {
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5B7F4E',
  },
  welcomeContainer: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  userName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  loadingNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    gap: 20,
    paddingTop: 30,
  },
});

