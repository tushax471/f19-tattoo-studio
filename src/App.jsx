import React from "react";
import Review from "./Review";
import Footer from "./Footer";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import BookNow from "./BookNow";
import ArtistInfo from "./ArtistInfo";
import Portfolio from "./Portfolio";
import Home from "./Home";
import Hmain from "./Hmain";
import Scroll from "./Scroll";
import HomeTop from "./HomeTop";
import ScrollToTop from "./ScrollOnTop";

export default function App() {
  return (
    <Router>
      <Navbar />
      <ScrollToTop/>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HomeTop/>
              <Hmain/>
              <Home />
              <Review />
            </>
          }
        />
        <Route path="/artist-info" element={<ArtistInfo />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/book-now" element={<BookNow />} />

      </Routes>
      <Scroll/>
      <Footer />
    </Router>
  );
}
