export interface VideoFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
}

export interface Tool {
  id: string;
  name: string;
  category: string;
  timestamp: string;
  confidence: number;
  duration: number; // Duration in seconds
}

export interface VideoAnalysis {
  videoId: string;
  tools: Tool[];
  processingTime: number;
  status: 'pending' | 'completed' | 'failed';
}
