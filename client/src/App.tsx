import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  ThemeProvider,
  CssBaseline,
  Button
} from '@mui/material';
import { VideoAnalysis } from './types';
import { mockAnalysis } from './data/mockData';
import { Header } from './components/Header';
import { VideoUpload } from './components/VideoUpload';
import { VideoPlayer } from './components/VideoPlayer';
import { AnalysisResults } from './components/AnalysisResults';
import { theme } from './theme/theme';

const App: React.FC = () => {
  const [analysis, setAnalysis] = useState<VideoAnalysis | null>(null);
  const [videoFileName, setVideoFileName] = useState<string>('');
  const [debugMode, setDebugMode] = useState<boolean>(false);

  const handleVideoUpload = (file: File): void => {
    setVideoFileName(file.name);
    // Simulate API call delay
    setTimeout(() => {
      setAnalysis(mockAnalysis);
    }, 500);
  };

  const handleReset = (): void => {
    setAnalysis(null);
    setVideoFileName('');
  };

  const handleDebugToggle = (): void => {
    setDebugMode(!debugMode);
    if (!debugMode) {
      // When enabling debug mode, show analysis
      setVideoFileName('debug-video.mp4');
      setAnalysis(mockAnalysis);
    } else {
      // When disabling debug mode, reset to upload view
      handleReset();
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          backgroundColor: '#f5f5f5'
        }}
      >
        <Header debugMode={debugMode} onDebugToggle={handleDebugToggle} />
        
        <Container maxWidth="md" sx={{ py: 4 }}>
          <Paper
            elevation={3}
            sx={{
              padding: 3,
              borderRadius: 3,
              textAlign: 'center',
              mb: 4,
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)'
            }}
          >
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
              Analyze Your Video
            </Typography>
            
            <Typography variant="body1" color="text.secondary">
              Upload your video recording to detect the tools used
            </Typography>
          </Paper>

          {!analysis ? (
            <VideoUpload onVideoUpload={handleVideoUpload} />
          ) : (
            <Box>
              <VideoPlayer tools={analysis.tools} />
              <AnalysisResults analysis={analysis} videoFileName={videoFileName} />
              <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Button
                  variant="contained"
                  onClick={handleReset}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                    }
                  }}
                >
                  Analyze Another Video
                </Button>
              </Box>
            </Box>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default App;
