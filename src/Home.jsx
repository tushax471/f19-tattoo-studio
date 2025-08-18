import React from "react";
import { Box, Grid, Typography, Container, Paper } from "@mui/material";
import { motion } from "framer-motion";

export default function Home() {
  const steps = [
    {
      step: "01",
      title: "Consultation",
      description: "We discuss your ideas and vision for the perfect tattoo.",
    },
    {
      step: "02",
      title: "Design",
      description:
        "Our artists create custom designs tailored specifically to you.",
    },
    {
      step: "03",
      title: "Execution",
      description:
        "Our talented artists bring your design to life with precision.",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <Box sx={{ backgroundColor: "#faf6f6", py: 8 }}>
      <Container>
        <Typography
          variant="h4"
          align="center"
          sx={{ fontWeight: "bold", mb: 2, color: "primary.main" }}
        >
          OUR PROCESS
        </Typography>

        <Typography
          variant="h5"
          align="center"
          sx={{ fontWeight: "bold", mb: 4 }}
        >
          Experience the Art of Tattooing with Us
        </Typography>

        <Grid container spacing={4}>
          {steps.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                variants={cardVariants}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    textAlign: "center",
                    height: "100%",
                    border: "1px solid #e0e0e0",
                    borderRadius: 2,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", mb: 1 }}
                  >
                    STEP
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{ fontWeight: "bold", color: "primary.main" }}
                  >
                    {item.step}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: "bold", mt: 1, mb: 1 }}
                  >
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {item.description}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
