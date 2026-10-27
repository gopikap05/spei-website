import {
  Box,
  Typography,
  TextField,
  Button,
  Alert,
  Snackbar,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";

const NAVY = "#071b3f";
const NAVY_2 = "#0b2a66";
const YELLOW = "#FFC400";
const GOLD_TEXT = "#7a6000";

/* ---------- small helpers (fade-in once, respects reduced motion) ---------- */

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

/* ---------- input look ---------- */

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "4px",
    background: "#fff",
    transition: "box-shadow 0.25s ease",
    "& fieldset": { borderColor: "#cfd8e8" },
    "&:hover fieldset": { borderColor: NAVY },
    "&.Mui-focused fieldset": { borderColor: NAVY, borderWidth: "1.5px" },
    "&.Mui-focused": { boxShadow: "0 0 0 4px rgba(255,196,0,0.35)" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: NAVY },
};

/* ---------- validation (unchanged rules) ---------- */

const validators = {
  name: (v) => {
    if (!v.trim()) return "Name is required";
    if (!/^[A-Za-z\s]+$/.test(v)) return "Name should only contain letters and spaces";
    if (v.trim().length < 2) return "Name must be at least 2 characters";
    return "";
  },
  email: (v) => {
    if (!v.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Please enter a valid email address";
    return "";
  },
  phone: (v) => {
    if (!v.trim()) return "Phone number is required";
    if (!/^\d{10}$/.test(v)) return "Phone number must be exactly 10 digits";
    return "";
  },
  company: (v) =>
    v && v.trim().length < 2 ? "Company name must be at least 2 characters if provided" : "",
  location: (v) =>
    v && v.trim().length < 2 ? "Location must be at least 2 characters if provided" : "",
  purpose: () => "",
  message: (v) => (!v.trim() ? "Message is required" : ""),
};

const filters = {
  name: (v) => v.replace(/[^A-Za-z\s]/g, ""),
  phone: (v) => v.replace(/\D/g, "").slice(0, 10),
  company: (v) => v.replace(/[^A-Za-z0-9\s&.,-]/g, ""),
  location: (v) => v.replace(/[^A-Za-z0-9\s,.-]/g, ""),
  email: (v) => v.toLowerCase(),
};

const FIELDS = ["name", "email", "phone", "company", "location", "purpose", "message"];
const blank = () => Object.fromEntries(FIELDS.map((f) => [f, ""]));
const allTouched = (val) => Object.fromEntries(FIELDS.map((f) => [f, val]));

function ContactForm() {
  const formRef = useRef();
  const [headRef, headSeen] = useInView(0.3);
  const [formBoxRef, formSeen] = useInView(0.1);

  const [formData, setFormData] = useState(blank());
  const [errors, setErrors] = useState(blank());
  const [touched, setTouched] = useState(allTouched(false));
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [loading, setLoading] = useState(false);

  const EMAILJS_SERVICE_ID = "service_8e1pz9j";
  const EMAILJS_TEMPLATE_ID = "template_llk2292";
  const EMAILJS_PUBLIC_KEY = "jMCUD7zLd8Wt2y3wX";

  const handleChange = (e) => {
    const { name, value } = e.target;
    const filtered = filters[name] ? filters[name](value) : value;
    setFormData((d) => ({ ...d, [name]: filtered }));
    setErrors((er) => ({ ...er, [name]: validators[name](filtered) }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((er) => ({ ...er, [name]: validators[name](formData[name]) }));
  };

  const validateForm = () => {
    const newErrors = Object.fromEntries(FIELDS.map((f) => [f, validators[f](formData[f])]));
    setErrors(newErrors);
    setTouched(allTouched(true));
    return !Object.values(newErrors).some((er) => er !== "");
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setSnackbar({
        open: true,
        message: "Please fix the errors in the form before submitting.",
        severity: "error",
      });
      return;
    }

    setLoading(true);
    try {
      emailjs.init(EMAILJS_PUBLIC_KEY);

      const templateParams = {
        to_email: formData.email,
        to_name: formData.name,
        from_name: formData.name,
        from_company: formData.company || "Not provided",
        from_location: formData.location || "Not provided",
        from_purpose: formData.purpose || "Not provided",
        from_email: formData.email,
        from_phone: `+91${formData.phone}`,
        message: formData.message,
        company_name: "SP Engineers India",
        contact_phone: "+91 9500990032",
        contact_email: "spengineersindia2001@gmail.com",
        contact_location: "Hosur, Tamil Nadu, India",
      };

      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);

      setSnackbar({
        open: true,
        message: "Message sent successfully! Check your email for confirmation.",
        severity: "success",
      });
      setFormData(blank());
      setErrors(blank());
      setTouched(allTouched(false));
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSnackbar({
        open: true,
        message: "Failed to send message. Please try again.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSnackbarClose = () => setSnackbar((s) => ({ ...s, open: false }));

  /* shared props for each field */
  const field = (name, label, extra = {}) => ({
    fullWidth: true,
    id: name,
    name,
    label,
    value: formData[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] && errors[name] !== "",
    helperText: touched[name] && errors[name],
    sx: inputStyle,
    ...extra,
  });

  const row = { display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, mb: 2.5 };

  return (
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
        {/* heading stays in view on desktop while the form is filled */}
        <Box ref={headRef} sx={{ position: { md: "sticky" }, top: { md: "120px" } }}>
          <Typography
            variant="overline"
            sx={{
              display: "block",
              color: GOLD_TEXT,
              fontWeight: 700,
              letterSpacing: 2.5,
              fontSize: { xs: "11px", sm: "12px", md: "13px" },
              ...fade(headSeen, 0),
            }}
          >
            SEND A MESSAGE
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
              ...fade(headSeen, 0.1),
            }}
          >
            Get In Touch
          </Typography>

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
              maxWidth: "44ch",
              lineHeight: 1.9,
              fontSize: { xs: "15px", sm: "16px", md: "17px" },
              "& strong": { color: NAVY, fontWeight: 700 },
              ...fade(headSeen, 0.25),
            }}
          >
            Have questions about our <strong>SPM machines</strong> or{" "}
            <strong>industrial automation</strong> solutions? Fill out the form below and
            we'll get back to you shortly.
          </Typography>
        </Box>

        {/* form */}
        <Box
          ref={formBoxRef}
          sx={{
            position: "relative",
            p: { xs: 2.5, sm: 4, md: 5 },
            backgroundColor: "#f5f7fb",
            border: "1px solid #dfe5f0",
            "&::before": {
              content: '""',
              position: "absolute",
              top: -1,
              left: -1,
              height: "3px",
              backgroundColor: YELLOW,
              width: formSeen ? "96px" : "0px",
              transition: "width 1s ease 0.4s",
            },
            ...fade(formSeen, 0.1),
          }}
        >
          <Box component="form" ref={formRef} onSubmit={sendEmail} noValidate>
            <Box sx={row}>
              <TextField {...field("name", "Full Name", { autoComplete: "name", required: true })} />
              <TextField
                {...field("email", "Email ID", { type: "email", autoComplete: "email", required: true })}
              />
            </Box>

            <Box sx={row}>
              <TextField
                {...field("phone", "Phone Number", {
                  autoComplete: "tel",
                  required: true,
                  InputProps: {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: NAVY, fontWeight: 600 }}>
                        +91
                      </InputAdornment>
                    ),
                  },
                  inputProps: { inputMode: "numeric", maxLength: 10 },
                })}
              />
              <TextField
                {...field("company", "Company (Optional)", { autoComplete: "organization" })}
              />
            </Box>

            <Box sx={row}>
              <TextField
                {...field("location", "Location (Optional)", {
                  autoComplete: "address-level2",
                  placeholder: "City, State",
                })}
              />
              <TextField
                {...field("purpose", "Purpose of Contact (Optional)", {
                  autoComplete: "off",
                  placeholder: "Product inquiry, Support, etc.",
                })}
              />
            </Box>

            <TextField
              {...field("message", "Message", {
                autoComplete: "off",
                multiline: true,
                rows: 5,
                required: true,
                sx: { ...inputStyle, mb: 3.5 },
              })}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              disableElevation
              endIcon={
                !loading && (
                  <Box
                    component="svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    sx={{ transition: "transform 0.3s ease" }}
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </Box>
                )
              }
              sx={{
                backgroundColor: YELLOW,
                color: NAVY,
                px: { xs: 4, md: 5 },
                py: { xs: 1.4, md: 1.6 },
                fontWeight: 700,
                fontSize: { xs: "14px", md: "15px" },
                borderRadius: "4px",
                textTransform: "none",
                minWidth: "180px",
                transition: "background-color 0.3s ease, color 0.3s ease",
                "&:hover": { backgroundColor: NAVY, color: YELLOW },
                "&:hover svg": { transform: "translateX(5px)" },
                "&.Mui-disabled": { backgroundColor: "#e6ebf4", color: NAVY_2 },
              }}
            >
              {loading ? <CircularProgress size={24} sx={{ color: NAVY }} /> : "Send Message"}
            </Button>
          </Box>
        </Box>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ContactForm;