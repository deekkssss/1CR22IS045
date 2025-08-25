import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Container } from "@mui/material";
import Navigation from "./components/Navigation";
import UrlShortener from "./components/URLShortener";
import Statistics from "./components/Statistics";
import RedirectHandler from "./components/RedirectHandler";
import appLogger from "./components/LoggingMiddleware/LoggingMiddleware";
// ...existing code...

// Create a theme
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
});

function App() {
  appLogger.info("Application started");

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Navigation />
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Routes>
            <Route path="/" element={<UrlShortener />} />
            <Route path="/stats" element={<Statistics />} />
            <Route path="/:shortcode" element={<RedirectHandler />} />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
}

export default App;
