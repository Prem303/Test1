import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Stack,
  Tooltip,
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

interface HeaderProps {
  darkMode: boolean;
  onThemeToggle: () => void;
}

export default function Header({ darkMode, onThemeToggle }: HeaderProps) {
  return (
    <AppBar position="sticky" elevation={2}>
      <Toolbar sx={{ minHeight: 70 }}>
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flexGrow: 1 }}>
          <PeopleIcon />
          <Typography variant="h6" component="h1" sx={{ fontWeight: 700 }}>
            User Management
          </Typography>
        </Stack>

        <Tooltip title={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
          <IconButton color="inherit" onClick={onThemeToggle} aria-label="toggle theme">
            {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
