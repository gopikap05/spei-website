import { Box, Typography, Grid, Button } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { NavLink } from "react-router-dom";
import { Reveal } from "../common/Reveal";

/* Optional: put a real photo of your workshop here and it replaces the
   animated gears, e.g. "/images/workshop.jpg" (file in /public/images). */
const ABOUT_IMAGE = "";

/* ---------- gear drawing helper (pure SVG, no image needed) ---------- */
function gearPath(cx, cy, teeth, rOuter, rRoot, rHole, phase = 0) {
  const step = (Math.PI * 2) / teeth;
  const pt = (r, a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  let d = "";
  for (let k = 0; k < teeth; k++) {
    const c = k * step + phase;
    const pts = [
      pt(rRoot, c - step * 0.32),
      pt(rOuter, c - step * 0.17),
      pt(rOuter, c + step * 0.17),
      pt(rRoot, c + step * 0.32),
    ];
    d += (k === 0 ? "M " : "L ") + pts[0] + " L " + pts[1] + " L " + pts[2] + " L " + pts[3] + " ";
  }
  d += "Z ";
  // centre hole (drawn with evenodd fill)
  d += `M ${cx - rHole} ${cy} a ${rHole} ${rHole} 0 1 0 ${rHole * 2} 0 a ${rHole} ${rHole} 0 1 0 ${-rHole * 2} 0 Z`;
  return d;
}

// Gear A (16 teeth) meshes with gear B (10 teeth): B turns 1.6x faster, opposite way.
const GEAR_A = gearPath(0, 0, 16, 118, 98, 30, 0);
const GEAR_B = gearPath(0, 0, 10, 76, 58, 20, Math.PI / 10); // half-tooth offset so teeth interlock

function BlueprintPanel() {
  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        aspectRatio: { xs: "1 / 0.85", md: "1 / 1" },
        background:
          "radial-gradient(120% 90% at 20% 0%, #123a86 0%, #0b2a66 45%, #071b3f 100%)",
        boxShadow: "0 30px 60px rgba(7,27,63,0.28)",
      }}
    >
      {/* blueprint grid */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {ABOUT_IMAGE ? (
        <Box
          component="img"
          src={ABOUT_IMAGE}
          alt="SP Engineers India workshop"
          loading="lazy"
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <Box
          component="svg"
          viewBox="0 0 400 400"
          role="img"
          aria-label="Interlocking gears"
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          {/* centre lines */}
          <g stroke="rgba(255,255,255,0.25)" strokeWidth="1" strokeDasharray="6 6">
            <line x1="20" y1="215" x2="380" y2="215" />
            <line x1="135" y1="30" x2="135" y2="380" />
          </g>

          {/* big gear */}
          <Box
            component="g"
            sx={{
              transform: "translate(135px, 215px)",
            }}
          >
            <Box
              component="g"
              sx={{
                transformBox: "fill-box",
                transformOrigin: "center",
                animation: "spinCW 40s linear infinite",
                "@keyframes spinCW": { to: { transform: "rotate(360deg)" } },
                "@media (prefers-reduced-motion: reduce)": { animation: "none" },
              }}
            >
              <path d={GEAR_A} fill="rgba(255,196,0,0.14)" stroke="#FFC400" strokeWidth="2.5" fillRule="evenodd" strokeLinejoin="round" />
              <circle r="48" fill="none" stroke="rgba(255,196,0,0.45)" strokeWidth="1.5" strokeDasharray="4 5" />
            </Box>
          </Box>

          {/* small gear (centre distance = pitch radii: ~108 + ~67) */}
          <Box component="g" sx={{ transform: "translate(310px, 215px)" }}>
            <Box
              component="g"
              sx={{
                transformBox: "fill-box",
                transformOrigin: "center",
                animation: "spinCCW 25s linear infinite",
                "@keyframes spinCCW": { to: { transform: "rotate(-360deg)" } },
                "@media (prefers-reduced-motion: reduce)": { animation: "none" },
              }}
            >
              <path d={GEAR_B} fill="rgba(255,255,255,0.1)" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2.5" fillRule="evenodd" strokeLinejoin="round" />
            </Box>
          </Box>

          {/* dimension line */}
          <g stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" fill="none">
            <line x1="32" y1="352" x2="368" y2="352" />
            <line x1="32" y1="344" x2="32" y2="360" />
            <line x1="368" y1="344" x2="368" y2="360" />
            <path d="M32 352 l9 -4 v8 z M368 352 l-9 -4 v8 z" fill="rgba(255,255,255,0.55)" />
          </g>
        </Box>
      )}

      {/* soft yellow corner glow */}
      <Box
        sx={{
          position: "absolute",
          right: -60,
          top: -60,
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,196,0,0.28), rgba(255,196,0,0))",
          pointerEvents: "none",
        }}
      />

      {/* floating chip (uses words already on your site) */}
      <Box
        sx={{
          position: "absolute",
          left: { xs: 14, md: 22 },
          top: { xs: 14, md: 22 },
          px: 1.8,
          py: 0.9,
          borderRadius: "999px",
          backgroundColor: "#FFC400",
          color: "#071b3f",
          fontWeight: 800,
          fontSize: { xs: "11px", md: "12px" },
          boxShadow: "0 10px 24px rgba(0,0,0,0.25)",
          animation: "floatChip 4s ease-in-out infinite",
          "@keyframes floatChip": {
            "0%, 100%": { transform: "translateY(0)" },
            "50%": { transform: "translateY(-6px)" },
          },
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      >
        Custom-built SPMs
      </Box>
    </Box>
  );
}

function AboutSection() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        px: { xs: "16px", sm: "5%" },
        py: { xs: "56px", sm: "72px", md: "96px", lg: "112px" },
        backgroundColor: "#f5f7fb",
        width: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto", position: "relative" }}>
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Reveal>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box sx={{ width: 36, height: 3, borderRadius: 2, backgroundColor: "#FFC400" }} />
                <Typography
                  variant="overline"
                  sx={{
                    color: "#7a6000",
                    fontWeight: 900,
                    letterSpacing: 2,
                    lineHeight: 1,
                    fontSize: { xs: "11px", sm: "12px", md: "13px" },
                  }}
                >
                  ABOUT US
                </Typography>
              </Box>
            </Reveal>

            <Reveal delay={0.08}>
              <Typography
                component="h2"
                sx={{
                  fontWeight: 800,
                  mt: 2,
                  mb: 3,
                  color: "#071b3f",
                  lineHeight: 1.2,
                  letterSpacing: "-0.015em",
                  fontSize: { xs: "26px", sm: "32px", md: "38px", lg: "44px" },
                }}
              >
                Engineering Excellence in
                <br />
                Special Purpose Machinery
              </Typography>
            </Reveal>

            <Reveal delay={0.16}>
              <Typography
                sx={{
                  color: "#3d4660",
                  lineHeight: 1.85,
                  mb: 4.5,
                  maxWidth: "62ch",
                  fontSize: { xs: "14px", sm: "15px", md: "16px", lg: "17px" },
                }}
              >
                SP Engineers India is a precision-driven manufacturer specializing in
                custom-built <strong>Special Purpose Machines (SPMs)</strong> tailored to industrial
                production environments. We design, develop, and deliver
                <strong> industrial automation solutions</strong> that enhance efficiency and operational
                reliability.
              </Typography>
            </Reveal>

            <Reveal delay={0.24}>
              <Button
                component={NavLink}
                to="/about"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  backgroundColor: "#071b3f",
                  color: "white",
                  fontWeight: 700,
                  fontSize: { xs: "13px", sm: "14px" },
                  px: { xs: 3, md: 4 },
                  py: { xs: 1.3, md: 1.6 },
                  borderRadius: "8px",
                  "& .MuiButton-endIcon": { transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)" },
                  "&:hover": { backgroundColor: "#0b2a66" },
                  "&:hover .MuiButton-endIcon": { transform: "translateX(6px)" },
                }}
              >
                Learn More About SPM Solutions
              </Button>
            </Reveal>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Reveal direction="right" duration={1}>
              <BlueprintPanel />
            </Reveal>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default AboutSection;