import { useState, useRef } from "react";
import {
  Box,
  Card,
  CardContent,
  Button,
  Chip,
  Typography,
  Paper,
  LinearProgress,
} from "@mui/material";
import {
  PlayArrow,
  CheckCircle,
  Cancel,
  Warning,
  FileDownload,
  Refresh,
} from "@mui/icons-material";

interface DetectedSoftware {
  name: string;
  version: string;
  status: "detected" | "not-found" | "uncertain";
  confidence: number;
  timestamp: string;
  duration: string;
  color: string;
  startTime: number;
  endTime: number;
}

export function VideoAnalysis() {
  const [currentTime, setCurrentTime] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const totalDuration = 222;

  
  const mockDetectedSoftware: DetectedSoftware[] = [
    {
      name: "Visual Studio Code",
      version: "1.84.2",
      status: "detected",
      confidence: 98,
      timestamp: "00:12",
      duration: "2m 34s",
      color: "#007ACC",
      startTime: 12,
      endTime: 166
    },
    {
      name: "Google Chrome",
      version: "119.0.6045",
      status: "detected",
      confidence: 95,
      timestamp: "00:24",
      duration: "1m 18s",
      color: "#4285F4",
      startTime: 24,
      endTime: 102
    },
    {
      name: "Docker Desktop",
      version: "4.25.0",
      status: "detected",
      confidence: 92,
      timestamp: "00:45",
      duration: "45s",
      color: "#2496ED",
      startTime: 45,
      endTime: 90
    },
    {
      name: "Slack",
      version: "4.35.1",
      status: "uncertain",
      confidence: 67,
      timestamp: "01:18",
      duration: "28s",
      color: "#E01E5A",
      startTime: 78,
      endTime: 106
    },
    {
      name: "Adobe Photoshop",
      version: "Unknown",
      status: "not-found",
      confidence: 0,
      timestamp: "-",
      duration: "-",
      color: "#31A8FF",
      startTime: 0,
      endTime: 0
    },
    {
      name: "Node.js",
      version: "20.9.0",
      status: "detected",
      confidence: 88,
      timestamp: "02:03",
      duration: "52s",
      color: "#339933",
      startTime: 123,
      endTime: 175
    },
    {
      name: "Postman",
      version: "10.19.0",
      status: "detected",
      confidence: 94,
      timestamp: "02:34",
      duration: "1m 8s",
      color: "#FF6C37",
      startTime: 154,
      endTime: 222
    }
  ];

  const formatTimeDisplay = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (timelineRef.current) {
      const rect = timelineRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, x / rect.width));
      setCurrentTime(percentage * totalDuration);
    }
  };

  const handleTimelineMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    handleTimelineClick(e);
  };

  const handleTimelineMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      handleTimelineClick(e);
    }
  };

  const handleTimelineMouseUp = () => {
    setIsDragging(false);
  };

  const getActiveSoftware = () => {
    return mockDetectedSoftware.filter(
      (sw) => sw.status === "detected" && currentTime >= sw.startTime && currentTime <= sw.endTime
    );
  };

  const getStatusIcon = (status: DetectedSoftware["status"]) => {
    switch (status) {
      case "detected":
        return <CheckCircle sx={{ fontSize: 16, color: "success.main" }} />;
      case "not-found":
        return <Cancel sx={{ fontSize: 16, color: "error.main" }} />;
      case "uncertain":
        return <Warning sx={{ fontSize: 16, color: "warning.main" }} />;
    }
  };

  const getStatusChip = (status: DetectedSoftware["status"]) => {
    switch (status) {
      case "detected":
        return <Chip label="Detected" color="success" size="small" />;
      case "not-found":
        return <Chip label="Not Found" color="error" size="small" />;
      case "uncertain":
        return <Chip label="Uncertain" color="warning" size="small" />;
    }
  };

  const detectedCount = mockDetectedSoftware.filter(s => s.status === "detected").length;
  const totalCount = mockDetectedSoftware.length;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Video Preview Section */}
      <Card>
        <Box sx={{ px: 2, py: 1.5, borderBottom: 1, borderColor: "divider" }}>
          <Typography variant="h6">Video Analysis</Typography>
        </Box>
        <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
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
              <PlayArrow sx={{ fontSize: 64, color: "text.secondary", mb: 2 }} />
              <Typography variant="h6" sx={{ mb: 0.5 }}>
                Video Placeholder
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Analyzing screen recording...
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={66}
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 4,
              }}
            />
          </Paper>

          {/* Timeline */}
          <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
              <Typography variant="body2" fontWeight="medium" color="text.secondary">
                {formatTimeDisplay(currentTime)} / {formatTimeDisplay(totalDuration)}
              </Typography>
              <Chip label="Analysis Complete" variant="outlined" size="small" />
            </Box>

            {/* Scrubbable Timeline */}
            <Box>
              <Box
                ref={timelineRef}
                onClick={handleTimelineClick}
                onMouseDown={handleTimelineMouseDown}
                onMouseMove={handleTimelineMouseMove}
                onMouseUp={handleTimelineMouseUp}
                onMouseLeave={handleTimelineMouseUp}
                sx={{
                  position: "relative",
                  height: 64,
                  bgcolor: "action.hover",
                  borderRadius: 1,
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                {/* Software activity bars */}
                {mockDetectedSoftware
                  .filter((sw) => sw.status === "detected")
                  .map((software, index) => {
                    const leftPercent = (software.startTime / totalDuration) * 100;
                    const widthPercent = ((software.endTime - software.startTime) / totalDuration) * 100;
                    return (
                      <Box
                        key={index}
                        sx={{
                          position: "absolute",
                          top: 8,
                          height: 48,
                          borderRadius: 0.5,
                          opacity: 0.7,
                          transition: "opacity 0.2s",
                          "&:hover": { opacity: 0.9 },
                          left: `${leftPercent}%`,
                          width: `${widthPercent}%`,
                          bgcolor: software.color,
                        }}
                        title={`${software.name}: ${software.timestamp} - ${software.duration}`}
                      />
                    );
                  })}

                {/* Playhead */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
            width: 2,
                    bgcolor: "text.primary",
                    zIndex: 10,
                    left: `${(currentTime / totalDuration) * 100}%`,
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      top: -4,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      bgcolor: "text.primary",
                    }}
                  />
                </Box>
              </Box>

              {/* Active software indicator */}
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1, minHeight: 32 }}>
                {getActiveSoftware().length > 0 ? (
                  getActiveSoftware().map((sw, index) => (
                    <Chip
                      key={index}
                      label={sw.name}
                      size="small"
                      sx={{
                        bgcolor: sw.color + "20",
                        borderColor: sw.color,
                        color: sw.color,
                        border: 1,
                      }}
                    />
                  ))
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    No active software at this time
                  </Typography>
                )}
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Software Detection Results */}
      <Card>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2, py: 1.5, borderBottom: 1, borderColor: "divider" }}>
          <Typography variant="h6">Detected Software</Typography>
          <Chip label={`${detectedCount} / ${totalCount} detected`} size="small" />
        </Box>
        <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {mockDetectedSoftware.map((software, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                border: 1,
                borderColor: "divider",
                borderRadius: 1,
                transition: "background-color 0.2s",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flex: 1 }}>
                {getStatusIcon(software.status)}
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                    <Typography variant="body1" fontWeight="medium">
                      {software.name}
                    </Typography>
                    {software.status === "detected" && (
                      <Typography variant="body2" color="text.secondary">
                        v{software.version}
                      </Typography>
                    )}
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
                    {software.status === "detected" && (
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: 0.5,
                          bgcolor: software.color,
                        }}
                        title="Timeline color"
                      />
                    )}
                    <Typography variant="caption" color="text.secondary">
                      Confidence: {software.confidence}%
                    </Typography>
                    {software.timestamp !== "-" && (
                      <Typography variant="caption" color="text.secondary">
                        @ {software.timestamp}
                      </Typography>
                    )}
                    {software.duration !== "-" && (
                      <Typography variant="caption" color="text.secondary">
                        • Active: {software.duration}
                      </Typography>
                    )}
                  </Box>
                </Box>
              </Box>
              <Box sx={{ ml: 2 }}>
                {getStatusChip(software.status)}
              </Box>
            </Paper>
          ))}

          <Paper elevation={0} sx={{ bgcolor: "action.hover", p: 2, borderRadius: 1, mt: 1 }}>
            <Typography variant="body2" color="text.secondary" textAlign="center">
              ℹ️ This is mock data. Software detection will be extracted from actual video analysis in the future.
            </Typography>
          </Paper>

          <Box sx={{ display: "flex", gap: 1.5, mt: 1 }}>
            <Button variant="outlined" startIcon={<FileDownload />} fullWidth>
              Export Results
            </Button>
            <Button variant="contained" startIcon={<Refresh />} fullWidth>
              Analyze Another Video
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
