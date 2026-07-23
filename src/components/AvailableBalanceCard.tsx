import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

interface AvailableBalanceCardProps {
  currentBalance: number;
  accessedAmount?: number;
  totalAmount?: number;
  isLoading?: boolean;
}

export const AvailableBalanceCard: React.FC<AvailableBalanceCardProps> = ({
  currentBalance,
  isLoading = false,
}) => {
  // const progressPercentage = (accessedAmount / totalAmount) * 100;

  return (
    <View
      style={styles.container}
      accessible={!isLoading}
      accessibilityRole="summary"
      accessibilityLabel={isLoading ? 'Loading balance' : `Available Balance: ${currentBalance.toFixed(2)} dollars`}
    >
      <Text style={styles.title} accessibilityRole="header">Available Balance</Text>

      <View style={styles.card}>
        {isLoading ? (
          <View
            style={styles.loadingContainer}
            accessible={true}
            accessibilityRole="progressbar"
            accessibilityLabel="Loading balance data"
          >
            <ActivityIndicator size="large" color="#85BF3F" accessibilityLabel="Loading" />
            <Text style={styles.loadingText}>Loading data....</Text>
          </View>
        ) : (
          <>
            <View style={styles.balanceContainer}>
              <Text style={styles.balanceLabel}>Current balance:</Text>
              <Text style={styles.balanceAmount} accessibilityLabel={`${currentBalance.toFixed(2)} dollars`}>
                ${currentBalance.toFixed(2)}
              </Text>
            </View>

            {/* <View style={styles.progressSection}>
              <Text style={styles.progressText}>
                You have accessed ${accessedAmount.toFixed(0)} of your ${totalAmount.toFixed(0)}
              </Text>

              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBarFill,
                    { width: `${progressPercentage}%` },
                  ]}
                />
              </View>

              <View style={styles.progressLabels}>
                <Text style={styles.progressLabel}>$0</Text>
                <Text style={styles.progressLabel}>${totalAmount.toFixed(0)}</Text>
              </View>
            </View> */}
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E7E8EC',
    borderRadius: 10,
    paddingTop: 20,
    paddingBottom: 7,
    paddingHorizontal: 7,
	  shadowColor: '#000000',
	  shadowOffset: { width: 0, height: 2 },
	  shadowOpacity: 0.54,
	  shadowRadius: 5.5,
	  elevation: 5,
  },
  title: {
    fontSize: 12,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 30,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666666',
  },
  balanceContainer: {
    // marginBottom: 16,
  },
  balanceLabel: {
    fontSize: 12,
    color: '#000000',
    // marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  // progressSection: {
  //   marginTop: 8,
  // },
  // progressText: {
  //   fontSize: 12,
  //   color: '#000000',
  //   marginBottom: 12,
  //   textAlign: 'center',
  //   fontWeight: '300',
  // },
  // progressBarContainer: {
  //   height: 10,
  //   backgroundColor: '#E0E0E0',
  //   borderRadius: 5,
  //   overflow: 'hidden',
  //   marginBottom: 8,
  // },
  // progressBarFill: {
  //   height: '100%',
  //   backgroundColor: '#7FA86E',
  //   borderRadius: 5,
  // },
  // progressLabels: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  // },
  // progressLabel: {
  //   fontSize: 14,
  //   color: '#000000',
  //   fontWeight: '300',
  // },
});

