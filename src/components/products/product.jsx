import { useEffect, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import ProductsList from "./productslist";

const NAVY = "#071b3f";
const YELLOW = "#FFC400";
const GOLD_TEXT = "#7a6000";

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.2) {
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

const focusAreas = ["Custom SPM machinery", "Hydraulic systems", "Industrial automation solutions"];

function Product() {
  const [headRef, headSeen] = useInView(0.2);

  return (
    <Box
      sx={{
        px: { xs: "16px", sm: "5%" },
        py: { xs: "48px", sm: "64px", md: "88px", lg: "104px" },
        background: "#f5f7fb",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto" }}>
        <Box ref={headRef} sx={{ mb: { xs: 5, md: 8 } }}>
          <Typography
            variant="overline"
            sx={{
              display: "block",
              color: GOLD_TEXT,
              fontWeight: 700,
              letterSpacing: 2.5,
              fontSize: { xs: "11px", sm: "12px", md: "13px", lg: "14px" },
              ...fade(headSeen, 0),
            }}
          >
            OUR PRODUCTS
          </Typography>

          <Typography
            component="h1"
            sx={{
              mt: 2,
              color: NAVY,
              fontWeight: 700,
              lineHeight: 1.18,
              letterSpacing: "-0.01em",
              maxWidth: "20em",
              fontSize: { xs: "28px", sm: "36px", md: "46px", lg: "54px" },
              ...fade(headSeen, 0.1),
            }}
          >
            Special Purpose Machines & Industrial Automation Solutions
          </Typography>

          {/* thin yellow rule that draws in once */}
          <Box
            sx={{
              mt: { xs: 3, md: 4 },
              mb: { xs: 3, md: 4 },
              height: "3px",
              backgroundColor: YELLOW,
              width: headSeen ? "72px" : "0px",
              transition: "width 1s ease 0.5s",
            }}
          />

          <Typography
            sx={{
              color: "#3a4256",
              maxWidth: "62ch",
              lineHeight: 1.9,
              fontSize: { xs: "15px", sm: "16px", md: "17px" },
              "& strong": { color: NAVY, fontWeight: 700 },
              ...fade(headSeen, 0.25),
            }}
          >
            Explore our comprehensive range of <strong>custom SPM machinery</strong>,
            <strong> hydraulic systems</strong>, and <strong>industrial automation solutions </strong>
            designed for precision engineering and manufacturing efficiency across industries.
          </Typography>

          {/* the three focus areas named in the paragraph */}
          <Box
            sx={{
              mt: { xs: 3.5, md: 4.5 },
              display: "flex",
              flexWrap: "wrap",
              gap: { xs: 1, md: 1.5 },
              ...fade(headSeen, 0.4),
            }}
            aria-hidden="true"
          >
            {focusAreas.map((a) => (
              <Box
                key={a}
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  px: { xs: 2, md: 2.5 },
                  py: { xs: 0.9, md: 1.1 },
                  border: "1px solid #cfd8e8",
                  backgroundColor: "#fff",
                  color: NAVY,
                  fontWeight: 600,
                  fontSize: { xs: "13px", md: "14px" },
                  transition: "border-color 0.3s ease",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: "3px",
                    backgroundColor: YELLOW,
                    transform: "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 0.4s ease",
                  },
                  "@media (hover: hover)": {
                    "&:hover": { borderColor: NAVY },
                    "&:hover::after": { transform: "scaleX(1)" },
                  },
                }}
              >
                {a}
              </Box>
            ))}
          </Box>
        </Box>

        <ProductsList />
      </Box>
    </Box>
  );
}

export default Product;