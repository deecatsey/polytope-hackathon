import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Chip,
  List,
  ListItem,
  ListItemText,
  LinearProgress,
  Divider
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { Tool, VideoAnalysis } from '../types';

interface AnalysisResultsProps {
  analysis: VideoAnalysis | null;
  videoFileName?: string;
  videoDuration?: number;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ 
  analysis, 
  videoFileName,
  videoDuration = 420 // Default 7 minutes
}) => {
  if (!analysis) {
    return null;
  }

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}m ${secs}s`;
  };

  const calculatePercentage = (duration: number): number => {
    return (duration / videoDuration) * 100;
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'success';
    if (confidence >= 0.75) return 'primary';
    return 'warning';
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'IDE': '#667eea',
      'Browser': '#f093fb',
      'Command Line': '#4facfe',
      'Design': '#43e97b',
      'API Testing': '#fa709a',
      'Version Control': '#fee140',
      'Container': '#30cfd0'
    };
    return colors[category] || '#667eea';
  };

  return (
    <Paper
      elevation={3}
      sx={{
        padding: 4,
        borderRadius: 3
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <CheckCircleIcon sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
        <Box>
          <Typography variant="h5" gutterBottom>
            Analysis Complete
          </Typography>
          {videoFileName && (
            <Typography variant="body2" color="text.secondary">
              {videoFileName}
            </Typography>
          )}
        </Box>
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Processing Time: {analysis.processingTime}s
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Tools Detected: {analysis.tools.length}
        </Typography>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
        Detected Tools
      </Typography>

      <List>
        {analysis.tools.map((tool: Tool, index: number) => (
          <ListItem
            key={tool.id}
            sx={{
              backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white',
              borderRadius: 1,
              mb: 1,
              transition: 'all 0.2s',
              '&:hover': {
                backgroundColor: '#f0f0ff',
                transform: 'translateX(5px)'
              }
            }}
          >
            <ListItemText
              primary={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {tool.name}
                  </Typography>
                  <Chip
                    label={tool.category}
                    size="small"
                    sx={{
                      backgroundColor: getCategoryColor(tool.category),
                      color: 'white',
                      fontWeight: 'bold'
                    }}
                  />
                  <Chip
                    label={`${(tool.confidence * 100).toFixed(0)}% confidence`}
                    size="small"
                    color={getConfidenceColor(tool.confidence)}
                    variant="outlined"
                  />
                </Box>
              }
              secondary={
                <Box sx={{ mt: 0.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AccessTimeIcon sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        First seen: {tool.timestamp}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      •
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Active: {formatDuration(tool.duration)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      •
                    </Typography>
                    <Typography variant="body2" color="primary.main" fontWeight="bold">
                      {calculatePercentage(tool.duration).toFixed(1)}% of video
                    </Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={calculatePercentage(tool.duration)} 
                    sx={{ 
                      height: 6, 
                      borderRadius: 1,
                      backgroundColor: '#e0e0e0',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: getCategoryColor(tool.category)
                      }
                    }}
                  />
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>

      {analysis.status === 'pending' && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Analyzing video...
          </Typography>
          <LinearProgress />
        </Box>
      )}
    </Paper>
  );
};
