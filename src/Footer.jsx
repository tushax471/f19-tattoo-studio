import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Stack,
  Link,
} from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.95)), url('public/logo.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#CCCCCC",
        pt: { xs: 4, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 3, md: 4 }}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              F19 Tattoo Studio
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Passionate artistry in ink — crafting timeless tattoo experiences.
            </Typography>
            <Stack direction="row" spacing={1}>
              {[FacebookIcon, TwitterIcon, InstagramIcon].map((Icon, i) => (
                <IconButton
                  key={i}
                  sx={{
                    color: "#ccc",
                    "&:hover": { color: "#74d419ff", transform: "scale(1.1)" },
                    transition: "0.3s",
                  }}
                >
                  <Icon />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={6} md={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Key Features
            </Typography>
            <Stack spacing={1}>
              {[
                "Custom Tattoo Design",
                "Aftercare Guidance",
                "Walk-ins Welcome",
              ].map((text, index) => (
                <Link
                  key={index}
                  href="#"
                  underline="none"
                  color="inherit"
                  sx={{
                    "&:hover": { color: "#74d419ff", pl: 0.5 },
                    transition: "0.3s",
                  }}
                >
                  {text}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={6} md={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Resources
            </Typography>
            <Stack spacing={1}>
              {[
                {
                  text: "Instagram Portfolio",
                  link: "https://www.instagram.com/f19tattoopune/",
                },
                { text: "Tattoo Aftercare", link: "#" },
                { text: "Booking Form", link: "/book-now" },
              ].map((item, index) => (
                <Link
                  key={index}
                  href={item.link}
                  underline="none"
                  color="inherit"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    "&:hover": { color: "#74d419ff", pl: 0.5 },
                    transition: "0.3s",
                  }}
                >
                  {item.text}
                </Link>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <Box
        sx={{
          mt: 4,
          py: 2,
          textAlign: "center",
          borderTop: "1px solid #333",
          fontSize: "0.85rem",
          color: "#999",
        }}
      >
        © {new Date().getFullYear()} F19 Tattoo Studio | Built with ❤️ using
        Material UI
        <br />
        Developed by{" "}
        <Link
          href="https://tusharpadwalportfolio.netlify.app/"
          underline="hover"
          sx={{
            fontWeight: "bold",
            color: "#1ca9e6ff",
            textShadow: "0 0 8px rgba(166, 219, 21, 0.7)",
            animation: "pulse 2s infinite",
            "@keyframes pulse": {
              "0%": { textShadow: "0 0 8px rgba(0, 135, 245, 0.7)" },
              "50%": { textShadow: "0 0 16px rgba(0, 45, 245, 1)" },
              "100%": { textShadow: "0 0 8px rgba(4, 0, 245, 0.7)" },
            },
          }}
          target="_blank"
          rel="noopener noreferrer"
        >
          Tushar Padwal
        </Link>
        {" | "}
        <Link
          href="https://www.linkedin.com/in/tusharpadwal/"
          underline="hover"
          color="inherit"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ "&:hover": { color: "#74d419ff" } }}
        >
          LinkedIn
        </Link>
        {" | "}
        <Link
          href="https://github.com/tushax471"
          underline="hover"
          color="inherit"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ "&:hover": { color: "#74d419ff" } }}
        >
          GitHub
        </Link>
      </Box>
    </Box>
  );
};

export default Footer;
