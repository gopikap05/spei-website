import { useEffect, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";

/* =====================================================================
   Infrastructure + Process
   same visual language as the About section:
   white / pale blue, navy text, one yellow accent
   ===================================================================== */

const NAVY = "#071b3f";
const NAVY_2 = "#0b2a66";
const YELLOW = "#FFC400";
const GOLD_TEXT = "#7a6000";

const steps = [
  {
    number: "01",
    title: "Design Engineering",
    description:
      "Our experienced design team develops innovative and efficient custom SPM concepts tailored to specific production requirements.",
  },
  {
    number: "02",
    title: "Manufacturing",
    description:
      "Equipped with modern manufacturing facilities, we produce high-quality special purpose machines built for durability, precision, and performance.",
  },
  {
    number: "03",
    title: "Quality Testing",
    description:
      "Every SPM machine undergoes rigorous testing at multiple stages to ensure compliance with industrial standards and reliable operation.",
  },
  {
    number: "04",
    title: "Installation & Commissioning",
    description:
      "Our skilled professionals ensure smooth installation and timely commissioning of industrial automation equipment at the client's site.",
  },
  {
    number: "05",
    title: "After-Sales Support",
    description:
      "We provide dependable after-sales service and technical support for all our custom machinery to ensure uninterrupted performance.",
  },
  {
    number: "06",
    title: "Machine Refurbishment Services",
    description:
      "At SP Engineers India, we refurbish and upgrade industrial machines to extend life, improve performance, and restore optimal efficiency.",
  },
];

const team = ["Designers", "Fitters", "Welders", "Electrical engineers"];

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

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

const overlineSx = {
  display: "block",
  color: GOLD_TEXT,
  fontWeight: 700,
  letterSpacing: 2.5,
  fontSize: { xs: "11px", sm: "12px", md: "13px" },
};

const h2Sx = {
  mt: 2,
  color: NAVY,
  fontWeight: 700,
  lineHeight: 1.18,
  letterSpacing: "-0.01em",
  fontSize: { xs: "30px", sm: "38px", md: "46px", lg: "54px" },
};

function Rule({ seen }) {
  return (
    <Box
      sx={{
        mt: { xs: 3, md: 4 },
        height: "3px",
        backgroundColor: YELLOW,
        width: seen ? "72px" : "0px",
        transition: "width 1s ease 0.5s",
      }}
    />
  );
}

/* ===================================================================== */

function Steps() {
  const [infraRef, infraSeen] = useInView(0.15);
  const [headRef, headSeen] = useInView(0.3);

  const segRefs = useRef([]);
  const dotRefs = useRef([]);

  /* timeline fills with yellow as you scroll down it (no re-renders) */
  useEffect(() => {
    const still = reduced();
    let raf = 0;

    const update = () => {
      raf = 0;
      const mark = window.innerHeight * 0.6;
      dotRefs.current.forEach((dot, i) => {
        if (!dot) return;
        const on = still || dot.getBoundingClientRect().top + 28 <= mark;
        dot.dataset.on = on ? "1" : "0";
        const seg = segRefs.current[i];
        if (seg) {
          const r = seg.parentElement.getBoundingClientRect();
          const f = still ? 1 : clamp((mark - (r.top)) / r.height, 0, 1);
          seg.style.transform = `scaleY(${f})`;
        }
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* ================= INFRASTRUCTURE ================= */}
      <Box
        sx={{
          px: { xs: "16px", sm: "5%" },
          py: { xs: "56px", sm: "72px", md: "96px", lg: "120px" },
          backgroundColor: "#f5f7fb",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto" }} ref={infraRef}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.2fr 0.8fr" },
              gap: { xs: 6, md: 9, lg: 12 },
              alignItems: "center",
            }}
          >
            <Box>
              <Typography variant="overline" sx={{ ...overlineSx, ...fade(infraSeen, 0) }}>
                OUR SETUP
              </Typography>
              <Typography component="h2" sx={{ ...h2Sx, ...fade(infraSeen, 0.1) }}>
                Infrastructure
              </Typography>
              <Rule seen={infraSeen} />

              <Typography
                sx={{
                  mt: { xs: 4, md: 5 },
                  lineHeight: 1.9,
                  color: "#3a4256",
                  maxWidth: "62ch",
                  fontSize: { xs: "15px", sm: "16px", md: "17px" },
                  "& strong": { color: NAVY, fontWeight: 700 },
                  ...fade(infraSeen, 0.25),
                }}
              >
                Our <strong>SPM machine building section</strong> is located in the Hosur Industrial
                Area, known as the Tamil Nadu industrial manufacturing hub of India.
                Our setup includes a 3000 sq.ft building dedicated to{" "}
                <strong>custom machine assembly</strong> and inspection. We have a strong team of
                engineers along with experienced in-house machine builders including designers,
                fitters, welders, and electrical engineers.
              </Typography>
            </Box>

            {/* two facts, taken straight from the paragraph */}
            <Box
              sx={{
                position: "relative",
                background: `linear-gradient(160deg, ${NAVY_2} 0%, ${NAVY} 100%)`,
                color: "#fff",
                boxShadow: "0 30px 60px -20px rgba(7,27,63,0.45)",
                ...fade(infraSeen, 0.2),
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: { xs: 10, md: 14 },
                  border: "1px solid rgba(255,196,0,0.4)",
                  pointerEvents: "none",
                }}
              />
              {[
                { big: "3000", unit: "sq.ft", label: "Building for custom machine assembly and inspection" },
                { big: "Hosur", unit: "", label: "Industrial Area, Tamil Nadu" },
              ].map((f, i) => (
                <Box
                  key={f.big}
                  sx={{
                    position: "relative",
                    px: { xs: 4, md: 5 },
                    py: { xs: 4, md: 5 },
                    borderTop: i ? "1px solid rgba(255,255,255,0.15)" : "none",
                  }}
                >
                  <Typography
                    component="div"
                    sx={{
                      fontWeight: 700,
                      lineHeight: 1,
                      color: YELLOW,
                      fontSize: { xs: "44px", md: "56px" },
                    }}
                  >
                    {f.big}
                    {f.unit && (
                      <Box component="span" sx={{ fontSize: "0.4em", ml: 1, color: "rgba(255,255,255,0.85)" }}>
                        {f.unit}
                      </Box>
                    )}
                  </Typography>
                  <Typography sx={{ mt: 1.5, fontSize: { xs: "14px", md: "15px" }, color: "rgba(255,255,255,0.85)", lineHeight: 1.6 }}>
                    {f.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* in-house team */}
          <Box
            sx={{
              mt: { xs: 6, md: 8 },
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
              borderTop: "1px solid #dbe2ef",
              borderLeft: "1px solid #dbe2ef",
              backgroundColor: "#fff",
            }}
          >
            {team.map((t, i) => (
              <Box
                key={t}
                sx={{
                  position: "relative",
                  py: { xs: 3, md: 4 },
                  px: { xs: 2.5, md: 4 },
                  borderRight: "1px solid #dbe2ef",
                  borderBottom: "1px solid #dbe2ef",
                  ...fade(infraSeen, 0.35 + i * 0.08),
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: -1,
                    left: 0,
                    right: 0,
                    height: "3px",
                    backgroundColor: YELLOW,
                    transform: "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 0.45s ease",
                  },
                  "@media (hover: hover)": { "&:hover::before": { transform: "scaleX(1)" } },
                }}
              >
                <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: { xs: "16px", md: "19px" } }}>
                  {t}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ================= PROCESS ================= */}
      <Box
        sx={{
          px: { xs: "16px", sm: "5%" },
          py: { xs: "56px", sm: "72px", md: "96px", lg: "120px" },
          backgroundColor: "#ffffff",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            maxWidth: "1440px",
            width: "100%",
            mx: "auto",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "0.7fr 1.3fr" },
            gap: { xs: 5, md: 9, lg: 12 },
            alignItems: "start",
          }}
        >
          {/* heading stays in view on desktop while the steps scroll */}
          <Box ref={headRef} sx={{ position: { md: "sticky" }, top: { md: "120px" } }}>
            <Typography variant="overline" sx={{ ...overlineSx, ...fade(headSeen, 0) }}>
              HOW WE DELIVER
            </Typography>
            <Typography component="h2" sx={{ ...h2Sx, ...fade(headSeen, 0.1) }}>
              Our Process
            </Typography>
            <Rule seen={headSeen} />
          </Box>

          {/* timeline */}
          <Box>
            {steps.map((step, i) => {
              const last = i === steps.length - 1;
              return (
                <Box
                  key={step.number}
                  sx={{
                    position: "relative",
                    display: "grid",
                    gridTemplateColumns: { xs: "44px 1fr", sm: "56px 1fr" },
                    columnGap: { xs: 2.5, md: 4 },
                    pb: last ? 0 : { xs: 5, md: 7 },
                  }}
                >
                  {/* connector to the next step */}
                  {!last && (
                    <Box
                      sx={{
                        position: "absolute",
                        left: { xs: "21px", sm: "27px" },
                        top: { xs: "44px", sm: "56px" },
                        bottom: 0,
                        width: "2px",
                        backgroundColor: "#dfe5f0",
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        ref={(el) => (segRefs.current[i] = el)}
                        sx={{
                          width: "100%",
                          height: "100%",
                          backgroundColor: YELLOW,
                          transformOrigin: "top",
                          transform: "scaleY(0)",
                        }}
                      />
                    </Box>
                  )}

                  <Box
                    ref={(el) => (dotRefs.current[i] = el)}
                    data-on="0"
                    sx={{
                      position: "relative",
                      zIndex: 1,
                      width: { xs: 44, sm: 56 },
                      height: { xs: 44, sm: 56 },
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: { xs: "14px", sm: "17px" },
                      color: NAVY,
                      backgroundColor: "#fff",
                      border: "2px solid #dfe5f0",
                      transition: "all 0.45s ease",
                      '&[data-on="1"]': {
                        backgroundColor: NAVY,
                        borderColor: NAVY,
                        color: YELLOW,
                      },
                    }}
                  >
                    {step.number}
                  </Box>

                  <Box sx={{ pt: { xs: 0.5, sm: 1 } }}>
                    <Typography
                      component="h3"
                      sx={{
                        mb: 1.5,
                        color: NAVY,
                        fontWeight: 700,
                        lineHeight: 1.25,
                        fontSize: { xs: "20px", sm: "23px", md: "26px" },
                      }}
                    >
                      {step.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#3a4256",
                        lineHeight: 1.85,
                        maxWidth: "60ch",
                        fontSize: { xs: "15px", sm: "16px", md: "17px" },
                      }}
                    >
                      {step.description}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Steps;