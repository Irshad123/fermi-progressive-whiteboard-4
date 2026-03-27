import { create } from 'zustand';

export type Step = 1 | 2 | 3;
export type SubStep = 1 | 2;

interface SolverState {
  currentStep: Step;
  subStep: SubStep;
  selectedConcept: string | null;
  car1Answer: string | null;
  car2Answer: string;
  finalAnswer: string;
  stepsHistory: string[];
  attempts: number;
  showSuccess: boolean;
  errorState: string | null;
  setErrorState: (error: string | null) => void;
  setSelectedConcept: (value: string) => void;
  setCar1Answer: (value: string) => void;
  setCar2Answer: (value: string) => void;
  setFinalAnswer: (value: string) => void;
  incrementAttempts: () => void;
  pushHistory: (entry: string) => void;
  advanceToStep2: () => void;
  advanceToSubStep2: () => void;
  advanceToFinal: () => void;
  setShowSuccess: (show: boolean) => void;
}

export const useSolverStore = create<SolverState>((set) => ({
  currentStep: 1,
  subStep: 1,
  selectedConcept: null,
  car1Answer: null,
  car2Answer: '',
  finalAnswer: '',
  stepsHistory: [],
  attempts: 0,
  showSuccess: false,
  errorState: null,
  setErrorState: (errorState) => set({ errorState }),
  setSelectedConcept: (selectedConcept) => set({ selectedConcept }),
  setCar1Answer: (car1Answer) => set({ car1Answer }),
  setCar2Answer: (car2Answer) => set({ car2Answer }),
  setFinalAnswer: (finalAnswer) => set({ finalAnswer }),
  incrementAttempts: () => set((state) => ({ attempts: state.attempts + 1 })),
  pushHistory: (entry) =>
    set((state) => ({
      stepsHistory: state.stepsHistory.includes(entry) ? state.stepsHistory : [...state.stepsHistory, entry],
    })),
  advanceToStep2: () => set({ currentStep: 2, subStep: 1, errorState: null }),
  advanceToSubStep2: () => set({ subStep: 2, errorState: null }),
  advanceToFinal: () => set({ currentStep: 3, errorState: null }),
  setShowSuccess: (showSuccess) => set({ showSuccess }),
}));
