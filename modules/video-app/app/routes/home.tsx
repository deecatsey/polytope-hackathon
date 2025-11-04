import { useState } from "react";
import type { Route } from "./+types/home";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
} from "@mui/material";
import { Science, CloudUpload } from "@mui/icons-material";
import { VideoUpload } from "~/components/VideoUpload";
import { VideoRecord } from "~/components/VideoRecord";
import { VideoAnalysis } from "~/components/VideoAnalysis";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Video Upload & Record App" },
    { name: "description", content: "Upload or record videos with ease" },
  ];
}

export default function Home() {
  const [isAnalysisMode, setIsAnalysisMode] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        py: { xs: 2, md: 4 },
        px: { xs: 2, md: 4 },
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {/* Header */}
          <Box sx={{ textAlign: "center" }}>
            <Typography
              variant="h3"
              component="h1"
              fontWeight="bold"
              sx={{ mb: 1 }}
            >
              📹 Video Upload & Record
            </Typography>
            <Typography variant="h6" color="text.secondary">
              {isAnalysisMode
                ? "Analyze video for software detection"
                : "Upload a video file or use the recording interface"}
            </Typography>
          </Box>

          {/* Mode Toggle Card */}
          <Card sx={{ bgcolor: "action.hover" }}>
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  {isAnalysisMode ? (
                    <Science sx={{ fontSize: 24, color: "primary.main" }} />
                  ) : (
                    <CloudUpload sx={{ fontSize: 24, color: "primary.main" }} />
                  )}
                  <Box>
                    <Typography variant="h6" fontWeight="semibold">
                      {isAnalysisMode ? "Analysis Mode" : "Upload Mode"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {isAnalysisMode
                        ? "View software detection results"
                        : "Upload or record videos"}
                    </Typography>
                  </Box>
                </Box>
                <FormControlLabel
                  control={
                    <Switch
                      checked={isAnalysisMode}
                      onChange={(e) => setIsAnalysisMode(e.target.checked)}
                    />
                  }
                  label=""
                />
              </Box>
            </CardContent>
          </Card>

          {/* Main Content */}
          {isAnalysisMode ? (
            <VideoAnalysis />
          ) : (
            <Box>
              <Card>
                <Tabs
                  value={tabValue}
                  onChange={handleTabChange}
                  variant="fullWidth"
                  sx={{
                    borderBottom: 1,
                    borderColor: "divider",
                  }}
                >
                  <Tab label="Upload Video" />
                  <Tab label="Record Video" />
                </Tabs>
                <CardContent sx={{ p: 3 }}>
                  {tabValue === 0 && <VideoUpload />}
                  {tabValue === 1 && <VideoRecord />}
                </CardContent>
              </Card>
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
}
