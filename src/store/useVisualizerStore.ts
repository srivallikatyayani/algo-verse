import { create } from 'zustand';
import type { AlgorithmStep } from '../core/engine/types';

interface VisualizerState {
  steps: AlgorithmStep[];
  currentStepIndex: number;
  isPlaying: boolean;
  playbackSpeed: number;
  
  // Actions
  setSteps: (steps: AlgorithmStep[]) => void;
  play: () => void;
  pause: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  reset: () => void;
  setSpeed: (speed: number) => void;
}

const useVisualizerStore = create<VisualizerState>((set) => ({
  steps: [],
  currentStepIndex: 0,
  isPlaying: false,
  playbackSpeed: 1000,

  setSteps: (steps) => set({ steps, currentStepIndex: 0, isPlaying: false }),
  
  play: () => set({ isPlaying: true }),
  
  pause: () => set({ isPlaying: false }),
  
  stepForward: () => set((state) => {
    if (state.currentStepIndex < state.steps.length - 1) {
      return { currentStepIndex: state.currentStepIndex + 1 };
    }
    return { isPlaying: false };
  }),

  stepBackward: () => set((state) => {
    if (state.currentStepIndex > 0) {
      return { currentStepIndex: state.currentStepIndex - 1 };
    }
    return {};
  }),
  
  reset: () => set({ currentStepIndex: 0, isPlaying: false }),
  
  setSpeed: (speed) => set({ playbackSpeed: speed }),
}));

export default useVisualizerStore;
