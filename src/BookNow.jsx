import React from "react";
import PlaceIcon from "@mui/icons-material/Place";
import CallIcon from "@mui/icons-material/Call";
import MailIcon from "@mui/icons-material/Mail";
import {
  Box,
  Grid,
  Stack,
  TextField,
  Typography,
  Button,
  Link,
} from "@mui/material";

export default function BookNow() {
  return (
    <Box sx={{ p: { xs: 2, sm: 4 } }}>
      <Grid container spacing={4}>
        
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>
            Send Us a Message
          </Typography>
          <Typography mb={3}>
            Send us a message for any questions or just say hi!
          </Typography>

          <Stack spacing={2}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField label="First Name" variant="outlined" autoFocus fullWidth />
              <TextField label="Last Name" variant="outlined" fullWidth />
            </Stack>

            <TextField label="Contact" variant="outlined" fullWidth />
            <TextField
              label="Email"
              type="email"
              variant="outlined"
              fullWidth
              required
            />
            <TextField
              label="Message"
              variant="outlined"
              fullWidth
              multiline
              rows={4}
            />

            <Button variant="contained" size="large" fullWidth>
              Book Now
            </Button>
          </Stack>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>
            Contact Us
          </Typography>
          <Typography mb={3}>
            Here's how you can contact us for any questions or concerns.
          </Typography>

          <Stack direction="row" alignItems="flex-start" spacing={1} mb={1}>
            <PlaceIcon />
            <Link
              href="https://maps.google.com/?q=f19 tattoo, Shastri Nagar Rd, Kothrud, Pune, Maharashtra 411038"
              target="_blank"
              underline="hover"
              color="inherit"
              sx={{ wordBreak: "break-word" }}
            >
              Shop no: 5, Vijay Complex, Sangam Chowk, Shastri Nagar Rd, Kothrud,
              Pune, Maharashtra 411038
            </Link>
          </Stack>

          <Stack direction="row" alignItems="center" spacing={1} mb={1}>
            <CallIcon />
            <Link href="tel:7517050600" underline="hover" color="inherit">
              7517050600
            </Link>
          </Stack>

          <Stack direction="row" alignItems="center" spacing={1} mb={3}>
            <MailIcon />
            <Link
              href="mailto:f19tattoo@gmail.com"
              underline="hover"
              color="inherit"
            >
              f19tattoo@gmail.com
            </Link>
          </Stack>

          <Box sx={{ mt: 2 }}>
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.3948!2d73.8113!3d18.5089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf0a89c34b93%3A0x7b8e8f4a7!2sF19%20Tattoo!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              // loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
