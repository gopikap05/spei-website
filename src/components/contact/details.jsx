import { useEffect, useRef, useState } from "react";
import { Box, Typography, Link } from "@mui/material";
import { NavLink } from "react-router-dom";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const NAVY = "#071b3f";
const NAVY_2 = "#0b2a66";
const YELLOW = "#FFC400";
const GOLD_TEXT = "#7a6000";

/* ---------- editable settings ---------- */

const PHONE_DIGITS = "9500990032";
const EMAIL = "spengineersindia2001@gmail.com";

// Opens directions in Google Maps (used by the location row)
const MAP_QUERY =
  "Plot No 22, SF No 579/5A1, Rajaji Layout, Hosur, Krishnagiri, Tamil Nadu 635126";
const MAP_LINK =
  "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(MAP_QUERY);

const contactDetails = [
  {
    icon: <PhoneIcon sx={{ fontSize: "22px" }} />,
    label: "Phone Number",
    value: `+91 ${PHONE_DIGITS}`,
    href: `tel:+91${PHONE_DIGITS}`,
  },
  {
    icon: <EmailIcon sx={{ fontSize: "22px" }} />,
    label: "Email Address",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: <LocationOnIcon sx={{ fontSize: "22px" }} />,
    label: "Our Location",
    value: (
      <>
        Plot No: 22, SF No: 579/5A1,
        Rajaji Layout, Rajsriya U-8 Back Side,
        Hosur Taluk, Krishnagiri District - 635126
      </>
    ),
    href: MAP_LINK,
    external: true,
  },
  {
    icon: <LinkedInIcon sx={{ fontSize: "22px" }} />,
    label: "LinkedIn",
    value: "Palanisamy K",
    href: "https://www.linkedin.com/in/palanisamy-k-47970b402/",
    external: true,
  },
];

const policySections = [
  {
    title: "Privacy Policy",
    content: "At SP Engineers India, we are committed to protecting your privacy. We collect,...",
    link: "/privacy-policy",
  },
  {
    title: "Terms & Conditions",
    content: "By using our website, you agree to our terms governing the use of our site,...",
    link: "/terms-and-conditions",
  },
  {
    title: "Cookie Policy",
    content: "We use cookies and Google Analytics to enhance your browsing experience...",
    link: "/cookie-policy",
  },
];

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
  fontSize: { xs: "28px", sm: "34px", md: "42px", lg: "48px" },
};

const sectionSx = {
  px: { xs: "16px", sm: "5%" },
  py: { xs: "56px", sm: "72px", md: "88px", lg: "104px" },
  width: "100%",
  boxSizing: "border-box",
};

function Rule({ seen }) {
  return (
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
  );
}

const Arrow = ({ size = 14 }) => (
  <Box
    component="svg"
    className="arrow"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    sx={{ transition: "transform 0.35s ease", flexShrink: 0 }}
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Box>
);

/* ===================================================================== */

function Details() {
  const [leftRef, leftSeen] = useInView(0.15);
  const [polRef, polSeen] = useInView(0.15);

  const toTop = () => window.scrollTo({ top: 0, behavior: "auto" });

  return (
    <>
      {/* ================= CONTACT DETAILS ================= */}
      <Box sx={{ ...sectionSx, backgroundColor: "#ffffff" }}>
        <Box
          sx={{
            maxWidth: "1440px",
            width: "100%",
            mx: "auto",
          }}
        >
          {/* details */}
          <Box ref={leftRef}>
            <Typography variant="overline" sx={{ ...overlineSx, ...fade(leftSeen, 0) }}>
              REACH US DIRECTLY
            </Typography>
            <Typography component="h2" sx={{ ...h2Sx, ...fade(leftSeen, 0.1) }}>
              Contact Details
            </Typography>
            <Rule seen={leftSeen} />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                columnGap: { md: 8, lg: 12 },
                borderBottom: "1px solid #dfe5f0",
              }}
            >
              {contactDetails.map((item, i) => (
                <Box
                  key={item.label}
                  sx={{
                    position: "relative",
                    display: "grid",
                    gridTemplateColumns: { xs: "44px 1fr", md: "52px 1fr" },
                    columnGap: { xs: 2, md: 3 },
                    alignItems: "center",
                    py: { xs: 2.5, md: 3 },
                    borderTop: "1px solid #dfe5f0",
                    ...fade(leftSeen, 0.25 + i * 0.1),
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      left: 0,
                      top: -1,
                      height: "2px",
                      width: "100%",
                      backgroundColor: YELLOW,
                      transform: "scaleX(0)",
                      transformOrigin: "left",
                      transition: "transform 0.5s ease",
                    },
                    "@media (hover: hover)": {
                      "&:hover::before": { transform: "scaleX(1)" },
                      "&:hover .ic": { backgroundColor: YELLOW, color: NAVY },
                    },
                  }}
                >
                  <Box
                    className="ic"
                    sx={{
                      width: { xs: 44, md: 52 },
                      height: { xs: 44, md: 52 },
                      borderRadius: "50%",
                      backgroundColor: NAVY,
                      color: YELLOW,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.35s ease",
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{ fontWeight: 700, color: GOLD_TEXT, fontSize: { xs: "12px", md: "13px" }, mb: 0.5, letterSpacing: "0.04em" }}
                    >
                      {item.label}
                    </Typography>
                    <Link
                      href={item.href}
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      underline="none"
                      sx={{
                        color: NAVY,
                        fontWeight: 600,
                        lineHeight: 1.6,
                        fontSize: { xs: "15px", md: "17px" },
                        wordBreak: "break-word",
                        "&:hover": { color: NAVY_2, textDecoration: "underline", textDecorationColor: YELLOW, textUnderlineOffset: "4px", textDecorationThickness: "2px" },
                        "&:focus-visible": { outline: `3px solid ${YELLOW}`, outlineOffset: "3px" },
                      }}
                    >
                      {item.value}
                    </Link>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

        </Box>
      </Box>

      {/* ================= POLICIES ================= */}
      <Box sx={{ ...sectionSx, backgroundColor: "#f5f7fb" }}>
        <Box ref={polRef} sx={{ maxWidth: "1440px", width: "100%", mx: "auto" }}>
          <Typography variant="overline" sx={{ ...overlineSx, ...fade(polSeen, 0) }}>
            LEGAL
          </Typography>
          <Typography component="h2" sx={{ ...h2Sx, ...fade(polSeen, 0.1) }}>
            Policies
          </Typography>
          <Rule seen={polSeen} />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              borderTop: "1px solid #dfe5f0",
              borderLeft: { md: "1px solid #dfe5f0" },
            }}
          >
            {policySections.map((policy, i) => (
              <Box
                key={policy.title}
                component={NavLink}
                to={policy.link}
                onClick={toTop}
                sx={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  p: { xs: 3, md: 4 },
                  textDecoration: "none",
                  color: "inherit",
                  borderBottom: "1px solid #dfe5f0",
                  borderRight: { md: "1px solid #dfe5f0" },
                  backgroundColor: "#fff",
                  ...fade(polSeen, 0.25 + i * 0.1),
                  transition: `opacity 0.9s ease ${0.25 + i * 0.1}s, transform 0.9s cubic-bezier(.22,.61,.36,1) ${0.25 + i * 0.1}s, background-color 0.3s ease`,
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
                  "&:focus-visible": { outline: `3px solid ${YELLOW}`, outlineOffset: "-3px" },
                  "@media (hover: hover)": {
                    "&:hover": { backgroundColor: "#f7f9fd" },
                    "&:hover::before": { transform: "scaleX(1)" },
                    "&:hover .arrow": { transform: "translateX(4px)" },
                  },
                }}
              >
                <Typography sx={{ fontWeight: 700, color: NAVY, fontSize: { xs: "18px", md: "20px" }, mb: 1.5 }}>
                  {policy.title}
                </Typography>
                <Typography sx={{ color: "#3a4256", fontSize: { xs: "14px", md: "15px" }, lineHeight: 1.75 }}>
                  {policy.content}
                </Typography>
                <Box
                  sx={{
                    mt: "auto",
                    pt: 3,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    color: GOLD_TEXT,
                    fontWeight: 700,
                    fontSize: "13px",
                  }}
                >
                  Read More
                  <Arrow size={13} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Details;