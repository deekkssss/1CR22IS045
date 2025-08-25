import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CircularProgress, Box, Typography, Paper } from "@mui/material";
import UrlService from "../services/urlService";
import appLogger from "./components/LoggingMiddleware/LoggingMiddleware";
// ...existing code...

const RedirectHandler = () => {
  const { shortcode } = useParams();
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    const handleRedirect = async () => {
      try {
        appLogger.info("Redirect handler activated", { shortcode });
        const result = UrlService.redirect(shortcode);

        if (result.success) {
          appLogger.info("Redirecting to original URL", {
            shortcode,
            longUrl: result.longUrl,
          });
          window.location.href = result.longUrl;
        } else {
          setStatus("error");
          setError(result.error);
          appLogger.error("Redirect failed in handler", {
            shortcode,
            error: result.error,
          });
        }
      } catch (err) {
        setStatus("error");
        setError("An unexpected error occurred");
        appLogger.error("Unexpected error in redirect handler", {
          shortcode,
          error: err.message,
        });
      }
    };

    handleRedirect();
  }, [shortcode]);

  if (status === "loading") {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "50vh",
        }}
      >
        <CircularProgress />
        <Typography variant="h6" sx={{ ml: 2 }}>
          Redirecting...
        </Typography>
      </Box>
    );
  }

  if (status === "error") {
    return (
      <Paper elevation={3} sx={{ p: 4, textAlign: "center", mt: 4 }}>
        <Typography variant="h5" color="error" gutterBottom>
          Redirect Failed
        </Typography>
        <Typography variant="body1">{error}</Typography>
      </Paper>
    );
  }

  return null;
};

export default RedirectHandler;
