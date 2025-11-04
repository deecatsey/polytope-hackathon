import { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Button,
  Chip,
  Typography,
  Paper,
} from "@mui/material";
import {
  Videocam,
  StopCircle,
  FiberManualRecord,
} from "@mui/icons-material";

export function VideoRecord() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleStartRecording = () => {
    setIsRecording(true);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
  };

  return (
    <Box>
      <Card>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1.5,
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          <Typography variant="h6">Video Recording</Typography>
          <Chip
            label={isRecording ? "Recording" : "Ready"}
            color={isRecording ? "error" : "default"}
            size="small"
          />
        </Box>
        <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {/* Mock Camera Preview */}
          <Paper
            elevation={0}
            sx={{
              position: "relative",
              aspectRatio: "16/9",
              bgcolor: "action.hover",
              borderRadius: 1,
              border: 1,
              borderColor: "divider",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Videocam sx={{ fontSize: 80, color: "text.secondary", mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 0.5 }}>
                Camera Preview (Mock UI)
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Recording functionality coming soon
              </Typography>
            </Box>

            {/* Recording Indicator */}
            {isRecording && (
              <Box
                sx={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  bgcolor: "error.main",
                  color: "error.contrastText",
                  px: 1.5,
                  py: 0.75,
                  borderRadius: "20px",
                  animation: "pulse 1.5s infinite",
                  "@keyframes pulse": {
                    "0%, 100%": { opacity: 1 },
                    "50%": { opacity: 0.7 },
                  },
                }}
              >
                <FiberManualRecord sx={{ fontSize: 12 }} />
                <Typography variant="caption" fontWeight="medium">
                  REC
                </Typography>
              </Box>
            )}
          </Paper>

          {/* Timer */}
          <Box sx={{ textAlign: "center" }}>
            <Typography
              variant="h3"
              sx={{ fontFamily: "monospace", fontWeight: "bold" }}
            >
              {formatTime(recordingTime)}
            </Typography>
          </Box>

          {/* Controls */}
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
            {!isRecording ? (
              <Button
                size="large"
                variant="contained"
                startIcon={<FiberManualRecord />}
                onClick={handleStartRecording}
              >
                Start Recording
              </Button>
            ) : (
              <Button
                size="large"
                variant="contained"
                color="error"
                startIcon={<StopCircle />}
                onClick={handleStopRecording}
              >
                Stop Recording
              </Button>
            )}
          </Box>

          {/* Info Notice */}
          <Paper
            elevation={0}
            sx={{
              bgcolor: "action.hover",
              p: 2,
              borderRadius: 1,
            }}
          >
            <Typography variant="body2" color="text.secondary" textAlign="center">
              ℹ️ This is a mock recording interface. Actual camera access and recording functionality is not implemented yet.
            </Typography>
          </Paper>
        </CardContent>
      </Card>
    </Box>
  );
}
