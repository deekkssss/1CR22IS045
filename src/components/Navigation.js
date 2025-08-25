import React from "react";
import { AppBar, Toolbar, Typography, Tabs, Tab, Box } from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";

const Navigation = () => {
  const location = useLocation();

  const getCurrentTab = () => {
    if (location.pathname === "/stats") return 1;
    return 0;
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          URL Shortener
        </Typography>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs value={getCurrentTab()} textColor="inherit">
            <Tab label="Shorten URL" component={RouterLink} to="/" />
            <Tab label="Statistics" component={RouterLink} to="/stats" />
          </Tabs>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;
