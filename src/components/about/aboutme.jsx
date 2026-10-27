import { useEffect, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";

/* =====================================================================
   Elegant About section
   - white page, navy text, one yellow accent
   - motion is limited to gentle fade-ins and one number count-up
   ===================================================================== */

const NAVY = "#071b3f";
const NAVY_2 = "#0b2a66";
const YELLOW = "#FFC400";
const GOLD_TEXT = "#7a6000"; // readable gold on white

/* Optional: paste an image link to place a photo inside the navy panel */
const ABOUT_IMAGE = "";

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

function CountUp({ to, start }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reduced()) return setN(to);
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / 1600, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, to]);
  return <>{n}</>;
}

const Icon = ({ children }) => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const highlights = [
  {
    text: "30+ Years of Industrial Expertise",
    icon: (<Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>),
  },
  {
    text: "Custom SPM Design & Development",
    icon: (<Icon><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></Icon>),
  },
  {
    text: "Automation & Integration Specialists",
    icon: (<Icon><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><path d="M10 6.5h4a3 3 0 013 3V14M14 17.5h-4a3 3 0 01-3-3V10" /></Icon>),
  },
  {
    text: "Precision Engineering Standards",
    icon: (<Icon><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></Icon>),
  },
  {
    text: "Reliable & Cost-Effective Solutions",
    icon: (<Icon><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></Icon>),
  },
];

const bodySx = {
  color: "#3a4256",
  lineHeight: 1.9,
  fontSize: { xs: "15px", sm: "16px", md: "17px" },
  maxWidth: "62ch",
  "& strong": { color: NAVY, fontWeight: 700 },
};

function AboutMe() {
  const [textRef, textSeen] = useInView(0.15);
  const [panelRef, panelSeen] = useInView(0.3);
  const [listRef, listSeen] = useInView(0.15);

  const fade = (seen, delay = 0) => ({
    opacity: seen ? 1 : 0,
    transform: seen ? "none" : "translateY(18px)",
    transition: `opacity 0.9s ease ${delay}s, transform 0.9s cubic-bezier(.22,.61,.36,1) ${delay}s`,
  });

  return (
    <>
      {/* ================= STORY ================= */}
      <Box
        sx={{
          px: { xs: "16px", sm: "5%" },
          py: { xs: "56px", sm: "72px", md: "96px", lg: "120px" },
          width: "100%",
          boxSizing: "border-box",
          backgroundColor: "#ffffff",
        }}
      >
        <Box
          sx={{
            maxWidth: "1440px",
            width: "100%",
            mx: "auto",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.25fr 0.75fr" },
            gap: { xs: 6, md: 9, lg: 12 },
            alignItems: "center",
          }}
        >
          {/* text */}
          <Box ref={textRef}>
            <Typography
              variant="overline"
              sx={{
                display: "block",
                color: GOLD_TEXT,
                fontWeight: 700,
                letterSpacing: 2.5,
                fontSize: { xs: "11px", sm: "12px", md: "13px" },
                ...fade(textSeen, 0),
              }}
            >
              ABOUT US
            </Typography>

            <Typography
              component="h2"
              sx={{
                mt: 2,
                color: NAVY,
                fontWeight: 700,
                lineHeight: 1.18,
                letterSpacing: "-0.01em",
                fontSize: { xs: "30px", sm: "38px", md: "46px", lg: "54px" },
                maxWidth: "16em",
                ...fade(textSeen, 0.1),
              }}
            >
              Engineering Excellence Backed by Experience
            </Typography>

            {/* thin yellow rule that draws in once */}
            <Box
              sx={{
                mt: { xs: 3, md: 4 },
                mb: { xs: 4, md: 5 },
                height: "3px",
                backgroundColor: YELLOW,
                width: textSeen ? "72px" : "0px",
                transition: "width 1s ease 0.5s",
              }}
            />

            <Typography sx={{ ...bodySx, mb: 3, ...fade(textSeen, 0.25) }}>
              With over <strong>30 years of hands-on experience</strong> in
              industrial machinery, SP Engineers India is built on a strong
              foundation of technical expertise, innovation, and commitment to
              excellence. We specialize in the design and manufacturing of
              high-quality <strong>custom Special Purpose Machines (SPMs)</strong>{" "}
              tailored to meet the specific requirements of Indian industries.
            </Typography>

            <Typography sx={{ ...bodySx, mb: 3, ...fade(textSeen, 0.35) }}>
              Our deep understanding of industrial processes enables us to
              develop reliable, efficient, and cost-effective{" "}
              <strong>industrial automation solutions</strong> that enhance
              productivity and operational performance.
            </Typography>

            <Typography sx={{ ...bodySx, ...fade(textSeen, 0.45) }}>
              We are committed to supporting India's manufacturing growth by
              delivering <strong>precision-engineered machines</strong> that
              combine durability, advanced technology, and practical design.
              Driven by experience and powered by innovation, we aim to be a
              trusted automation partner for industries across India.
            </Typography>
          </Box>

          {/* navy panel with the 30+ figure */}
          <Box
            ref={panelRef}
            sx={{
              position: "relative",
              overflow: "hidden",
              aspectRatio: { xs: "4 / 3", md: "4 / 5" },
              width: "100%",
              maxWidth: { xs: "520px", md: "none" },
              mx: { xs: "auto", md: 0 },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              background: `linear-gradient(160deg, ${NAVY_2} 0%, ${NAVY} 100%)`,
              boxShadow: "0 30px 60px -20px rgba(7,27,63,0.45)",
              ...fade(panelSeen, 0.1),
            }}
          >
            {ABOUT_IMAGE && (
              <Box
                component="img"
                src={ABOUT_IMAGE}
                alt=""
                loading="lazy"
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 0.22,
                }}
              />
            )}

            {/* fine inner frame */}
            <Box
              sx={{
                position: "absolute",
                inset: { xs: 12, md: 18 },
                border: "1px solid rgba(255,196,0,0.45)",
                pointerEvents: "none",
              }}
            />

            {/* quiet concentric lines, static */}
            {[46, 70, 94].map((s) => (
              <Box
                key={s}
                sx={{
                  position: "absolute",
                  width: `${s}%`,
                  aspectRatio: "1",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              />
            ))}

            <Box sx={{ position: "relative", px: 3 }}>
              <Typography
                component="div"
                sx={{
                  fontWeight: 700,
                  lineHeight: 1,
                  color: YELLOW,
                  fontSize: { xs: "84px", sm: "100px", md: "112px", lg: "136px" },
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <CountUp to={30} start={panelSeen} />+
              </Typography>
              <Box sx={{ width: "40px", height: "1px", backgroundColor: "rgba(255,255,255,0.5)", mx: "auto", my: 2.5 }} />
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.92)",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  fontSize: { xs: "14px", md: "16px" },
                }}
              >
                Years of Industrial Expertise
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ================= HIGHLIGHTS ================= */}
      <Box
        sx={{
          px: { xs: "16px", sm: "5%" },
          pb: { xs: "56px", sm: "72px", md: "96px", lg: "120px" },
          width: "100%",
          boxSizing: "border-box",
          backgroundColor: "#ffffff",
        }}
      >
        <Box sx={{ maxWidth: "1440px", width: "100%", mx: "auto" }}>
          <Box
            ref={listRef}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(5, 1fr)",
              },
              borderTop: "1px solid #dfe5f0",
              borderLeft: "1px solid #dfe5f0",
            }}
          >
            {highlights.map((item, i) => (
              <Box
                key={item.text}
                sx={{
                  position: "relative",
                  p: { xs: 3, md: 4 },
                  minHeight: { md: "190px" },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 3,
                  borderRight: "1px solid #dfe5f0",
                  borderBottom: "1px solid #dfe5f0",
                  backgroundColor: "#fff",
                  color: NAVY,
                  ...fade(listSeen, i * 0.1),
                  transition: `opacity 0.9s ease ${i * 0.1}s, transform 0.9s cubic-bezier(.22,.61,.36,1) ${i * 0.1}s, background-color 0.35s ease`,
                  /* yellow line grows along the top on hover */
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
                  "@media (hover: hover)": {
                    "&:hover": { backgroundColor: "#f7f9fd" },
                    "&:hover::before": { transform: "scaleX(1)" },
                  },
                }}
              >
                <Box sx={{ color: NAVY_2 }}>{item.icon}</Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "17px", md: "18px" },
                    lineHeight: 1.4,
                  }}
                >
                  {item.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default AboutMe;