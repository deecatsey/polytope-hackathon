import React, { useState } from 'react';
import {
  Box,
  Button,
  Paper,
  Typography,
  LinearProgress
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import VideocamIcon from '@mui/icons-material/Videocam';

interface VideoUploadProps {
  onVideoUpload: (file: File) => void;
}

export const VideoUpload: React.FC<VideoUploadProps> = ({ onVideoUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('video/')) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    setIsProcessing(true);
    // Simulate processing delay
    setTimeout(() => {
      onVideoUpload(file);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <Paper
      elevation={3}
      sx={{
        padding: 4,
        textAlign: 'center',
        borderRadius: 3,
        border: isDragging ? '2px dashed #667eea' : '2px dashed #ccc',
        backgroundColor: isDragging ? '#f5f5ff' : 'white',
        transition: 'all 0.3s'
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <CloudUploadIcon sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
      
      <Typography variant="h5" gutterBottom>
        Upload Your Video
      </Typography>
      
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Drag and drop a video file here, or click to browse
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button
          variant="contained"
          component="label"
          startIcon={<CloudUploadIcon />}
          disabled={isProcessing}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
            }
          }}
        >
          Browse Files
          <input
            type="file"
            hidden
            accept="video/*"
            onChange={handleFileInput}
          />
        </Button>

        <Button
          variant="outlined"
          startIcon={<VideocamIcon />}
          disabled={isProcessing}
          sx={{
            borderColor: 'primary.main',
            color: 'primary.main'
          }}
        >
          Record Video
        </Button>
      </Box>

      {isProcessing && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Processing video...
          </Typography>
          <LinearProgress />
        </Box>
      )}
    </Paper>
  );
};
