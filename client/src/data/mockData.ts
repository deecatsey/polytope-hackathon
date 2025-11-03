import { Tool, VideoAnalysis } from '../types';

export const mockTools: Tool[] = [
  { id: '1', name: 'VSCode', category: 'IDE', timestamp: '00:00:45', confidence: 0.95, duration: 180 },
  { id: '2', name: 'Chrome DevTools', category: 'Browser', timestamp: '00:01:20', confidence: 0.92, duration: 95 },
  { id: '3', name: 'Terminal', category: 'Command Line', timestamp: '00:02:15', confidence: 0.98, duration: 65 },
  { id: '4', name: 'Figma', category: 'Design', timestamp: '00:03:30', confidence: 0.88, duration: 42 },
  { id: '5', name: 'Postman', category: 'API Testing', timestamp: '00:04:10', confidence: 0.93, duration: 58 },
  { id: '6', name: 'GitHub', category: 'Version Control', timestamp: '00:05:25', confidence: 0.97, duration: 38 },
  { id: '7', name: 'Docker Desktop', category: 'Container', timestamp: '00:06:40', confidence: 0.91, duration: 25 }
];

export const mockAnalysis: VideoAnalysis = {
  videoId: 'mock-video-1',
  tools: mockTools,
  processingTime: 3.5,
  status: 'completed'
};
