import { useRef } from "react";
import { Box, Typography, Button } from "@mui/material";
import { NavLink } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { HERO_IMAGE } from "../../config/media";

const MotionBox = motion.create(Box);

const EASE = [0.22, 1, 0.36, 1];

// Each headline line slides up from behind a mask. This is the one
// orchestrated moment on page load; everything else stays calm.
function RevealLine({ children, delay = 0, reduce }) {
  return (
    <Box component="span" sx={{ display: "block", overflow: "hidden", pb: "0.08em" }}>
      <MotionBox
        component="span"
        sx={{ display: "block" }}
        initial={reduce ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </MotionBox>
    </Box>
  );
}

function HeroSection() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  // Slow parallax on the background while scrolling past the hero
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  const fadeUp = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  const scrollNext = () => {
    const target = window.innerHeight;
    if (window.lenis) window.lenis.scrollTo(target, { duration: 1.4 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <Box
      ref={ref}
      component="section"
      sx={{
        minHeight: { xs: "88dvh", md: "100vh" },
        position: "relative",
        display: "flex",
        alignItems: { xs: "flex-start", md: "center" },
        overflow: "hidden",
        backgroundColor: "#071b3f", // shows if the image is slow or fails
      }}
    >
      {/* Background image with parallax + slow settle-in zoom */}
      <MotionBox
        style={{ y: reduce ? 0 : imgY }}
        sx={{ position: "absolute", inset: "-8% 0 -8% 0", zIndex: 0 }}
      >
        <MotionBox
          component="img"
          src={HERO_IMAGE}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          initial={reduce ? false : { scale: 1.18 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 2.4, ease: EASE }}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
      </MotionBox>

      {/* Blue overlay: strong on the text side, lets the image breathe on the right */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(90deg, rgba(7,27,63,0.96) 0%, rgba(7,27,63,0.82) 45%, rgba(7,27,63,0.38) 100%)",
        }}
      />

      {/* Moving blueprint grid (GPU composited) */}
      {!reduce && (
        <Box
          sx={{
            position: "absolute",
            inset: "-60px",
            zIndex: 1,
            backgroundImage:
              "linear-gradient(rgba(255,196,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,196,0,0.05) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            animation: "moveGrid 20s linear infinite",
            pointerEvents: "none",
            "@keyframes moveGrid": {
              from: { transform: "translate(0, 0)" },
              to: { transform: "translate(60px, 60px)" },
            },
          }}
        />
      )}

      {/* Soft yellow glow behind the headline */}
      <Box
        sx={{
          position: "absolute",
          zIndex: 1,
          width: { xs: 260, md: 520 },
          height: { xs: 260, md: 520 },
          left: { xs: "-80px", md: "2%" },
          top: { xs: "10%", md: "18%" },
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,196,0,0.16) 0%, rgba(255,196,0,0) 70%)",
          filter: "blur(10px)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <Box
        sx={{
          width: "100%",
          position: "relative",
          zIndex: 2,
          pt: { xs: "90px", sm: "120px", md: "160px" },
          pb: { xs: "60px", sm: "80px", md: "110px" },
        }}
      >
        <Box
          sx={{
            maxWidth: "1440px",
            width: "100%",
            mx: "auto",
            px: { xs: "16px", sm: "5%" },
          }}
        >
          <Box
            sx={{
              maxWidth: { xs: "100%", md: "720px", lg: "800px" },
              display: "flex",
              gap: { xs: 2, md: 3 },
            }}
          >
            {/* Yellow accent bar that draws down beside the headline */}
            <MotionBox
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              sx={{
                width: 4,
                flexShrink: 0,
                borderRadius: 2,
                transformOrigin: "top",
                background: "linear-gradient(180deg, #FFC400, rgba(255,196,0,0.1))",
                display: { xs: "none", sm: "block" },
              }}
            />

            <Box>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 300,
                  color: "white",
                  lineHeight: 1.15,
                  mb: 3,
                  fontSize: { xs: "28px", sm: "32px", md: "38px", lg: "44px" },
                }}
              >
                <RevealLine reduce={reduce} delay={0.15}>
                  Advanced
                </RevealLine>
                <RevealLine reduce={reduce} delay={0.3}>
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      color: "#FFC400",
                      fontWeight: 900,
                      fontSize: { xs: "34px", sm: "40px", md: "50px", lg: "58px" },
                      lineHeight: 1.1,
                      my: 0.5,
                    }}
                  >
                    Special Purpose Machines
                  </Box>
                </RevealLine>
                <RevealLine reduce={reduce} delay={0.45}>
                  for Industrial Automation
                </RevealLine>
              </Typography>

              <MotionBox {...fadeUp(0.8)}>
                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.78)",
                    mb: { xs: 4, md: 5 },
                    lineHeight: 1.75,
                    fontSize: { xs: "13px", sm: "14px", md: "15px", lg: "16px" },
                    maxWidth: "580px",
                  }}
                >
                  SP Engineers India designs and manufactures custom-built{" "}
                  <strong>industrial automation</strong> and
                  <strong> precision-engineered SPM machinery</strong> tailored
                  to complex manufacturing requirements.
                </Typography>
              </MotionBox>

              <MotionBox
                {...fadeUp(1)}
                sx={{ display: "flex", gap: { xs: 1.5, md: 2 }, flexWrap: "wrap" }}
              >
                <Button
                  component={NavLink}
                  to="/products"
                  variant="contained"
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    backgroundColor: "#FFC400",
                    color: "#071b3f",
                    fontWeight: 700,
                    fontSize: { xs: "12px", sm: "13px", md: "14px" },
                    px: { xs: 3, md: 4 },
                    py: { xs: 1.2, md: 1.5 },
                    borderRadius: "8px",
                    transition: "all 0.35s ease",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "100%",
                      height: "100%",
                      background:
                        "linear-gradient(120deg, transparent, rgba(255,255,255,0.45), transparent)",
                      transition: "all 0.6s ease",
                    },
                    "&:hover::before": { left: "100%" },
                    "&::after": { display: "none" },
                    "&:hover": {
                      backgroundColor: "#e6b000",
                      transform: "translateY(-4px)",
                      boxShadow: "0 12px 28px rgba(0,0,0,0.35)",
                    },
                    "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 3 },
                  }}
                >
                  Explore SPM Products
                </Button>

                <Button
                  component={NavLink}
                  to="/contact"
                  variant="outlined"
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    zIndex: 0,
                    borderColor: "rgba(255,255,255,0.5)",
                    color: "white",
                    fontWeight: 600,
                    fontSize: { xs: "12px", sm: "13px", md: "14px" },
                    px: { xs: 3, md: 4 },
                    py: { xs: 1.2, md: 1.5 },
                    borderRadius: "8px",
                    backdropFilter: "blur(4px)",
                    transition: "all 0.35s ease",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "white",
                      transform: "scaleX(0)",
                      transformOrigin: "left",
                      transition: "transform 0.35s ease",
                      zIndex: -1,
                    },
                    "&:hover::before": { transform: "scaleX(1)" },
                    "&::after": { display: "none" },
                    "&:hover": {
                      borderColor: "white",
                      color: "#071b3f",
                      transform: "translateY(-4px)",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
                    },
                    "&:focus-visible": { outline: "2px solid #FFC400", outlineOffset: 3 },
                  }}
                >
                  Contact Us
                </Button>
              </MotionBox>

              <MotionBox
                {...fadeUp(1.2)}
                component="button"
                type="button"
                onClick={scrollNext}
                aria-label="Scroll to next section"
                sx={{
                  mt: { xs: 5, md: 7 },
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  background: "none",
                  border: 0,
                  p: 0,
                  cursor: "pointer",
                  "&:hover .scroll-label": { color: "#FFC400" },
                  "&:focus-visible": { outline: "2px solid #FFC400", outlineOffset: 4 },
                }}
              >
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    animation: reduce ? "none" : "bounce 2s ease-in-out infinite",
                    "@keyframes bounce": {
                      "0%, 100%": { transform: "translateY(0)" },
                      "50%": { transform: "translateY(4px)" },
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 0,
                      height: 0,
                      borderLeft: "4px solid transparent",
                      borderRight: "4px solid transparent",
                      borderTop: "5px solid rgba(255,255,255,0.6)",
                    }}
                  />
                </Box>
                <Typography
                  className="scroll-label"
                  sx={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: { xs: "11px", md: "12px" },
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    transition: "color 0.3s",
                  }}
                >
                  Scroll to explore
                </Typography>
              </MotionBox>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default HeroSection;