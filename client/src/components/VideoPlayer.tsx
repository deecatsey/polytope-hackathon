import React, { useRef, useState, useEffect } from 'react';
import {
  Paper,
  Box,
  Typography,
  Slider,
  IconButton,
  Tooltip
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import { Tool } from '../types';

interface VideoPlayerProps {
  videoUrl?: string;
  tools: Tool[];
  videoDuration?: number;
}

const getCategoryColor = (category: string): string => {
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

const timeToSeconds = (timeStr: string): number => {
  const [hours, minutes, seconds] = timeStr.split(':').map(Number);
  return hours * 3600 + minutes * 60 + seconds;
};

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  videoUrl, 
  tools,
  videoDuration = 420 // Default 7 minutes
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(videoDuration);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const handleTimeUpdate = () => setCurrentTime(video.currentTime);
      const handleLoadedMetadata = () => setDuration(video.duration);
      
      video.addEventListener('timeupdate', handleTimeUpdate);
      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      
      return () => {
        video.removeEventListener('timeupdate', handleTimeUpdate);
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (video) {
      if (isPlaying) {
        video.pause();
      } else {
        video.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSliderChange = (event: Event, newValue: number | number[]) => {
    const video = videoRef.current;
    if (video) {
      const time = newValue as number;
      video.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Paper
      elevation={3}
      sx={{
        padding: 3,
        borderRadius: 3,
        mb: 3
      }}
    >
      <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
        Video Timeline
      </Typography>

      {/* Video Element (hidden for mock) */}
      <Box
        sx={{
          width: '100%',
          height: 300,
          backgroundColor: '#000',
          borderRadius: 2,
          mb: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        ) : (
          <Typography variant="h6" sx={{ color: '#666' }}>
            Video Preview
          </Typography>
        )}
      </Box>

      {/* Timeline with Markers */}
      <Box sx={{ px: 1 }}>
        <Box sx={{ position: 'relative', mb: 1 }}>
          <Slider
            value={currentTime}
            min={0}
            max={duration}
            onChange={handleSliderChange}
            sx={{
              '& .MuiSlider-thumb': {
                width: 16,
                height: 16,
              },
              '& .MuiSlider-track': {
                height: 6,
              },
              '& .MuiSlider-rail': {
                height: 6,
              },
            }}
          />
          {/* Tool Markers */}
          {tools.map((tool) => {
            const toolTime = timeToSeconds(tool.timestamp);
            const position = (toolTime / duration) * 100;
            
            return (
              <Tooltip
                key={tool.id}
                title={`${tool.name} - ${tool.timestamp}`}
                placement="top"
              >
                <Box
                  sx={{
                    position: 'absolute',
                    left: `${position}%`,
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 12,
                    height: 24,
                    backgroundColor: getCategoryColor(tool.category),
                    borderRadius: 1,
                    cursor: 'pointer',
                    border: '2px solid white',
                    boxShadow: 2,
                    transition: 'all 0.2s',
                    '&:hover': {
                      transform: 'translate(-50%, -50%) scale(1.2)',
                      boxShadow: 4
                    }
                  }}
                  onClick={() => {
                    const video = videoRef.current;
                    if (video) {
                      video.currentTime = toolTime;
                      setCurrentTime(toolTime);
                    }
                  }}
                />
              </Tooltip>
            );
          })}
        </Box>

        {/* Time Display and Controls */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
          <IconButton 
            onClick={togglePlay}
            sx={{ 
              color: 'primary.main',
              '&:hover': { backgroundColor: 'rgba(102, 126, 234, 0.1)' }
            }}
          >
            {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
          </IconButton>

          <IconButton 
            onClick={toggleMute}
            sx={{ 
              color: 'primary.main',
              '&:hover': { backgroundColor: 'rgba(102, 126, 234, 0.1)' }
            }}
          >
            {isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
          </IconButton>

          <Typography variant="body2" sx={{ minWidth: 120 }}>
            {formatTime(currentTime)} / {formatTime(duration)}
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          <Typography variant="caption" color="text.secondary">
            {tools.length} tools detected
          </Typography>
        </Box>

        {/* Legend */}
        <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #e0e0e0' }}>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
            Timeline Markers:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {Array.from(new Set(tools.map(t => t.category))).map((category) => (
              <Box
                key={category}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1,
                  py: 0.5,
                  borderRadius: 1,
                  backgroundColor: '#f5f5f5'
                }}
              >
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    backgroundColor: getCategoryColor(category),
                    borderRadius: 0.5
                  }}
                />
                <Typography variant="caption">{category}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Paper>
  );
};
