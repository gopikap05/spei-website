import { useRef } from "react";
import { Box, Typography } from "@mui/material";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";
import { Reveal, RevealGroup, RevealItem } from "../common/Reveal";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/* Card with a yellow spotlight that follows the mouse (desktop only). */
function SpotCard({ children }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Box
      ref={ref}
      onMouseMove={onMove}
      sx={{
        position: "relative",
        height: "100%",
        boxSizing: "border-box",
        p: { xs: 3, sm: 4, md: 5 },
        borderRadius: 3,
        backgroundColor: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        overflow: "hidden",
        transition: `transform 0.45s ${EASE}, border-color 0.35s, box-shadow 0.45s ${EASE}, background-color 0.35s`,

        // yellow accent bar: short at rest, extends on hover
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "linear-gradient(90deg, #FFC400, rgba(255,196,0,0.15))",
          transformOrigin: "left",
          transform: "scaleX(0.28)",
          transition: `transform 0.6s ${EASE}`,
        },

        // spotlight that follows the cursor
        "&::after": {
          content: '""',
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), rgba(255,196,0,0.14), transparent 60%)",
          opacity: 0,
          transition: "opacity 0.4s",
          pointerEvents: "none",
        },

        "@media (hover: hover)": {
          "&:hover": {
            transform: "translateY(-6px)",
            backgroundColor: "rgba(255,255,255,0.07)",
            borderColor: "rgba(255,196,0,0.4)",
            boxShadow: "0 26px 50px rgba(0,0,0,0.3)",
          },
          "&:hover::before": { transform: "scaleX(1)" },
          "&:hover::after": { opacity: 1 },
          "&:hover .icon-box": {
            backgroundColor: "#FFC400",
            color: "#071b3f",
            transform: "rotate(-8deg) scale(1.08)",
            boxShadow: "0 10px 26px rgba(255,196,0,0.35)",
          },
        },
      }}
    >
      <Box sx={{ position: "relative", zIndex: 1 }}>{children}</Box>
    </Box>
  );
}

function MissionVision() {
  const cards = [
    {
      icon: <RocketLaunchIcon sx={{ fontSize: { xs: "26px", md: "30px" }, color: "inherit" }} />,
      title: "Our Vision",
      content: "text",
      text: "To become a leading and most trusted world-class Special Purpose Machine manufacturer in India, delivering innovative industrial automation solutions that enhance productivity, efficiency, and technological advancement across manufacturing sectors.",
    },
    {
      icon: <TrackChangesIcon sx={{ fontSize: { xs: "26px", md: "30px" }, color: "inherit" }} />,
      title: "Our Mission",
      content: "list",
      items: [
        "Design and manufacture high-quality, custom Special Purpose Machines tailored to specific industrial requirements",
        "Deliver innovative automation solutions that improve productivity, accuracy, and cost-efficiency for Indian manufacturers",
        "Maintain uncompromising standards in quality, safety, and reliability across all SPM machinery",
      ],
    },
  ];

  return (
    <Box
      component="section"
      sx={{
        px: { xs: "16px", sm: "5%" },
        py: { xs: "56px", sm: "72px", md: "96px", lg: "112px" },
        width: "100%",
        background: "linear-gradient(135deg, #071b3f 0%, #0b2a66 100%)",
        color: "white",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid bg */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,196,0,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,196,0,0.035) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          pointerEvents: "none",
        }}
      />

      {/* Slow drifting yellow glow */}
      <Box
        sx={{
          position: "absolute",
          width: { xs: 300, md: 560 },
          height: { xs: 300, md: 560 },
          borderRadius: "50%",
          right: { xs: "-120px", md: "-120px" },
          top: "-120px",
          background: "radial-gradient(circle, rgba(255,196,0,0.16), rgba(255,196,0,0) 65%)",
          animation: "driftGlow 14s ease-in-out infinite",
          pointerEvents: "none",
          "@keyframes driftGlow": {
            "0%, 100%": { transform: "translate(0, 0)" },
            "50%": { transform: "translate(-40px, 50px)" },
          },
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      />

      <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 5, sm: 6, md: 8 } }}>
          <Reveal>
            <Typography
              variant="overline"
              sx={{
                color: "#FFC400",
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: { xs: "11px", sm: "12px", md: "13px" },
              }}
            >
              OUR FOUNDATION
            </Typography>
          </Reveal>

          <Reveal delay={0.08}>
            <Typography
              component="h2"
              sx={{
                fontWeight: 800,
                mt: 1.5,
                letterSpacing: "-0.015em",
                lineHeight: 1.15,
                fontSize: { xs: "28px", sm: "34px", md: "42px", lg: "48px" },
              }}
            >
              Vision & Mission
            </Typography>
          </Reveal>

          {/* Accent line */}
          <Box
            sx={{
              mx: "auto",
              mt: 2,
              mb: 2.5,
              width: { xs: "48px", md: "64px" },
              height: "3px",
              borderRadius: "2px",
              backgroundColor: "#FFC400",
            }}
          />

          <Reveal delay={0.16}>
            <Typography
              sx={{
                color: "rgba(255,255,255,0.72)",
                fontSize: { xs: "14px", sm: "15px", md: "16px" },
                maxWidth: "460px",
                mx: "auto",
                lineHeight: 1.75,
              }}
            >
              The principles and purpose that drive everything we build at SP
              Engineers India.
            </Typography>
          </Reveal>
        </Box>

        {/* Cards */}
        <RevealGroup stagger={0.18}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: { xs: 3, md: 4 },
              alignItems: "stretch",
            }}
          >
            {cards.map((card) => (
              <RevealItem key={card.title} style={{ height: "100%" }}>
                <SpotCard>
                  {/* Icon */}
                  <Box
                    className="icon-box"
                    sx={{
                      width: { xs: 52, md: 60 },
                      height: { xs: 52, md: 60 },
                      borderRadius: "14px",
                      color: "#FFC400",
                      backgroundColor: "rgba(255,196,0,0.1)",
                      border: "1px solid rgba(255,196,0,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: { xs: 2.5, md: 3 },
                      transition: `all 0.45s ${EASE}`,
                    }}
                  >
                    {card.icon}
                  </Box>

                  {/* Title */}
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: 800,
                      mb: 1.2,
                      color: "#FFC400",
                      letterSpacing: "-0.01em",
                      fontSize: { xs: "20px", sm: "22px", md: "26px" },
                    }}
                  >
                    {card.title}
                  </Typography>

                  <Box
                    sx={{
                      width: "36px",
                      height: "2px",
                      backgroundColor: "rgba(255,196,0,0.5)",
                      borderRadius: "2px",
                      mb: 2.5,
                    }}
                  />

                  {/* Content */}
                  {card.content === "list" ? (
                    <RevealGroup stagger={0.14} amount={0.3}>
                      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
                        {card.items.map((text, i) => (
                          <RevealItem key={i}>
                            <Box
                              component="li"
                              sx={{
                                mb: i < card.items.length - 1 ? 2.2 : 0,
                                fontSize: { xs: "14px", sm: "15px", md: "16px" },
                                lineHeight: 1.8,
                                color: "rgba(255,255,255,0.9)",
                                display: "flex",
                                gap: 1.8,
                                alignItems: "flex-start",
                                transition: `transform 0.35s ${EASE}`,
                                "&:hover": { transform: "translateX(6px)" },
                                "&:hover .bullet": { transform: "rotate(225deg) scale(1.3)" },
                              }}
                            >
                              <Box
                                component="span"
                                className="bullet"
                                sx={{
                                  flexShrink: 0,
                                  mt: "9px",
                                  width: "7px",
                                  height: "7px",
                                  backgroundColor: "#FFC400",
                                  transform: "rotate(45deg)",
                                  display: "inline-block",
                                  transition: `transform 0.45s ${EASE}`,
                                }}
                              />
                              {text}
                            </Box>
                          </RevealItem>
                        ))}
                      </Box>
                    </RevealGroup>
                  ) : (
                    <Typography
                      sx={{
                        lineHeight: 1.9,
                        color: "rgba(255,255,255,0.9)",
                        fontSize: { xs: "14px", sm: "15px", md: "17px" },
                      }}
                    >
                      {card.text}
                    </Typography>
                  )}
                </SpotCard>
              </RevealItem>
            ))}
          </Box>
        </RevealGroup>
      </Box>
    </Box>
  );
}

export default MissionVision;