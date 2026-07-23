/**
 * User types for API responses and state management
 * Matches the backend User interface
 */

export interface UserProfile {
  phone: string;
  address: string;
}

export interface User {
  accountID: string;
  activeAdvances: number;
  activeEmployee: boolean;
  advanceApprovalStatus: string;
  amountAccessedThisPeriod: number;
  bookedAdvancesThisMonth: number;
  capAdvances: number;
  dateOfBirth: string;
  declinedReasons: string;
  employmentStatus: string;
  EWAScore: number;
  firstTimeUser: boolean;
  fullName: string;
  income: number;
  lastPayday: string;
  maxApprovedAmount: number;
  minimumAmount: number;
  monthlyIncome: number;
  nextDeductionAmount: number;
  overdueAdvances: number;
  periodApprovedAmount: number;
  pushNotificationEnabled: boolean;
  repaymentDate: string;
  totalHistoricAdvances: number;
  withdrawUntil: string;
}

export interface UserMeResponse {
  data: User;
  meta: {
    correlationId: string;
    method: string;
    path: string;
    timestamp: string;
  };
}

export interface UserMeErrorResponse {
  success: false;
  error: string;
  message: string;
}

