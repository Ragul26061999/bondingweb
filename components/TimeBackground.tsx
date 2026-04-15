'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

const TimeBackground = () => {
  const { scrollYProgress } = useScroll();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Parallax transforms for different layers
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -30]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-slate-50/50">
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-400 blur-[150px] animate-pulse [animation-delay:2s]" />
      </div>

      {/* Rotating Time Orbits */}
      <motion.div 
        style={{ y: y1, rotate: rotate1 }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] border border-blue-200/30 rounded-full border-dashed"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute top-0 left-1/2 -ms-1 w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
      </motion.div>

      <motion.div 
        style={{ y: y2, rotate: rotate2 }}
        className="absolute -top-48 -right-48 w-[800px] h-[800px] border border-indigo-200/20 rounded-full border-dashed"
        animate={{ rotate: -360 }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute bottom-0 left-1/2 -ms-1 w-3 h-3 bg-indigo-400/40 rounded-full" />
      </motion.div>

      {/* Floating Time Markers (Particles) */}
      {[...Array(15)].map((_, i) => (
        <TimeParticle key={i} index={i} />
      ))}

      {/* Scanning Horizontal Lines (Timeline effect) */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="h-full w-full bg-[linear-gradient(to_bottom,transparent_49%,#000_50%,transparent_51%)] bg-[length:100%_40px]" />
      </div>
    </div>
  );
};

const TimeParticle = ({ index }: { index: number }) => {
  const randomTop = `${Math.random() * 100}%`;
  const randomLeft = `${Math.random() * 100}%`;
  const randomDuration = 10 + Math.random() * 20;
  const randomDelay = Math.random() * 5;

  return (
    <motion.div
      className="absolute w-8 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"
      style={{
        top: randomTop,
        left: randomLeft,
      }}
      animate={{
        x: [0, 100, 0],
        opacity: [0, 0.4, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: randomDuration,
        delay: randomDelay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

export default TimeBackground;
