import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import { motion } from "framer-motion";

import img1 from "./assets/1.jpg";
import img2 from "./assets/2.jpg";
import img3 from "./assets/3.jpeg";
import img4 from "./assets/4.jpg";
import img5 from "./assets/5.jpeg";
import img6 from "./assets/6.jpeg";
import img7 from "./assets/7.jpeg";
import img8 from "./assets/8.jpeg";
import img9 from "./assets/9.jpeg";
import img10 from "./assets/10.jpeg";
import img11 from "./assets/11.jpeg";
import img12 from "./assets/12.jpeg";
import img13 from "./assets/13.jpeg";
import img14 from "./assets/14.jpg";
import img15 from "./assets/15.jpeg";
import img16 from "./assets/16.jpeg";


const images = [img1, img2, img3, img4, img5, img6, img7, img8, img10, img11, img12, img13, img14, img15, img16, img9];

export default function Portfolio() {
  return (
    <Box sx={{ py: 6, backgroundColor: "#fff" }}>
      <Container>
        <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
          F19 Tattoo Portfolio – Art That Stays With You
        </Typography>

        <Typography
          variant="body1"
          align="center"
          color="text.secondary"
          sx={{ maxWidth: 700, mx: "auto", mb: 5 }}
        >
          At <b>F19 Tattoo</b>, we believe that every tattoo tells a story. Our
          portfolio showcases a diverse range of styles, from intricate
          black-and-grey realism to bold traditional designs. Whether you’re
          looking for a meaningful custom piece or a striking work of body art,
          our passion for precision and creativity ensures that your tattoo is
          as unique as you are.
        </Typography>

        <Grid container spacing={3}>
          {images.map((src, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              <motion.img
                src={src}
                alt={`Tattoo ${index + 1}`}
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "8px",
                  display: "block",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: false, amount: 0.2 }}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
