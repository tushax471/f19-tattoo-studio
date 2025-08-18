import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  useScrollTrigger,
  useMediaQuery,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
// import { Link } from 'react-scroll';

function NavbarPort() {
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 9 });
  const isMobile = useMediaQuery('(max-width:900px)');
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const navItems = ['Home', 'About', 'Feature' ,'Projects', 'Contact'];

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          background: trigger
            ? 'rgba(88, 61, 86, 0.38)'
            : 'linear-gradient(90deg, #1e3c72, #2a5298)',
          color: trigger ? '#000' : '#fff',
          backdropFilter: trigger ? 'blur(10px)' : 'none',
          transition: 'all 0.4s ease',
          boxShadow: trigger ? 4 : 0,
          px: 2,
        }}
      >
        <Toolbar>
          <Typography
            variant="h5"
            sx={{
              flexGrow: 1,
              fontWeight: 'bold',
              letterSpacing: 1,
              textTransform: 'uppercase',
            }}
          >
            Tushar's Portfolio
          </Typography>

          {isMobile ? (
            <>
              <IconButton
                edge="end"
                onClick={() => setDrawerOpen(true)}
                sx={{ color: trigger ? '#000' : '#fff' }}
              >
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
              >
                <Box sx={{ width: 200 }}>
                  <List>
                    {navItems.map((item) => (
                      <Link
                        key={item}
                        to={item.toLowerCase()}
                        smooth
                        duration={500}
                        offset={-70}
                        onClick={() => setDrawerOpen(false)}
                      >
                        <ListItem button>
                          <ListItemText primary={item} />
                        </ListItem>
                      </Link>
                    ))}
                  </List>
                </Box>
              </Drawer>
            </>
          ) : (
            <Box>
              {navItems.map((text) => (
                <Link
                  key={text}
                  to={text.toLowerCase()}
                  smooth
                  duration={500}
                  offset={-70}
                >
                  <Button
                    sx={{
                      fontSize: '1rem',
                      mx: 1,
                      px: 1,
                      py: 1,
                      color: trigger ? '#000' : '#fff',
                      fontWeight: 400,
                      position: 'relative',
                      '&:after': {
                        content: '""',
                        position: 'absolute',
                        width: '0%',
                        height: '1px',
                        left: 0,
                        bottom: 0,
                        backgroundColor: trigger ? '#000' : '#fff',
                        transition: '0.3s',
                      },
                      '&:hover:after': {
                        width: '100%',
                      },
                    }}
                  >
                    {text}
                  </Button>
                </Link>
              ))}
            </Box>
          )}
        </Toolbar>
      </AppBar>
    </>
  );
}

export default NavbarPort;
