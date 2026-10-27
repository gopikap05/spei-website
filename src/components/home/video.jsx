import { useEffect, useRef, useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import VolumeOffRoundedIcon from "@mui/icons-material/VolumeOffRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

const MotionBox = motion.create(Box);
const EASE = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------
   EDIT THESE
   1. Put your video at  public/videos/spei-machines.mp4  (keep it small,
      ideally under 8 MB, 10-20 seconds, no sound needed).
   2. Poster = picture shown while the video loads / if it can't play.
------------------------------------------------------------------- */
const VIDEO_SRC = `${import.meta.env.BASE_URL}videos/spei-machines.mp4`;
const VIDEO_POSTER =
  "https://images.unsplash.com/photo-1776090188130-26c7253ff423?auto=format&fit=crop&w=1800&q=70";

// Words in the scrolling strip
const WORDS = [
  "Special Purpose Machines",
  "Industrial Automation",
  "Precision Engineering",
  "Custom Built Solutions",
  "Design to Commissioning",
];

/* ============================ MARQUEE ============================ */

function Diamond() {
  return (
    <Box
      aria-hidden="true"
      sx={{
        width: { xs: 10, md: 14 },
        height: { xs: 10, md: 14 },
        backgroundColor: "#FFC400",
        transform: "rotate(45deg)",
        flexShrink: 0,
        mx: { xs: 3, md: 5 },
      }}
    />
  );
}

function Track({ hidden }) {
  return (
    <Box
      aria-hidden={hidden ? "true" : undefined}
      sx={{ display: "flex", alignItems: "center", flexShrink: 0 }}
    >
      {WORDS.map((word, i) => (
        <Box key={word} sx={{ display: "flex", alignItems: "center" }}>
          <Box
            component="span"
            sx={{
              whiteSpace: "nowrap",
              fontWeight: 800,
              letterSpacing: "-0.01em",
              fontSize: { xs: "26px", sm: "36px", md: "52px" },
              // alternate solid and outlined words for rhythm
              color: i % 2 === 0 ? "#0a3d91" : "transparent",
              WebkitTextStroke: i % 2 === 0 ? "0" : "1.5px #071b3f",
            }}
          >
            {word}
          </Box>
          <Diamond />
        </Box>
      ))}
    </Box>
  );
}

function Marquee() {
  return (
    <Box
      aria-label="What we do"
      sx={{
        backgroundColor: "#ffffff",
        borderTop: "1px solid rgba(7,27,63,0.12)",
        borderBottom: "1px solid rgba(7,27,63,0.12)",
        py: { xs: 2.5, md: 4 },
        overflow: "hidden",
      }}
    >
      <Box
        className="marquee-inner"
        sx={{
          display: "flex",
          width: "max-content",
          animation: "marquee 38s linear infinite",
          "@keyframes marquee": {
            from: { transform: "translateX(0)" },
            to: { transform: "translateX(-50%)" },
          },
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      >
        {/* two identical halves so the loop is seamless */}
        <Track />
        <Track hidden />
      </Box>
    </Box>
  );
}

/* ============================== VIDEO ============================== */

function VideoBlock() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const reduce = useReducedMotion();

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  // Frame starts at 90% size (not tiny) and grows to full screen
  // while the section scrolls up to the top of the viewport.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "start 0.05"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.9, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [28, 0]);

  // Play only while on screen (saves data and battery)
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed || reduce) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          video.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [videoFailed, reduce]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const controlSx = {
    color: "#fff",
    backgroundColor: "rgba(7,27,63,0.55)",
    border: "1px solid rgba(255,255,255,0.35)",
    backdropFilter: "blur(6px)",
    "&:hover": { backgroundColor: "#FFC400", color: "#071b3f", borderColor: "#FFC400" },
  };

  return (
    <Box
      ref={sectionRef}
      component="section"
      aria-label="SPEI machines in action"
      sx={{
        height: "100vh",
        minHeight: 520,
        width: "100%",
        backgroundColor: "#071b3f",
        overflow: "hidden",
      }}
    >
      <MotionBox
        style={{ scale, borderRadius: radius }}
        sx={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          backgroundColor: "#0a2452",
          willChange: "transform",
        }}
      >
        {/* Poster image sits under the video as a fallback */}
        <Box
          component="img"
          src={VIDEO_POSTER}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />

        {!videoFailed && (
          <Box
            component="video"
            ref={videoRef}
            src={VIDEO_SRC}
            poster={VIDEO_POSTER}
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}

        {/* Blue tint so the text always reads */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(7,27,63,0.3) 0%, rgba(7,27,63,0.1) 40%, rgba(7,27,63,0.85) 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Caption, bottom-left */}
        <Box
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            px: { xs: "16px", sm: "5%" },
            pb: { xs: 4, md: 8 },
            maxWidth: "1440px",
            mx: "auto",
          }}
        >
          <MotionBox
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: EASE }}
            sx={{ maxWidth: 640, display: "flex", gap: { xs: 2, md: 3 } }}
          >
            <Box sx={{ width: 4, flexShrink: 0, borderRadius: 2, backgroundColor: "#FFC400" }} />
            <Box>
              <Typography
                component="h2"
                sx={{
                  color: "#fff",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  fontSize: { xs: "28px", sm: "36px", md: "50px" },
                  mb: 1.5,
                }}
              >
                Built on our floor.
                <Box component="span" sx={{ display: "block", color: "#FFC400" }}>
                  Ready for yours.
                </Box>
              </Typography>
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.82)",
                  fontSize: { xs: "13px", md: "16px" },
                  lineHeight: 1.7,
                  maxWidth: 520,
                }}
              >
                Watch how our special purpose machines take shape, from precise
                machining to final assembly.
              </Typography>
            </Box>
          </MotionBox>
        </Box>

        {/* Controls, bottom-right (only when the video is loaded) */}
        {!videoFailed && (
          <Box
            sx={{
              position: "absolute",
              right: { xs: 16, sm: "5%" },
              bottom: { xs: 32, md: 64 },
              display: "flex",
              gap: 1,
            }}
          >
            <IconButton
              onClick={togglePlay}
              aria-label={playing ? "Pause video" : "Play video"}
              sx={controlSx}
            >
              {playing ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
            </IconButton>
            <IconButton
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              sx={controlSx}
            >
              {muted ? <VolumeOffRoundedIcon /> : <VolumeUpRoundedIcon />}
            </IconButton>
          </Box>
        )}
      </MotionBox>
    </Box>
  );
}

/* ============================ EXPORT ============================ */

function VideoSection() {
  return (
    <>
      <Marquee />
      <VideoBlock />
    </>
  );
}

export default VideoSection;