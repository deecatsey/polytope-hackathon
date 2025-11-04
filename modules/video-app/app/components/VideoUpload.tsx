import { useState, useRef } from "react";
import type { ChangeEvent, DragEvent } from "react";
import {
  Box,
  Card,
  CardContent,
  Button,
  LinearProgress,
  Typography,
  IconButton,
  Paper,
} from "@mui/material";
import {
  CloudUpload,
  Close,
  VideoFile,
  CheckCircle,
} from "@mui/icons-material";

export function VideoUpload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("video/")) {
      setSelectedFile(file);
      setVideoUrl(URL.createObjectURL(file));
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("video/")) {
      setSelectedFile(file);
      setVideoUrl(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setVideoUrl(null);
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  return (
    <Box>
      {!selectedFile ? (
        <Paper
          elevation={0}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          sx={{
            border: "2px dashed",
            borderColor: isDragging ? "primary.main" : "divider",
            borderRadius: 2,
            bgcolor: isDragging ? "action.hover" : "background.paper",
            transition: "all 0.3s",
            cursor: "pointer",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              py: 12,
              px: 4,
            }}
          >
            <CloudUpload sx={{ fontSize: 64, color: "text.secondary", mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>
              Drag & Drop your video here
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              or
            </Typography>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
            <Button
              variant="contained"
              onClick={() => fileInputRef.current?.click()}
            >
              Browse Files
            </Button>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
              Supported formats: MP4, WebM, MOV, AVI
            </Typography>
          </Box>
        </Paper>
      ) : (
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
            <Typography variant="h6">Selected Video</Typography>
            <IconButton onClick={handleClear} size="small">
              <Close />
            </IconButton>
          </Box>
          <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {videoUrl && (
              <Box
                component="video"
                src={videoUrl}
                controls
                sx={{
                  width: "100%",
                  maxHeight: "400px",
                  borderRadius: 1,
                  border: 1,
                  borderColor: "divider",
                }}
              />
            )}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <VideoFile sx={{ fontSize: 16, color: "text.secondary" }} />
              <Typography variant="body2" fontWeight="medium">
                {selectedFile.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ({formatFileSize(selectedFile.size)})
              </Typography>
            </Box>
            {isUploading && (
              <Box>
                <LinearProgress variant="determinate" value={uploadProgress} />
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", textAlign: "center", mt: 1 }}
                >
                  Uploading... {uploadProgress}%
                </Typography>
              </Box>
            )}
            {!isUploading && uploadProgress < 100 && (
              <Button variant="contained" onClick={handleUpload} fullWidth>
                Upload Video
              </Button>
            )}
            {uploadProgress === 100 && (
              <Box sx={{ textAlign: "center" }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mb: 2 }}>
                  <CheckCircle sx={{ color: "success.main" }} />
                  <Typography variant="body2" color="success.main" fontWeight="medium">
                    Upload Complete!
                  </Typography>
                </Box>
                <Button variant="outlined" onClick={handleClear} fullWidth>
                  Upload Another Video
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
