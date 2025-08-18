import React from "react";
import Slider from "react-slick";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Rating,
  Link,
} from "@mui/material";

const reviews = [
  {
    name: "Rominad Collado",
    rating: 5,
    text: `Amazing experience at Alien Tattoo Kochi. Loved my tattoo! (Thanks a lot Tejas, you are a great artist!) And the staff was super nice and helpful. Super clean and modern studio too. All the best to the team .`,
    link: "https://g.co/kgs/zPEU36t",
  },
  {
    name: "Raj Ragesh",
    rating: 5,
    text: `The team was awesome, since I was doing a coverup tattoo and was a bit challenging considering the placement and idea.The team was able to accomodate my thought and design the tattoo and did a fantastic job. Thank you Tejas for this beauty.`,
    link: "https://g.co/kgs/WmtCSDN",
  },
  {
    name: "Aneesh Tomy",
    rating: 5,
    text: `Cannot praise Tejas enough on the work he has done. I was very apprehensive initially since the last tattoo I got was 12 years ago in Cape Town and don’t know what to expect. Ajith helped me setting up appointment and quickly got to work with Tejas. Tejas got the design out and we were done in 1 hour. A consultation ended in a tattoo.`,
    link: "https://g.co/kgs/D4ihxij",
  },
  {
    name: "Draj D",
    rating: 5,
    text: `Had an awesome experience getting inked here today with Tejas. Right from the beginning the interactions with Ajith at reception and the artists were superb. I’ve got inked in various countries/cities, Thailand, Bali, Melbourne etc till date but the professionalism shown at aliens and their proficiency far outweighs the rest.`,
    link: "https ://g.co/kgs/sLnYdoX",
  },
  {
    name: "Hrishi Shelke",
    rating: 5,
    text: `I had an incredible experience at ALIENS TATTOO-PUNE.From the moment I walked in, the staff made me feel welcome and comfortable. The studio itself is spotless and has a great atmosphere, which made the entire process enjoyable. My artist Tejas Navaskar was extremely professional, attentive, and really took the time to listen to my ideas, offering expert advice to make sure my tattoo was exactly what I wanted.`,
  },
  {
    name: "Kiran Bhadauria",
    rating: 5,
    text: `Tejas and team are very accommodating, a jolly set of people. I have been to Aliens studio at Pune, Chandigarh, and now Kochi.`,
    link: "https://g.co/kgs/o4dvPMb",
  },
];

export default function ReviewSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 450,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    responsive: [
      {
        breakpoint: 900,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <Box sx={{ py: 8, backgroundColor: "#fff" }}>
      <Container>
        <Typography variant="h4" align="center" fontWeight={700} gutterBottom>
          What Our Customers Say
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          color="text.secondary"
          sx={{ mb: 6 }}
        >
          Hear from our satisfied customers who have experienced the quality and
          value of our products and services.
        </Typography>

        <Slider {...settings}>
          {reviews.map((review, index) => (
            <Box key={index} sx={{ px: 2 }}>
              <Card elevation={3}>
                <CardContent>
                  <Rating value={review.rating} readOnly />
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1, mb: 2 }}
                  >
                    {review.text}
                  </Typography>
                  <Link
                    href={review.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="hover"
                    color="primary"
                  >
                    Read more
                  </Link>

                  <Box sx={{ display: "flex", alignItems: "center", mt: 3 }}>
                    <Avatar src={review.avatar} alt={review.name} />
                    <Typography variant="subtitle2" sx={{ ml: 2 }}>
                      {review.name}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Slider>
      </Container>
    </Box>
  );
}
