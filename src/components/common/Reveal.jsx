// src/components/common/Reveal.jsx
// Scroll-in animation for any section or card.
//
//   <Reveal>...</Reveal>                       fade + rise
//   <Reveal direction="left" delay={0.1}>      slide from left
//   <RevealGroup> <RevealItem/> <RevealItem/> </RevealGroup>   staggered cards
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const offsets = {
  up: { y: 36 },
  down: { y: -36 },
  left: { x: -48 },
  right: { x: 48 },
  none: {},
};

export function Reveal({ children, direction = "up", delay = 0, duration = 0.8, amount = 0.2, style, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({ children, stagger = 0.12, amount = 0.15, style, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, direction = "up", style, className }) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, ...offsets[direction] },
        show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.7, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;