export interface AlgorithmStep {
  id: string;
  action: string;
  description: string;
  activeNodes: (string | number)[];
  visitedNodes: (string | number)[];
  metadata?: Record<string, any>;
}

export type AlgorithmGenerator = Generator<AlgorithmStep, void, unknown>;

export interface ExecutionState {
  steps: AlgorithmStep[];
  currentStepIndex: number;
  isPlaying: boolean;
  playbackSpeed: number;
}
