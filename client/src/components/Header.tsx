import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Button,
  Switch,
  FormControlLabel
} from '@mui/material';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import InfoIcon from '@mui/icons-material/Info';
import HelpIcon from '@mui/icons-material/Help';
import BugReportIcon from '@mui/icons-material/BugReport';

interface HeaderProps {
  debugMode: boolean;
  onDebugToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ debugMode, onDebugToggle }) => {
  return (
    <AppBar 
      position="static" 
      sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: 3
      }}
    >
      <Toolbar>
        <VideoLibraryIcon sx={{ fontSize: 32, mr: 2 }} />
        <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Video Analysis Tool
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControlLabel
            control={
              <Switch
                checked={debugMode}
                onChange={onDebugToggle}
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked': {
                    color: '#fff',
                  },
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                    backgroundColor: '#fff',
                  },
                }}
              />
            }
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <BugReportIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2">Debug</Typography>
              </Box>
            }
            sx={{ color: 'white', mr: 1 }}
          />
          <Button 
            color="inherit" 
            startIcon={<InfoIcon />}
            sx={{ 
              '&:hover': { 
                backgroundColor: 'rgba(255, 255, 255, 0.1)' 
              } 
            }}
          >
            About
          </Button>
          <IconButton 
            color="inherit"
            sx={{ 
              '&:hover': { 
                backgroundColor: 'rgba(255, 255, 255, 0.1)' 
              } 
            }}
          >
            <HelpIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
