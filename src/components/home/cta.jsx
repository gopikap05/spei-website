import { Box, Typography, Button } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { NavLink } from "react-router-dom";
import { Reveal } from "../common/Reveal";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/* Slowly rotating dashed ring (decoration) */
function Ring({ size, top, left, right, bottom, duration, reverse, opacity = 0.22 }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        borderRadius: "50%",
        border: `1.5px dashed rgba(255,196,0,${opacity})`,
        animation: `${reverse ? "ringCCW" : "ringCW"} ${duration}s linear infinite`,
        pointerEvents: "none",
        "@keyframes ringCW": { to: { transform: "rotate(360deg)" } },
        "@keyframes ringCCW": { to: { transform: "rotate(-360deg)" } },
        "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        // small yellow dot riding on the ring
        "&::after": {
          content: '""',
          position: "absolute",
          top: -5,
          left: "50%",
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: "#FFC400",
          boxShadow: "0 0 14px rgba(255,196,0,0.8)",
        },
      }}
    />
  );
}

function CTASection() {
  return (
    <Box
      component="section"
      sx={{
        px: { xs: "16px", sm: "5%" },
        py: { xs: "64px", sm: "80px", md: "104px", lg: "124px" },
        position: "relative",
        background: "linear-gradient(135deg, #071b3f 0%, #0b2a66 100%)",
        color: "white",
        overflow: "hidden",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Moving grid (GPU composited: transform, not backgroundPosition) */}
      <Box
        sx={{
          position: "absolute",
          inset: "-60px",
          backgroundImage:
            "linear-gradient(rgba(255,196,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,196,0,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          animation: "ctaGrid 25s linear infinite",
          pointerEvents: "none",
          "@keyframes ctaGrid": {
            from: { transform: "translate(0, 0)" },
            to: { transform: "translate(60px, 60px)" },
          },
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      />

      {/* Centre glow behind the heading */}
      <Box
        sx={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: { xs: 340, md: 760 },
          height: { xs: 340, md: 760 },
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,196,0,0.14), rgba(255,196,0,0) 65%)",
          pointerEvents: "none",
        }}
      />

      {/* Decorative rings (hidden on small phones to keep it clean) */}
      <Box sx={{ display: { xs: "none", sm: "block" } }}>
        <Ring size={420} top={-150} left={-130} duration={70} />
        <Ring size={300} bottom={-120} right={-80} duration={55} reverse />
        <Ring size={180} top={60} right="12%" duration={40} opacity={0.14} />
      </Box>

      <Box
        sx={{
          maxWidth: "1440px",
          width: "100%",
          mx: "auto",
          position: "relative",
          zIndex: 2,
          textAlign: "center",
        }}
      >
        <Reveal>
          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
            <Box sx={{ width: 28, height: 3, borderRadius: 2, backgroundColor: "#FFC400" }} />
            <Typography
              variant="overline"
              sx={{
                color: "#FFC400",
                fontWeight: 700,
                letterSpacing: 2,
                lineHeight: 1,
                fontSize: { xs: "11px", sm: "12px", md: "13px" },
              }}
            >
              LET'S WORK TOGETHER
            </Typography>
            <Box sx={{ width: 28, height: 3, borderRadius: 2, backgroundColor: "#FFC400" }} />
          </Box>
        </Reveal>

        <Reveal delay={0.08}>
          <Typography
            component="h2"
            sx={{
              fontWeight: 800,
              mb: 3,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              fontSize: { xs: "28px", sm: "36px", md: "48px", lg: "56px" },
            }}
          >
            Looking for a Custom
            <br />
            Special Purpose Machine?
          </Typography>
        </Reveal>

        <Reveal delay={0.16}>
          <Typography
            sx={{
              maxWidth: "680px",
              mx: "auto",
              color: "rgba(255,255,255,0.85)",
              mb: { xs: 4.5, md: 6 },
              lineHeight: 1.85,
              fontSize: { xs: "14px", sm: "15px", md: "16px", lg: "17px" },
            }}
          >
            Partner with SP Engineers India to design and manufacture precision-engineered
            <strong> custom SPM machinery</strong> tailored specifically to your industrial requirements.
            Let's build an <strong>industrial automation solution</strong> that improves efficiency and drives productivity.
          </Typography>
        </Reveal>

        <Reveal delay={0.24}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: { xs: 2, md: 3 },
              flexWrap: "wrap",
            }}
          >
            <Button
              component={NavLink}
              to="/contact"
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                backgroundColor: "#FFC400",
                color: "#071b3f",
                fontWeight: 800,
                fontSize: { xs: "13px", sm: "14px", md: "15px" },
                px: { xs: 4, md: 5 },
                py: { xs: 1.4, md: 1.7 },
                borderRadius: "8px",
                // gentle attention pulse, stops on hover
                animation: "ctaPulse 2.8s ease-out infinite",
                "@keyframes ctaPulse": {
                  "0%": { boxShadow: "0 0 0 0 rgba(255,196,0,0.5)" },
                  "70%, 100%": { boxShadow: "0 0 0 16px rgba(255,196,0,0)" },
                },
                "@media (prefers-reduced-motion: reduce)": { animation: "none" },
                "& .MuiButton-endIcon": { transition: `transform 0.35s ${EASE}` },
                "&:hover": { backgroundColor: "#e6b000", animation: "none" },
                "&:hover .MuiButton-endIcon": { transform: "translateX(6px)" },
              }}
            >
              Request Consultation
            </Button>

            <Button
              component={NavLink}
              to="/products"
              variant="outlined"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                borderColor: "rgba(255,255,255,0.55)",
                color: "white",
                fontWeight: 700,
                fontSize: { xs: "13px", sm: "14px", md: "15px" },
                px: { xs: 4, md: 5 },
                py: { xs: 1.4, md: 1.7 },
                borderRadius: "8px",
                backdropFilter: "blur(4px)",
                "& .MuiButton-endIcon": { transition: `transform 0.35s ${EASE}` },
                "&:hover": {
                  borderColor: "#fff",
                  backgroundColor: "rgba(255,255,255,0.12)",
                },
                "&:hover .MuiButton-endIcon": { transform: "translateX(6px)" },
              }}
            >
              View Our SPM Products
            </Button>
          </Box>
        </Reveal>
      </Box>
    </Box>
  );
}

export default CTASection;