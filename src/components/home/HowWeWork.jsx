import { Box, Typography } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "../common/Reveal";

const MotionBox = motion.create(Box);
const EASE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE = [0.22, 1, 0.36, 1];

const steps = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "We begin by deeply understanding your industrial process, production goals, and technical constraints through detailed consultations to design the perfect custom SPM solution.",
    Icon: SearchRoundedIcon,
  },
  {
    number: "02",
    title: "Design & Engineer",
    description:
      "Our engineers design a custom SPM solution tailored precisely to your specifications — optimized for efficiency, safety, and reliability for your industrial automation needs.",
    Icon: EngineeringRoundedIcon,
  },
  {
    number: "03",
    title: "Build & Deliver",
    description:
      "We manufacture, test, and deliver the special purpose machine to your facility — with full installation support and after-service assistance.",
    Icon: LocalShippingRoundedIcon,
  },
];

// column gap used by both the timeline row and the card row (sm and up)
const GAP = { sm: "16px", md: "24px", lg: "32px" };
const LINE_W = {
  sm: "calc(100% + 16px)",
  md: "calc(100% + 24px)",
  lg: "calc(100% + 32px)",
};

/* One node of the timeline: numbered circle + line to the next node */
function TimelineNode({ step, index, isLast, reduce }) {
  const delay = index * 0.7;
  return (
    <Box sx={{ position: "relative", display: "flex", justifyContent: "center", height: 64 }}>
      {/* connector to the next circle */}
      {!isLast && (
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: LINE_W,
            height: 3,
            mt: "-1.5px",
            borderRadius: 2,
            backgroundColor: "rgba(255,196,0,0.25)",
            overflow: "hidden",
          }}
        >
          <MotionBox
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.7, delay: delay + 0.35, ease: "easeInOut" }}
            sx={{
              width: "100%",
              height: "100%",
              transformOrigin: "left",
              background: "linear-gradient(90deg, #FFC400, #ffd54d)",
            }}
          />
        </Box>
      )}

      {/* numbered circle */}
      <MotionBox
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
        sx={{
          position: "relative",
          zIndex: 1,
          width: 64,
          height: 64,
          borderRadius: "50%",
          backgroundColor: "#071b3f",
          color: "#FFC400",
          border: "3px solid #FFC400",
          boxShadow: "0 0 0 6px #fff, 0 10px 24px rgba(7,27,63,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: "20px",
          letterSpacing: "0.02em",
        }}
      >
        {step.number}
      </MotionBox>
    </Box>
  );
}

function HowWeWork() {
  const reduce = useReducedMotion();

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        px: { xs: "16px", sm: "5%" },
        py: { xs: "56px", sm: "72px", md: "96px", lg: "112px" },
        backgroundColor: "#ffffff",
        width: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto" }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 5, sm: 6, md: 8 } }}>
          <Reveal>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5 }}>
              <Box sx={{ width: 28, height: 3, borderRadius: 2, backgroundColor: "#FFC400" }} />
              <Typography
                variant="overline"
                sx={{
                  color: "#7a6000",
                  fontWeight: 800,
                  letterSpacing: 2,
                  lineHeight: 1,
                  fontSize: { xs: "11px", sm: "12px", md: "13px" },
                }}
              >
                OUR PROCESS
              </Typography>
              <Box sx={{ width: 28, height: 3, borderRadius: 2, backgroundColor: "#FFC400" }} />
            </Box>
          </Reveal>

          <Reveal delay={0.08}>
            <Typography
              component="h2"
              sx={{
                fontWeight: 800,
                mt: 2,
                color: "#071b3f",
                letterSpacing: "-0.015em",
                lineHeight: 1.2,
                fontSize: { xs: "26px", sm: "32px", md: "40px", lg: "46px" },
              }}
            >
              How We Build Your SPM Solutions
            </Typography>
          </Reveal>

          <Reveal delay={0.16}>
            <Typography
              sx={{
                mt: 2.5,
                color: "#3d4660",
                maxWidth: "580px",
                mx: "auto",
                lineHeight: 1.8,
                fontSize: { xs: "14px", sm: "15px", md: "16px" },
              }}
            >
              A simple, transparent process from first conversation to final
              delivery of your custom <strong>special purpose machine</strong> —
              built around your needs.
            </Typography>
          </Reveal>
        </Box>

        {/* Timeline (tablet and up) */}
        <Box
          sx={{
            display: { xs: "none", sm: "grid" },
            gridTemplateColumns: "repeat(3, 1fr)",
            columnGap: GAP,
            mb: 3,
          }}
        >
          {steps.map((step, i) => (
            <TimelineNode
              key={step.number}
              step={step}
              index={i}
              isLast={i === steps.length - 1}
              reduce={reduce}
            />
          ))}
        </Box>

        {/* Cards */}
        <RevealGroup stagger={0.2} amount={0.1}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
              gap: { xs: 3, ...GAP },
              alignItems: "stretch",
            }}
          >
            {steps.map(({ number, title, description, Icon }) => (
              <RevealItem key={number} style={{ height: "100%" }}>
                <Box
                  sx={{
                    position: "relative",
                    height: "100%",
                    boxSizing: "border-box",
                    backgroundColor: "#fff",
                    border: "1px solid rgba(7,27,63,0.1)",
                    borderRadius: "16px",
                    p: { xs: 3, sm: 2.5, md: 3.5, lg: 4 },
                    boxShadow: "0 4px 20px rgba(7,27,63,0.05)",
                    overflow: "hidden",
                    transition: `transform 0.45s ${EASE_CSS}, box-shadow 0.45s ${EASE_CSS}, border-color 0.3s`,

                    // yellow bar down the left edge, grows on hover
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "4px",
                      height: "100%",
                      backgroundColor: "#FFC400",
                      transition: `width 0.4s ${EASE_CSS}`,
                    },

                    "@media (hover: hover)": {
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: "0 22px 44px rgba(7,27,63,0.14)",
                        borderColor: "rgba(255,196,0,0.7)",
                      },
                      "&:hover::before": { width: "8px" },
                      "&:hover .step-icon": {
                        backgroundColor: "#FFC400",
                        transform: "rotate(-8deg) scale(1.08)",
                        boxShadow: "0 10px 24px rgba(255,196,0,0.4)",
                      },
                    },
                  }}
                >
                  <Box
                    className="step-icon"
                    sx={{
                      width: { xs: 52, md: 58 },
                      height: { xs: 52, md: 58 },
                      borderRadius: "14px",
                      color: "#071b3f",
                      backgroundColor: "rgba(255,196,0,0.14)",
                      border: "1px solid rgba(255,196,0,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: { xs: 2, md: 2.5 },
                      transition: `all 0.45s ${EASE_CSS}`,
                    }}
                  >
                    <Icon sx={{ fontSize: { xs: 26, md: 30 } }} />
                  </Box>

                  {/* On phones there's no timeline, so the step number shows here */}
                  <Typography
                    sx={{
                      display: { xs: "block", sm: "none" },
                      fontSize: "11px",
                      fontWeight: 800,
                      color: "#7a6000",
                      letterSpacing: 1.5,
                      mb: 0.8,
                      textTransform: "uppercase",
                    }}
                  >
                    Step {number}
                  </Typography>

                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: 800,
                      color: "#071b3f",
                      mb: 1.4,
                      letterSpacing: "-0.01em",
                      fontSize: { xs: "18px", sm: "17px", md: "20px", lg: "22px" },
                      lineHeight: 1.3,
                    }}
                  >
                    {title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#3d4660",
                      lineHeight: 1.8,
                      fontSize: { xs: "14px", sm: "13.5px", md: "14.5px", lg: "15.5px" },
                    }}
                  >
                    {description}
                  </Typography>
                </Box>
              </RevealItem>
            ))}
          </Box>
        </RevealGroup>
      </Box>
    </Box>
  );
}

export default HowWeWork;