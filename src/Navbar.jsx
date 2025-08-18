import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  CssBaseline,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import ColorLensIcon from "@mui/icons-material/ColorLens";
import BrushIcon from "@mui/icons-material/Brush";
import CloseIcon from "@mui/icons-material/Close";
import { useTheme } from "@mui/material/styles";

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const location = useLocation();

  const menuItems = [
    { text: "Home", path: "/" },
    { text: "Artist Info", path: "/artist-info" },
    { text: "Portfolio", path: "/portfolio" },
    { text: "Book Appointment", path: "/book-now" },
  ];

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  return (
    <>
      <CssBaseline />
      <AppBar position="sticky" color="primary" elevation={0}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Logo (clickable) */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <ColorLensIcon sx={{ fontSize: 35, mr: 0.5 }} />
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              F19 Tattoo Studio
            </Typography>
          </Box>

          {!isMobile && (
            <Box sx={{ display: "flex", gap: 2 }}>
              {menuItems.map((item, index) => {
                const isActive = item.path === location.pathname;
                return (
                  <Button
                    key={index}
                    component={Link}
                    to={item.path}
                    variant={isActive ? "contained" : "text"}
                    color={isActive ? "secondary" : "inherit"}
                    size={item.text === "Book Appointment" ? "large" : "medium"}
                    sx={{
                      fontWeight: isActive ? "bold" : "normal",
                      borderBottom: isActive
                        ? `2px solid ${theme.palette.secondary.main}`
                        : "none",
                      "&:hover": {
                        backgroundColor: theme.palette.secondary.main,
                        color: "#fff",
                      },
                    }}
                  >
                    {item.text}
                  </Button>
                );
              })}
            </Box>
          )}

          {isMobile && (
            <IconButton color="inherit" onClick={toggleDrawer(true)}>
              <BrushIcon sx={{ fontSize: 28 }} />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box sx={{ width: 250, p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              Menu
            </Typography>
            <IconButton onClick={toggleDrawer(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <List>
            {menuItems.map((item, index) => {
              const isActive = item.path === location.pathname;
              return (
                <ListItem key={index} disablePadding>
                  <ListItemButton
                    component={Link}
                    to={item.path}
                    onClick={toggleDrawer(false)}
                    selected={isActive}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      fontWeight: isActive ? "bold" : "normal",
                      "&.Mui-selected": {
                        backgroundColor: theme.palette.secondary.main,
                        color: "#fff",
                      },
                      "&:hover": {
                        backgroundColor: theme.palette.secondary.light,
                      },
                    }}
                  >
                    <ListItemText primary={item.text} />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
