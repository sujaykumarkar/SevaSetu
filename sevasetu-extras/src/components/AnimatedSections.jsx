// src/components/AnimatedSections.jsx
// Drop-in animated wrappers using Framer Motion
// Replace static divs in Home.jsx with these components
// Usage: wrap any section children with <FadeUp>, <SlideIn>, <StaggerChildren>

import { motion } from 'framer-motion';

// ── Fade Up on scroll ────────────────────────────────────────────────────────
export function FadeUp({ children, delay = 0, style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// ── Stagger children (for grids/lists) ──────────────────────────────────────
export function StaggerChildren({ children, stagger = 0.08, style = {} }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, style = {} }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
      }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// ── Slide in from left / right ───────────────────────────────────────────────
export function SlideIn({ children, from = 'left', delay = 0, style = {} }) {
  const x = from === 'left' ? -48 : 48;
  return (
    <motion.div
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// ── Scale on hover (for cards) ───────────────────────────────────────────────
export function HoverCard({ children, style = {} }) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(26,58,107,0.14)' }}
      transition={{ duration: 0.2 }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// ── Number counter animation ─────────────────────────────────────────────────
import { useEffect, useRef, useState } from 'react';

export function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = Date.now();
          const endNum = parseFloat(end.toString().replace(/[^0-9.]/g, ''));
          const timer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * endNum));
            if (progress === 1) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  const displayEnd = end.toString().replace(/[0-9.]+/, '');
  return <span ref={ref}>{count.toLocaleString()}{displayEnd || suffix}</span>;
}

// ── Pulse animation wrapper (for SOS button) ─────────────────────────────────
export function PulseWrap({ children }) {
  return (
    <motion.div
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

// ─── HOW TO USE IN Home.jsx ──────────────────────────────────────────────────
//
// 1. Import at top:
//    import { FadeUp, StaggerChildren, StaggerItem, SlideIn, CountUp } from '../components/AnimatedSections';
//
// 2. Hero section — wrap left/right columns:
//    <SlideIn from="left"><YourHeroText /></SlideIn>
//    <SlideIn from="right" delay={0.2}><HeroCard /></SlideIn>
//
// 3. Stats strip — use CountUp for numbers:
//    <CountUp end="12400" suffix="+" />  → animates 0 → 12,400+
//    <CountUp end="48" suffix=" sec" />
//
// 4. Services grid — use StaggerChildren + StaggerItem:
//    <StaggerChildren className="grid-3">
//      {SERVICES.map((s, i) => <StaggerItem key={i}><ServiceCard /></StaggerItem>)}
//    </StaggerChildren>
//
// 5. How It Works steps:
//    {HOW.map((h, i) => <FadeUp key={i} delay={i * 0.1}><StepCard /></FadeUp>)}
