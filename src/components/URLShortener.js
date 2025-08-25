import React, { useState } from "react";
import {
  TextField,
  Button,
  Paper,
  Typography,
  Grid,
  Box,
  IconButton,
} from "@mui/material";
import { Add as AddIcon, Remove as RemoveIcon } from "@mui/icons-material";
import UrlService from "../services/urlService";
import {
  validateUrl,
  validateValidity,
  validateShortcode,
} from "../utils/validation";
import ErrorDisplay from "./ErrorDisplay";
import appLogger from "./components/LoggingMiddleware/LoggingMiddleware";
// ...existing code...

const UrlShortener = () => {
  const [urls, setUrls] = useState([
    { longUrl: "", validity: "", shortcode: "" },
  ]);
  const [results, setResults] = useState([]);
  const [errors, setErrors] = useState([]);

  const addUrlField = () => {
    if (urls.length < 5) {
      setUrls([...urls, { longUrl: "", validity: "", shortcode: "" }]);
    }
  };

  const removeUrlField = (index) => {
    if (urls.length > 1) {
      const newUrls = urls.filter((_, i) => i !== index);
      setUrls(newUrls);
    }
  };

  const updateUrlField = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    appLogger.info("URL shortening form submitted");

    const newErrors = [];
    const newResults = [];

    // Validate all URLs first
    for (let i = 0; i < urls.length; i++) {
      const { longUrl, validity, shortcode } = urls[i];

      if (!longUrl.trim()) continue; // Skip empty fields

      const urlValidation = validateUrl(longUrl);
      const validityValidation = validateValidity(validity);
      const shortcodeValidation = validateShortcode(shortcode);

      if (!urlValidation.isValid) {
        newErrors.push({
          index: i,
          field: "longUrl",
          message: urlValidation.error,
        });
      }

      if (!validityValidation.isValid) {
        newErrors.push({
          index: i,
          field: "validity",
          message: validityValidation.error,
        });
      }

      if (!shortcodeValidation.isValid) {
        newErrors.push({
          index: i,
          field: "shortcode",
          message: shortcodeValidation.error,
        });
      }
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors([]);

    // Process each URL
    for (let i = 0; i < urls.length; i++) {
      const { longUrl, validity, shortcode } = urls[i];

      if (!longUrl.trim()) continue; // Skip empty fields

      const result = await UrlService.shortenUrl(
        longUrl.trim(),
        validity ? parseInt(validity) : 30,
        shortcode.trim()
      );

      if (result.success) {
        newResults.push({
          index: i,
          originalUrl: longUrl,
          shortUrl: result.data.shortUrl,
          expiresAt: result.data.expiresAt,
        });
      } else {
        newErrors.push({ index: i, message: result.error });
      }
    }

    setResults(newResults);
    setErrors(newErrors);

    if (newErrors.length > 0) {
      appLogger.warn("URL shortening completed with errors", {
        errors: newErrors,
      });
    } else {
      appLogger.info("URL shortening completed successfully", {
        results: newResults,
      });
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h5" gutterBottom>
        URL Shortener
      </Typography>

      <ErrorDisplay errors={errors} />

      <form onSubmit={handleSubmit}>
        {urls.map((url, index) => (
          <Box
            key={index}
            sx={{ mb: 2, p: 2, border: "1px solid #eee", borderRadius: 1 }}
          >
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={5}>
                <TextField
                  fullWidth
                  label="Long URL"
                  value={url.longUrl}
                  onChange={(e) =>
                    updateUrlField(index, "longUrl", e.target.value)
                  }
                  placeholder="https://example.com"
                  error={errors.some(
                    (e) => e.index === index && e.field === "longUrl"
                  )}
                />
              </Grid>

              <Grid item xs={6} sm={2}>
                <TextField
                  fullWidth
                  label="Validity (minutes)"
                  type="number"
                  value={url.validity}
                  onChange={(e) =>
                    updateUrlField(index, "validity", e.target.value)
                  }
                  placeholder="30"
                  error={errors.some(
                    (e) => e.index === index && e.field === "validity"
                  )}
                />
              </Grid>

              <Grid item xs={6} sm={3}>
                <TextField
                  fullWidth
                  label="Custom Shortcode (optional)"
                  value={url.shortcode}
                  onChange={(e) =>
                    updateUrlField(index, "shortcode", e.target.value)
                  }
                  error={errors.some(
                    (e) => e.index === index && e.field === "shortcode"
                  )}
                />
              </Grid>

              <Grid item xs={2} sm={2}>
                {urls.length > 1 && (
                  <IconButton
                    onClick={() => removeUrlField(index)}
                    color="error"
                  >
                    <RemoveIcon />
                  </IconButton>
                )}
                {index === urls.length - 1 && urls.length < 5 && (
                  <IconButton onClick={addUrlField} color="primary">
                    <AddIcon />
                  </IconButton>
                )}
              </Grid>
            </Grid>
          </Box>
        ))}

        <Button type="submit" variant="contained" color="primary" fullWidth>
          Shorten URLs
        </Button>
      </form>

      {results.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Shortened URLs
          </Typography>
          {results.map((result, idx) => (
            <Paper key={idx} elevation={1} sx={{ p: 2, mb: 1 }}>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Original: {result.originalUrl}
              </Typography>
              <Typography variant="body1" gutterBottom>
                Shortened:{" "}
                <a
                  href={result.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {result.shortUrl}
                </a>
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Expires: {new Date(result.expiresAt).toLocaleString()}
              </Typography>
            </Paper>
          ))}
        </Box>
      )}
    </Paper>
  );
};

export default UrlShortener;
