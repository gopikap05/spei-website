import { useEffect, useRef, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import WorkHistoryOutlinedIcon from "@mui/icons-material/WorkHistoryOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

/* data and exports are unchanged: other pages import `openings` and `departmentColors` */

export const openings = [
  {
    id: 1,
    title: "Arc Welder",
    department: "Manufacturing",
    location: "On-site",
    type: "Full-time",
    experience: "3+ years",
    description:
      "We are looking for a skilled arc welder with hands-on experience in industrial fabrication for SPM manufacturing.",
    responsibilities: [
      "Perform arc welding on structural and fabricated components",
      "Read and interpret technical drawings",
      "Inspect welds for quality",
      "Follow safety procedures",
    ],
    requirements: [
      "Experience in arc welding (SMAW/MIG/TIG)",
      "Ability to read drawings",
      "Knowledge of safety standards",
    ],
  },
  {
    id: 2,
    title: "Diploma Mechanical Engineer",
    department: "Engineering",
    location: "On-site",
    type: "Full-time",
    experience: "0-2 years",
    description:
      "Opportunity for fresh diploma holders to gain hands-on experience in SPM manufacturing and machine operations.",
    responsibilities: [
      "Assist engineers in SPM design",
      "Support machine maintenance",
      "Prepare technical reports",
      "Follow SOPs",
    ],
    requirements: [
      "Diploma in Mechanical Engineering",
      "Basic mechanical knowledge",
      "Willingness to learn",
    ],
  },
  {
    id: 3,
    title: "Design Engineer – Solid Works",
    department: "Engineering",
    location: "On-site",
    type: "Full-time",
    experience: "1–2 years",
    description:
      "Hiring a Design Engineer with SolidWorks experience to develop mechanical components for special purpose machines.",
    responsibilities: [
      "Create 3D models for SPMs",
      "Develop machine assemblies",
      "Work with production team",
    ],
    requirements: [
      "1–2 years SolidWorks experience",
      "Understanding of drawings",
      "Mechanical qualification",
    ],
  },
];

export const departmentColors = {
  Engineering: "#0b7de0",
  Manufacturing: "#e05c0b",
};

const F = "'Manrope', sans-serif";

const NAVY = "#071b3f";
const YELLOW = "#FFC400";
const GOLD_TEXT = "#7a6000";

/* ---------- helpers ---------- */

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

/* ---------- one job row ---------- */

function JobCard({ job, seen, index }) {
  const navigate = useNavigate();
  const color = departmentColors[job.department] || NAVY;

  const meta = [
    { icon: LocationOnOutlinedIcon, text: job.location },
    { icon: AccessTimeOutlinedIcon, text: job.type },
    { icon: WorkHistoryOutlinedIcon, text: job.experience },
  ];

  return (
    <Box
      component="article"
      sx={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr auto" },
        alignItems: "center",
        gap: { xs: 2.5, md: 5 },
        p: { xs: 2.5, sm: 3, md: 4 },
        backgroundColor: "#fff",
        borderBottom: "1px solid #dfe5f0",
        ...fade(seen, 0.25 + index * 0.1),
        transition: `opacity 0.9s ease ${0.25 + index * 0.1}s, transform 0.9s cubic-bezier(.22,.61,.36,1) ${0.25 + index * 0.1}s, background-color 0.3s ease`,
        /* yellow bar grows down the left edge on hover */
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "4px",
          backgroundColor: YELLOW,
          transform: "scaleY(0)",
          transformOrigin: "top",
          transition: "transform 0.45s ease",
        },
        "@media (hover: hover)": {
          "&:hover": { backgroundColor: "#f7f9fd" },
          "&:hover::before": { transform: "scaleY(1)" },
          "&:hover .apply-arrow": { transform: "translateX(3px)" },
        },
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.25 }}>
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: color, flexShrink: 0 }} />
          <Typography
            sx={{
              fontFamily: F,
              fontWeight: 700,
              fontSize: { xs: "12px", md: "13px" },
              color: NAVY,
              letterSpacing: "0.04em",
            }}
          >
            {job.department}
          </Typography>
        </Box>

        <Typography
          component="h3"
          sx={{
            fontFamily: F,
            fontWeight: 800,
            lineHeight: 1.25,
            fontSize: { xs: "20px", sm: "22px", md: "26px" },
            color: NAVY,
          }}
        >
          {job.title}
        </Typography>

        <Typography
          sx={{
            mt: 1.25,
            maxWidth: "70ch",
            color: "#3a4256",
            lineHeight: 1.75,
            fontSize: { xs: "14px", md: "15px" },
          }}
        >
          {job.description}
        </Typography>

        <Box sx={{ mt: 2, display: "flex", gap: { xs: 2, md: 3 }, flexWrap: "wrap" }}>
          {meta.map(({ icon: Icon, text }) => (
            <Box key={text} sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <Icon sx={{ fontSize: 17, color: GOLD_TEXT }} />
              <Typography sx={{ color: "#3a4256", fontSize: { xs: "13px", md: "14px" }, fontWeight: 600 }}>
                {text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Button
        variant="contained"
        disableElevation
        endIcon={<ArrowForwardIcon className="apply-arrow" sx={{ fontSize: "14px !important", transition: "transform 0.3s ease" }} />}
        onClick={() => navigate(`/careers/${job.id}`)}
        aria-label={`Apply now for ${job.title}`}
        sx={{
          justifySelf: { xs: "stretch", md: "end" },
          backgroundColor: YELLOW,
          color: NAVY,
          fontFamily: F,
          fontWeight: 700,
          fontSize: "14px",
          textTransform: "none",
          borderRadius: "4px",
          px: 3.5,
          py: 1.3,
          transition: "background-color 0.3s ease, color 0.3s ease",
          "&:hover": { backgroundColor: NAVY, color: YELLOW },
        }}
      >
        Apply Now
      </Button>
    </Box>
  );
}

/* ---------- section ---------- */

function Openings() {
  const [ref, seen] = useInView(0.1);

  return (
    <Box
      sx={{
        px: { xs: "16px", sm: "5%" },
        py: { xs: "56px", sm: "72px", md: "96px", lg: "112px" },
        backgroundColor: "#f5f7fb",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <Box ref={ref} sx={{ maxWidth: "1440px", mx: "auto" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "flex-end" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 3,
          }}
        >
          <Box>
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
              OPPORTUNITIES
            </Typography>
            <Typography
              component="h2"
              sx={{
                mt: 2,
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: "-0.01em",
                maxWidth: "18em",
                color: NAVY,
                fontSize: { xs: "28px", sm: "34px", md: "42px", lg: "48px" },
                ...fade(seen, 0.1),
              }}
            >
              Open Positions at SP Engineers India
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 1,
              border: `1px solid ${NAVY}`,
              color: NAVY,
              fontWeight: 700,
              fontSize: "14px",
              whiteSpace: "nowrap",
              ...fade(seen, 0.2),
            }}
          >
            <WorkOutlineIcon sx={{ fontSize: 18 }} />
            {`${openings.length} roles open`}
          </Box>
        </Box>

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

        <Box sx={{ borderTop: "1px solid #dfe5f0", boxShadow: "0 24px 48px -28px rgba(7,27,63,0.25)" }}>
          {openings.map((job, i) => (
            <JobCard key={job.id} job={job} seen={seen} index={i} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Openings;