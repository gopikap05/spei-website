import { useEffect, useRef, useState } from "react";
import { Box, Typography, Link } from "@mui/material";

const NAVY = "#071b3f";
const YELLOW = "#FFC400";
const GOLD_TEXT = "#7a6000";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (reduced() || !("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

const fade = (seen, delay = 0) => ({
  opacity: seen ? 1 : 0,
  transform: seen ? "none" : "translateY(18px)",
  transition: `opacity 0.9s ease ${delay}s, transform 0.9s cubic-bezier(.22,.61,.36,1) ${delay}s`,
});

function LocationMap() {
  const latitude = 12.768583;
  const longitude = 77.802028;

  const mapsLink = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

  // Optional: for the exact Google place card, open your place in Google Maps,
  // choose Share > Embed a map, and paste only the src="..." link between the quotes.
  const GOOGLE_EMBED_SRC = "";
  const embedSrc =
    GOOGLE_EMBED_SRC ||
    `https://www.google.com/maps?q=${latitude},${longitude}(SP%20Engineers%20India)&hl=en&z=16&output=embed`;

  const [ref, seen] = useInView(0.15);

  return (
    <Box
      sx={{
        px: { xs: "16px", sm: "5%" },
        py: { xs: "56px", sm: "72px", md: "88px", lg: "104px" },
        backgroundColor: "#f5f7fb",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <Box ref={ref} sx={{ maxWidth: "1440px", width: "100%", mx: "auto" }}>
        <Typography
          variant="overline"
          sx={{
            display: "block",
            color: GOLD_TEXT,
            fontWeight: 700,
            letterSpacing: 2.5,
            fontSize: { xs: "11px", sm: "12px", md: "13px" },
            ...fade(seen, 0),
          }}
        >
          OUR LOCATION
        </Typography>

        <Typography
          component="h2"
          sx={{
            mt: 2,
            color: NAVY,
            fontWeight: 700,
            lineHeight: 1.18,
            letterSpacing: "-0.01em",
            fontSize: { xs: "28px", sm: "34px", md: "42px", lg: "48px" },
            ...fade(seen, 0.1),
          }}
        >
          Find Us in Hosur, Tamil Nadu
        </Typography>

        <Box
          sx={{
            mt: { xs: 3, md: 3.5 },
            mb: { xs: 4, md: 5 },
            height: "3px",
            backgroundColor: YELLOW,
            width: seen ? "72px" : "0px",
            transition: "width 1s ease 0.5s",
          }}
        />

        {/* Map */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: { xs: "320px", sm: "400px", md: "460px", lg: "520px" },
            border: "1px solid #dfe5f0",
            borderTop: `3px solid ${NAVY}`,
            backgroundColor: "#e9eef7",
            overflow: "hidden",
            boxShadow: "0 24px 48px -24px rgba(7,27,63,0.3)",
            ...fade(seen, 0.25),
          }}
        >
          <iframe
            title="SP Engineers India location on Google Maps"
            src={embedSrc}
            width="100%"
            height="100%"
            style={{ border: 0, display: "block" }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Button overlay */}
          <Link
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            underline="none"
            sx={{
              position: "absolute",
              bottom: { xs: 12, md: 20 },
              right: { xs: 12, md: 20 },
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              px: { xs: 2, md: 2.5 },
              py: 1.3,
              backgroundColor: YELLOW,
              color: NAVY,
              fontWeight: 700,
              fontSize: { xs: "13px", md: "14px" },
              boxShadow: "0 10px 24px -10px rgba(7,27,63,0.5)",
              transition: "background-color 0.3s ease, color 0.3s ease",
              "&:hover": { backgroundColor: NAVY, color: YELLOW },
              "&:hover svg": { transform: "translateX(3px)" },
              "&:focus-visible": { outline: `3px solid ${NAVY}`, outlineOffset: "2px" },
            }}
          >
            Open in Google Maps
            {/* <Box
              component="svg"
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              sx={{ transition: "transform 0.3s ease" }}
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </Box> */}
          </Link>
        </Box>
      </Box>
    </Box>
  );
}

export default LocationMap;