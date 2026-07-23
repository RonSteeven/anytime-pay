import React from 'react';
import Button from './Button';

interface RequestFundsButtonProps {
  onPress?: () => void;
}

export const RequestFundsButton: React.FC<RequestFundsButtonProps> = ({ onPress }) => {
  return (
    <Button
      title="Request Funds"
      variant="contained"
      onPress={onPress || (() => {})}
      accessibilityLabel="Request Funds"
      accessibilityHint="Request early access to your earned wages"
    />
  );
};

