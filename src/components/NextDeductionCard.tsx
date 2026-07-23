import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface NextDeductionCardProps {
  amount: number;
  accessUntil: string;
  lastPayday: string;
  nextPayday: string;
  isLoading?: boolean;
}

// Date Icon SVG component
const DateIcon: React.FC<{ width?: number; height?: number }> = ({
  width = 10,
  height = 11,
}) => (
  <Svg width={width} height={height} viewBox="0 0 10 11" fill="none">
    <Path
      d="M5 6.05H7.77778V8.8H5V6.05ZM8.88889 1.1H8.33333V0H7.22222V1.1H2.77778V0H1.66667V1.1H1.11111C0.5 1.1 0 1.595 0 2.2V9.9C0 10.505 0.5 11 1.11111 11H8.88889C9.5 11 10 10.505 10 9.9V2.2C10 1.595 9.5 1.1 8.88889 1.1ZM8.88889 2.2V3.3H1.11111V2.2H8.88889ZM1.11111 9.9V4.4H8.88889V9.9H1.11111Z"
      fill="#C5EC9F"
    />
  </Svg>
);

// Loading indicator for date values
const LoadingValue: React.FC = () => (
  <View style={styles.loadingValueContainer}>
    <ActivityIndicator size="small" color="#85BF3F" />
    <Text style={styles.loadingText}>Loading</Text>
  </View>
);

export const NextDeductionCard: React.FC<NextDeductionCardProps> = ({
  amount,
  accessUntil,
  lastPayday,
  nextPayday,
  isLoading = false,
}) => {
  return (
    <View
      style={styles.card}
      accessible={!isLoading}
      accessibilityRole="summary"
      accessibilityLabel={isLoading
        ? 'Loading deduction information'
        : `Next deduction: ${amount.toFixed(2)} dollars. Access until ${accessUntil}. Last payday ${lastPayday}. Next payday ${nextPayday}.`}
    >
      <Text style={styles.title} accessibilityRole="header">Next Deduction:</Text>
      {isLoading ? (
        <View
          style={styles.loadingAmountContainer}
          accessible={true}
          accessibilityRole="progressbar"
          accessibilityLabel="Loading amount"
        >
          <ActivityIndicator size="small" color="#85BF3F" accessibilityLabel="Loading" />
          <Text style={styles.amount}>Loading</Text>
        </View>
      ) : (
        <Text style={styles.amount} accessibilityLabel={`${amount.toFixed(2)} dollars`}>
          ${amount.toFixed(2)}
        </Text>
      )}

      <View style={styles.datesContainer} accessible={false}>
        <View style={styles.dateItem} accessible={true} accessibilityLabel={`Access until: ${accessUntil}`}>
          <Text style={styles.dateLabel}>Access Untill:</Text>
          {isLoading ? (
            <LoadingValue />
          ) : (
            <View style={styles.dateValueContainer}>
              <DateIcon width={10} height={11} />
              <Text style={styles.dateValue}>{accessUntil}</Text>
            </View>
          )}
        </View>

        <View style={styles.dateItem} accessible={true} accessibilityLabel={`Last payday: ${lastPayday}`}>
          <Text style={styles.dateLabel}>Last Payday:</Text>
          {isLoading ? (
            <LoadingValue />
          ) : (
            <View style={styles.dateValueContainer}>
              <DateIcon width={10} height={11} />
              <Text style={styles.dateValue}>{lastPayday}</Text>
            </View>
          )}
        </View>

        <View style={styles.dateItem} accessible={true} accessibilityLabel={`Next payday: ${nextPayday}`}>
          <Text style={styles.dateLabel}>Next Payday:</Text>
          {isLoading ? (
            <LoadingValue />
          ) : (
            <View style={styles.dateValueContainer}>
              <DateIcon width={10} height={11} />
              <Text style={styles.dateValue}>{nextPayday}</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E7E8EC',
    padding: 20,
    shadowColor: '#000000',
	  shadowOffset: { width: 0, height: 2 },
	  shadowOpacity: 0.54,
	  shadowRadius: 5.5,
    elevation: 5,
    alignItems: 'center',
  },
  title: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  amount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 20,
  },
  loadingAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  loadingValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  loadingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000000',
  },
  datesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 12,
  },
  dateItem: {
    flex: 1,
    alignItems: 'center',
  },
  dateLabel: {
    fontSize: 11,
    color: '#666666',
    marginBottom: 4,
    textAlign: 'center',
  },
  dateValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
  },
});
