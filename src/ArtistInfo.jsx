import React from "react";
import { Container, Grid, Typography, Box, Button } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function ArtistInfo() {
  const navigate = useNavigate();
  const sectionVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={sectionVariant}
      >
        <Typography variant="h5" color="primary" gutterBottom>
          Artist Info
        </Typography>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={sectionVariant}
      >
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: "bold", textTransform: "uppercase", mb: 1 }}
        >
          Tejas Navaskar Story
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 4 }}>
          The Inspirational Journey of Tejas in the World of Tattoo Art
        </Typography>
      </motion.div>

      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={5}>
          <motion.img
            src="profile.jpeg"
            alt="Tejas Navaskar"
            style={{
              width: "100%",
              maxWidth: "400px",
              borderRadius: "8px",
              display: "block",
              margin: "0 auto",
            }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.3 }}
          />
        </Grid>

        <Grid item xs={12} md={7}>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
              Humble Beginnings and a Passion for Art
            </Typography>
            <Typography variant="body1" paragraph>
              Tejas, an emerging tattoo artist, grew up in a humble background,
              financially challenged and often feeling lost in his college
              studies. Despite the academic pressures, his heart was always
              drawn towards art. It was this innate passion that kept him going,
              even when the path seemed unclear.
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: "bold", mt: 3, mb: 1 }}>
              A Spark of Inspiration
            </Typography>
            <Typography variant="body1">
              One day, while scrolling through Instagram, Tejas stumbled upon a
              video by Allan Gois about the future of the tattoo industry. The
              video struck a chord with him, igniting a new dream. Inspired by
              the possibilities, Tejas began to explore tattoo art as a career
              option. However, financial constraints made it difficult for him
              to pursue formal education in tattoo art from Aliens Tattoo
              School.
            </Typography>
          </motion.div>
        </Grid>
      </Grid>

      <Box mt={8} textAlign={"center"}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={sectionVariant}
        >
          <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
            The Struggle and Breakthrough
          </Typography>
          <Typography variant="body1" paragraph>
            Undeterred, Tejas started learning on his own with the help of a
            friend. Despite their efforts, the lack of formal training and
            resources made it challenging to succeed. Recognizing the need for
            professional guidance, Tejas enrolled in the Foundation Course in
            Tattoo Art at Aliens Tattoo School in Mumbai. His dedication and
            quick learning abilities caught the attention of his mentors, who
            saw something special in him. Recognizing his potential, they
            upgraded his course to advanced training under the scholarship
            program, ensuring he didn’t have to bear any additional costs.
          </Typography>
        </motion.div>
      </Box>

      <Box mt={8} textAlign={"center"}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={sectionVariant}
        >
          <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
            Excelling and Earning Recognition
          </Typography>
          <Typography variant="body1" paragraph>
            With access to the best resources and training, Tejas excelled in
            his studies, outperforming his peers with his dedication and skill.
            His impressive performance earned him an internship at Aliens Tattoo
            School in Mumbai, which soon transitioned into a full-time position
            as a junior tattoo artist. Tejas’s willingness to travel and learn
            from the best tattoo artists across various Aliens Tattoo Studios
            further honed his skills, making him a versatile artist with a vast
            portfolio of mixed-style tattoo art.
          </Typography>
        </motion.div>
      </Box>

      <Grid container justifyContent="center" spacing={2} sx={{ mt: 5 }}>
        {["2.webp", "3.webp", "4.webp"].map((imgSrc, index) => (
          <Grid item key={index} xs={12} sm={6} md={4}>
            <motion.img
              src={imgSrc}
              alt={`Tejas Navaskar ${index + 1}`}
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "8px",
                display: "block",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: false, amount: 0.3 }}
            />
          </Grid>
        ))}
      </Grid>

      <Box mt={8} textAlign={"center"}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={sectionVariant}
        >
          <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
            A Rising Star in the Tattoo World
          </Typography>
          <Typography variant="body1" paragraph>
            Today, Tejas Navaskar stands as one of the leading tattoo artists at
            his own studio, F19 Tattoo. Renowned for his exceptional talent and
            passion for art, Tejas masterfully blends various tattoo styles,
            with each piece reflecting his deep artistic love and unwavering
            commitment to excellence. Clients are drawn to his remarkable
            ability to transform their visions into stunning, personalized
            tattoos—each design a unique expression of their story and
            individuality.
          </Typography>
        </motion.div>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{ borderRadius: "30px", px: 4, py: 1.5, fontWeight: "bold" }}
          onClick={() => {
            navigate("/portfolio");
            window.scrollTo(0, 0);
          }}
        >
          My Portfolio{" "}
        </Button>
      </Box>

      <Box mt={8} textAlign={"center"}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={sectionVariant}
        >
          <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
            A Versatile Artist
          </Typography>
          <Typography variant="body1" paragraph>
            Tejas’s artistic style is a blend of realism, minimalism, and
            geometric art. His versatility allows him to create stunning tattoos
            that range from lifelike portraits to simple, elegant tattoo designs
            and intricate geometric patterns. This adaptability not only
            showcases his technical prowess but also his ability to understand
            and bring to life his clients’ diverse visions.
          </Typography>
        </motion.div>
      </Box>
    </Container>
  );
}
