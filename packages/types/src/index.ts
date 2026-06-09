export type NodeStatus = 'idle' | 'running' | 'completed' | 'failed';

export interface QAPair {
  index: number;
  question: string;
  answer: string;
}

export interface SkillScore {
  skill: string;
  score: number; // 0–10
  evidence: string[];
}

export interface Session {
  id: string;
  rawText: string;
  createdAt: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
}

export interface SSEEvent {
  node: string;
  status: NodeStatus;
  data?: unknown;
  error?: string;
}
