import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import {
  HomeSelectedIcon,
  HomeNotSelectedIcon,
  NudgeSelectedIcon,
  NudgeNotSelectedIcon,
  TransactionsIcon,
  HistoryIcon,
  ProfileSelectedIcon,
  ProfileNotSelectedIcon,
} from '../assets/icons/NavBar';
import { Tabs } from '../types';

interface NavBarProps {
  activeTab: Tabs;
  onTabPress: (tab: Tabs) => void;
}

export const NavBar: React.FC<NavBarProps> = ({ activeTab, onTabPress }) => {
  return (
    <View style={styles.container} accessibilityRole="tablist" accessibilityLabel="Main navigation">
      {/* Home */}
      <TouchableOpacity
        onPress={() => onTabPress('Home')}
        style={styles.tabButton}
        accessible={true}
        accessibilityRole="tab"
        accessibilityLabel="Home"
        accessibilityState={{ selected: activeTab === 'Home' }}
        accessibilityHint="Navigate to home screen"
      >
        {activeTab === 'Home' ? <HomeSelectedIcon /> : <HomeNotSelectedIcon />}
      </TouchableOpacity>

      {/* Nudge */}
      <TouchableOpacity
        onPress={() => onTabPress('Nudge')}
        style={styles.tabButton}
        accessible={true}
        accessibilityRole="tab"
        accessibilityLabel="Nudge"
        accessibilityState={{ selected: activeTab === 'Nudge' }}
        accessibilityHint="Navigate to financial wellness education"
      >
        {activeTab === 'Nudge' ? <NudgeSelectedIcon /> : <NudgeNotSelectedIcon />}
      </TouchableOpacity>

      {/* Transactions - Disabled */}
      <TouchableOpacity
        onPress={() => {}}
        style={[styles.tabButton, styles.disabledTab]}
        disabled
        accessible={true}
        accessibilityRole="tab"
        accessibilityLabel="Transactions"
        accessibilityState={{ disabled: true }}
        accessibilityHint="Transactions feature coming soon"
      >
        <TransactionsIcon />
      </TouchableOpacity>

      {/* History - Disabled */}
      <TouchableOpacity
        onPress={() => {}}
        style={[styles.tabButton, styles.disabledTab]}
        disabled
        accessible={true}
        accessibilityRole="tab"
        accessibilityLabel="History"
        accessibilityState={{ disabled: true }}
        accessibilityHint="History feature coming soon"
      >
        <HistoryIcon />
      </TouchableOpacity>

      {/* Profile */}
      <TouchableOpacity
        onPress={() => onTabPress('Profile')}
        style={styles.tabButton}
        accessible={true}
        accessibilityRole="tab"
        accessibilityLabel="Profile"
        accessibilityState={{ selected: activeTab === 'Profile' }}
        accessibilityHint="Navigate to profile settings"
      >
        {activeTab === 'Profile' ? <ProfileSelectedIcon /> : <ProfileNotSelectedIcon />}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 34,
    left: 20,
    right: 20,
    backgroundColor: '#85BF3F',
    borderRadius: 20,
    height: 55,
    paddingHorizontal: 20,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tabButton: {
    padding: 5,
  },
  disabledTab: {
    opacity: 0.5,
  },
});

