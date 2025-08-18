import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Container, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CountUp from "react-countup";

export default function HomeTop() {
  const navigate = useNavigate();

  const images = ["bappa.jpeg", "demo.jpg", "demo2.jpeg", "demo3.jpeg"];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const stats = [
    { value: 6, suffix: "+", label: "Years of Experience" },
    { value: 4, suffix: "+", label: "Team Members" },
    { value: 951, suffix: "+", label: "Projects Completed" },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        height: "100vh",
        overflow: "hidden",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {images.map((img, index) => (
        <Box
          key={index}
          sx={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "absolute",
            inset: 0,
            opacity: index === currentImage ? 1 : 0,
            transition: "opacity 1s ease-in-out",
          }}
        />
      ))}

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box sx={{ maxWidth: { xs: "100%", md: "65%" }, mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: "bold", fontSize: { xs: "14px", sm: "16px" } }}
          >
            F19 TATTOO
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              mb: 2,
              lineHeight: 1.2,
              fontSize: { xs: "28px", sm: "36px", md: "44px" },
            }}
          >
            Every Stroke Tells A Story — Let’s Ink Yours
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 3,
              fontSize: { xs: "14px", sm: "16px", md: "18px" },
            }}
          >
            Experience world-class tattoo artistry at F19 Tattoo, Pune’s best
            tattoo studio. Our expert artists specialize in custom designs,
            realism, and intricate detailing to bring your vision to life.
          </Typography>

          <Button
            variant="contained"
            color="secondary"
            size="large"
            sx={{
              borderRadius: "30px",
              px: { xs: 3, sm: 4 },
              py: { xs: 1, sm: 1.2 },
              fontWeight: "bold",
              width: { xs: "100%", sm: "auto" },
              mt: 1,
              fontSize: { xs: "14px", sm: "16px" },
            }}
            onClick={() => navigate("/book-now")}
          >
            Book Now
          </Button>
        </Box>

        <Grid
          container
          spacing={3}
          justifyContent="center"
          sx={{ mb: { xs: 4, md: 6 } }}
        >
          {stats.map((item, i) => (
            <Grid item xs={12} sm={4} key={i}>
              <Box
                sx={{
                  textAlign: "center",
                  bgcolor: "rgba(0,0,0,0.4)",
                  backdropFilter: "blur(2px)",
                  borderRadius: "50%",
                  width: { xs: 140, sm: 160, md: 180 },
                  height: { xs: 140, sm: 160, md: 180 },
                  mx: "auto",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid rgba(77, 11, 11, 0.3)",
                  p: 2,
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  sx={{ fontSize: { xs: "20px", sm: "22px", md: "26px" } }}
                >
                  <CountUp end={item.value} duration={2.5} />
                  {item.suffix}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontSize: { xs: "12px", sm: "14px", md: "16px" } }}
                >
                  {item.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
