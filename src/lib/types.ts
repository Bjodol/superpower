export interface AnalysisOutput {
  coreTraits: string[];
  underlyingStrength: string;
  emotionalPattern: string;
}

export interface ReframeOutput {
  superheroName: string;
  alias: string;
  powers: string[];
  origin: string;
}

export type SSEEvent =
  | { type: 'step_start'; step: 1 | 2 | 3; label: string }
  | { type: 'step_done'; step: 1 | 2 | 3; output: string }
  | { type: 'final'; post: string }
  | { type: 'error'; message: string };
