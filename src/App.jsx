import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import Lenis from "@studio-freight/lenis";
import ReactGA from "react-ga4";

import Navbar from "./components/common/navbar";
import Breadcrumbs from "./components/common/breadcrumbs";
import Footer from "./components/common/footer";
import ScrollToTop from "./components/common/ScrollToTop";
import BackToTop from "./components/common/BackToTop";
import WhatsAppButton from "./components/common/WhatsAppButton";
import PageLoader from "./components/common/PageLoader";

import Home from "./pages/home";
import About from "./pages/about";
import Products from "./pages/products";
import Contact from "./pages/contact";
import ProductSingle from "./pages/productSingle";
import Careers from "./pages/careers";
import CareerSingle from "./pages/careerSingle";

import CookiePolicy from "./components/policies/CookiePolicy";
import PrivacyPolicy from "./components/policies/PrivacyPolicy";
import TermsAndConditions from "./components/policies/TermsAndConditions";

function App() {
  const location = useLocation();
  const isProd = import.meta.env.PROD;

  const [hideHeader, setHideHeader] = useState(false);

  useEffect(() => {
    if (!isProd) return;
    try {
      ReactGA.initialize("G-Q31XM6K6CH");
    } catch (error) {
      console.warn("Google Analytics initialization failed:", error);
    }
  }, [isProd]);

  useEffect(() => {
    if (!isProd) return;
    try {
      ReactGA.send({ hitType: "pageview", page: location.pathname });
    } catch (error) {
      console.warn("Google Analytics pageview failed:", error);
    }
  }, [location, isProd]);

  // Lenis setup
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      direction: "vertical",
      gestureDirection: "vertical",
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    window.lenis = lenis;

    let lastScroll = 0;

    const onScroll = ({ scroll }) => {
      const current = scroll;

      if (current > lastScroll && current > 100) {
        setHideHeader(true);
      } else if (current < lastScroll) {
        setHideHeader(false);
      }

      if (current < 50) {
        setHideHeader(false);
      }

      lastScroll = current;
    };

    lenis.on("scroll", onScroll);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.off("scroll", onScroll);
      lenis.destroy();
    };
  }, []);

  // ✅ Reset scroll on route change (Lenis-aware)
  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);

    // Also make sure the header reappears when landing on new page
    setHideHeader(false);
  }, [location.pathname]);

  return (
    <>
      <PageLoader />
      <ScrollToTop />
      <Navbar hidden={hideHeader} />

      <Box sx={{ pt: { xs: "110px", sm: "120px", md: "140px" } }}>
        <Breadcrumbs hidden={hideHeader} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products/:id" element={<ProductSingle />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:id" element={<CareerSingle />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        </Routes>
      </Box>

      <BackToTop />
      <WhatsAppButton />
      <Footer />
    </>
  );
}

export default App;