import { useState } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import UsersPage from "./pages/UsersPage";
import Header from "./components/Header.tsx";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#982f2f",
      },
      secondary: {
        main: "#dc004e",
      },
      background: {
        default: darkMode ? "#121212" : "#f4f6f8",
        paper: darkMode ? "#1d1f24" : "#ffffff",
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            transition: "box-shadow 0.2s ease, transform 0.2s ease",
          },
        },
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header
        darkMode={darkMode}
        onThemeToggle={() => setDarkMode(!darkMode)}
      />
      <UsersPage />
    </ThemeProvider>
  );
}

export default App;
