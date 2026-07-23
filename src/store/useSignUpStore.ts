import { create } from 'zustand';

// Types for each step's data
export interface Step1Data {
  dateOfBirth: Date | null;
  ssnLastFour: string;
}

export interface Step2Data {
  email: string;
  firstName: string; // Received from API after Step 1
}

export interface Step3Data {
  password: string;
  confirmPassword: string;
}

export interface Step4Data {
  // TODO: Add fields for step 4
}

export interface Step5Data {
  // TODO: Add fields for step 5
}

// Complete sign-up data
export interface SignUpData {
  step1: Step1Data;
  step2: Step2Data;
  step3: Step3Data;
  step4: Step4Data;
  step5: Step5Data;
}

// Store state and actions
interface SignUpStore {
  // Data for each step
  data: SignUpData;
  
  // Current step (1-5)
  currentStep: number;
  
  // Actions
  setStep1Data: (data: Partial<Step1Data>) => void;
  setStep2Data: (data: Partial<Step2Data>) => void;
  setStep3Data: (data: Partial<Step3Data>) => void;
  setStep4Data: (data: Partial<Step4Data>) => void;
  setStep5Data: (data: Partial<Step5Data>) => void;
  setCurrentStep: (step: number) => void;
  resetSignUp: () => void;
  
  // Validation helpers
  isStep1Valid: () => boolean;
  isStep2Valid: () => boolean;
  isStep3Valid: () => boolean;
  isStep4Valid: () => boolean;
  isStep5Valid: () => boolean;
}

// Initial state
const initialData: SignUpData = {
  step1: {
    dateOfBirth: null,
    ssnLastFour: '',
  },
  step2: {
    email: '',
    firstName: '',
  },
  step3: {
    password: '',
    confirmPassword: '',
  },
  step4: {},
  step5: {},
};

// Email validation helper
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation helpers
export const passwordConstraints = {
  minLength: (password: string) => password.length >= 8,
  hasUppercase: (password: string) => /[A-Z]/.test(password),
  hasNumber: (password: string) => /[0-9]/.test(password),
  hasSpecialChar: (password: string) => /[!@#$%^&*]/.test(password),
};

export const isPasswordValid = (password: string): boolean => {
  return (
    passwordConstraints.minLength(password) &&
    passwordConstraints.hasUppercase(password) &&
    passwordConstraints.hasNumber(password) &&
    passwordConstraints.hasSpecialChar(password)
  );
};

export const useSignUpStore = create<SignUpStore>((set, get) => ({
  data: initialData,
  currentStep: 1,

  // Step 1 actions
  setStep1Data: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        step1: { ...state.data.step1, ...data },
      },
    })),

  // Step 2 actions
  setStep2Data: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        step2: { ...state.data.step2, ...data },
      },
    })),

  // Step 3 actions
  setStep3Data: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        step3: { ...state.data.step3, ...data },
      },
    })),

  // Step 4 actions
  setStep4Data: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        step4: { ...state.data.step4, ...data },
      },
    })),

  // Step 5 actions
  setStep5Data: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        step5: { ...state.data.step5, ...data },
      },
    })),

  // Set current step
  setCurrentStep: (step) => set({ currentStep: step }),

  // Reset all data
  resetSignUp: () => set({ data: initialData, currentStep: 1 }),

  // Validation helpers
  isStep1Valid: () => {
    const { step1 } = get().data;
    return (
      step1.dateOfBirth !== null &&
      step1.ssnLastFour.length === 4
    );
  },

  isStep2Valid: () => {
    const { step2 } = get().data;
    return isValidEmail(step2.email);
  },

  isStep3Valid: () => {
    const { step3 } = get().data;
    return (
      isPasswordValid(step3.password) &&
      step3.password === step3.confirmPassword &&
      step3.confirmPassword.length > 0
    );
  },

  isStep4Valid: () => {
    // TODO: Implement validation for step 4
    return true;
  },

  isStep5Valid: () => {
    // TODO: Implement validation for step 5
    return true;
  },
}));

