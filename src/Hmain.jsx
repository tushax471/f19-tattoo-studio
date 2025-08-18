import { Container, Grid, Typography, Box, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import React from "react";

export default function Hmain() {
  const navigate = useNavigate();

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <Container sx={{ py: { xs: 4, md: 6 } }}>
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: "bold",
            textTransform: "uppercase",
            mb: 1,
            fontSize: { xs: "0.9rem", md: "1rem" },
          }}
        >
          Our Story
        </Typography>

        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
          sx={{
            fontSize: { xs: "1.8rem", md: "2.2rem" },
          }}
        >
          F19 Tattoo: A Journey Through Passion and Creativity
        </Typography>
      </motion.div>

      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={6} textAlign="center">
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Box
              component="img"
              src="imp.jpeg"
              alt="Tattoo Artist"
              sx={{
                width: "100%",
                maxWidth: { xs: "100%", sm: 450 },
                borderRadius: 2,
                boxShadow: 3,
              }}
            />
          </motion.div>
        </Grid>

        <Grid item xs={12} md={6}>
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                mb: 2,
                fontSize: { xs: "1.1rem", md: "1.25rem" },
              }}
            >
              From humble beginnings to a thriving tattoo studio, our story is
              one of dedication and artistry.
            </Typography>

            <Typography
              variant="body1"
              paragraph
              sx={{ fontSize: { xs: "0.95rem", md: "1rem" } }}
            >
              At F19 Tattoo, our journey began with a simple yet powerful
              mission: to transform passion into lasting art. From humble
              beginnings, we’ve grown into one of Pune’s premier tattoo studios,
              fueled by creativity, dedication, and craftsmanship. Every tattoo
              tells a story—and we’re here to bring yours to life. Our
              experienced artists work closely with clients, transforming
              visions into stunning realities through custom designs, realism,
              and portrait tattoos. We pride ourselves on providing a welcoming,
              inclusive, and safe space where every client feels at home.
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Typography
                variant="body1"
                sx={{ display: "flex", alignItems: "center" }}
              >
                <DoneAllIcon sx={{ mr: 1, color: "primary.main" }} />
                Experienced and talented artists.
              </Typography>
              <Typography
                variant="body1"
                sx={{ display: "flex", alignItems: "center" }}
              >
                <DoneAllIcon sx={{ mr: 1, color: "primary.main" }} />
                Custom designs tailored for you.
              </Typography>
              <Typography
                variant="body1"
                sx={{ display: "flex", alignItems: "center" }}
              >
                <DoneAllIcon sx={{ mr: 1, color: "primary.main" }} />
                Welcoming and inclusive studio environment.
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="primary"
              size="large"
              sx={{
                borderRadius: "30px",
                px: { xs: 2, sm: 4 },
                py: 1.5,
                fontWeight: "bold",
                width: { xs: "100%", sm: "auto" },
                mt: 2,
              }}
              onClick={() => {
                navigate("/artist-info");
                window.scrollTo(0, 0);
              }}
            >
              All About Artist
            </Button>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
}
