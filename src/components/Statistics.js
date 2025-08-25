import React, { useState, useEffect } from "react";
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Box,
} from "@mui/material";
import { OpenInNew as OpenInNewIcon } from "@mui/icons-material";
import UrlService from "../services/urlService";
import appLogger from "./components/LoggingMiddleware/LoggingMiddleware";
// ...existing code...

const Statistics = () => {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    appLogger.info("Statistics page loaded");
    const storedUrls = UrlService.getUrls();
    setUrls(storedUrls);
  }, []);

  const handleRedirect = (shortcode) => {
    appLogger.info("Redirect initiated from statistics page", { shortcode });
    const result = UrlService.redirect(shortcode);

    if (result.success) {
      window.open(result.longUrl, "_blank");
    } else {
      appLogger.error("Redirect failed from statistics", {
        shortcode,
        error: result.error,
      });
      alert(`Redirect failed: ${result.error}`);
    }
  };

  const getStatus = (expiresAt) => {
    return new Date() > new Date(expiresAt) ? "Expired" : "Active";
  };

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        URL Statistics
      </Typography>

      {urls.length === 0 ? (
        <Typography
          variant="body1"
          color="textSecondary"
          align="center"
          sx={{ py: 4 }}
        >
          No URLs have been shortened yet.
        </Typography>
      ) : (
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Short URL</TableCell>
                <TableCell>Original URL</TableCell>
                <TableCell>Clicks</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Expires</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {urls.map((url) => (
                <TableRow key={url.id}>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Typography variant="body2">
                        {`http://localhost:3000/${url.shortcode}`}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{
                        maxWidth: 200,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {url.longUrl}
                    </Typography>
                  </TableCell>
                  <TableCell>{url.clicks}</TableCell>
                  <TableCell>
                    {new Date(url.createdAt).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    {new Date(url.expiresAt).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={getStatus(url.expiresAt)}
                      color={
                        getStatus(url.expiresAt) === "Active"
                          ? "success"
                          : "error"
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      icon={<OpenInNewIcon />}
                      label="Open"
                      onClick={() => handleRedirect(url.shortcode)}
                      color="primary"
                      variant="outlined"
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
};

export default Statistics;
