'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroScrollSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Text group 1 opacity (0 to 0.3)
  const opacity1 = useTransform(scrollYProgress, [0, 0.25, 0.3], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.25, 0.3], [0, 0, -50]);

  // Text group 2 opacity (0.3 to 0.6)
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.6, 0.65], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.35, 0.6, 0.65], [50, 0, 0, -50]);

  // Text group 3 opacity (0.6 to 1)
  const opacity3 = useTransform(scrollYProgress, [0.6, 0.7, 1], [0, 1, 1]);
  const y3 = useTransform(scrollYProgress, [0.6, 0.7, 1], [50, 0, 0]);

  // 3D Object Transforms driven by scroll
  const rotateX = useTransform(scrollYProgress, [0, 1], [60, 10]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-20, 45]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], [0, 360]); // 360 degree spin based on scroll
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.3, 1]);
  
  return (
    <section ref={containerRef} className="h-[300vh] w-full relative z-10">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row items-center relative gap-16">
          
          {/* Left Side: Content Sequence */}
          <div className="w-full lg:w-1/2 relative h-[500px] flex items-center">
            
            {/* Sequence 1: Main Title */}
            <motion.div 
              style={{ opacity: opacity1, y: y1 }} 
              className="absolute inset-0 flex flex-col justify-center pointer-events-none pr-8"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-[1.15] tracking-tight text-left">
                <span className="block text-gray-900 drop-shadow-sm">We Build</span>
                <span className="block text-blue-600 drop-shadow-sm">Software</span>
                <span className="block text-gray-800 drop-shadow-sm">That Connects</span>
              </h1>
              <div className="flex items-center gap-3">
                <div className="w-8 h-[2px] bg-blue-500"></div>
                <p className="text-sm md:text-base text-gray-500 font-bold tracking-[0.2em] uppercase">Scroll to explore</p>
              </div>
            </motion.div>

            {/* Sequence 2: Mission */}
            <motion.div 
              style={{ opacity: opacity2, y: y2 }} 
              className="absolute inset-0 flex flex-col justify-center pointer-events-none pr-8"
            >
              <p className="text-2xl md:text-4xl lg:text-4xl text-gray-800 leading-relaxed font-light">
                <span className="font-bold text-blue-600">Timeperpro</span> transforms complex challenges into seamless digital experiences.
                <br /><br />
                Your partner in scalable web, mobile, and cloud solutions.
              </p>
            </motion.div>

            {/* Sequence 3: Actions & Stats */}
            <motion.div 
              style={{ opacity: opacity3, y: y3 }} 
              className="absolute inset-0 flex flex-col justify-center flex-1 z-20 pr-8"
            >
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(37,99,235,0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 text-white px-8 py-4 rounded-full text-base font-semibold shadow-md transition-all"
                >
                  Start Your Project
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-gray-900 text-gray-900 bg-transparent hover:bg-gray-900 hover:text-white px-8 py-4 rounded-full text-base font-semibold transition-all"
                >
                  View Our Portfolio
                </motion.button>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-l border-gray-200 pl-6">
                {[
                  { number: "50+", label: "Projects" },
                  { number: "100%", label: "Satisfaction" },
                  { number: "5+", label: "Years Exp." },
                  { number: "24/7", label: "Support" }
                ].map((stat, idx) => (
                  <div key={idx} className="relative">
                    <div className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2 tracking-tight">{stat.number}</div>
                    <div className="text-xs md:text-sm font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Right Side: Abstract 3D "Time" Element */}
          <div className="w-full lg:w-1/2 h-[500px] flex justify-center items-center relative [perspective:1200px]">
            <motion.div
              style={{ rotateX, rotateY, rotateZ, scale }}
              className="relative w-full h-full flex justify-center items-center [transform-style:preserve-3d]"
            >
              
              {/* Back Glow */}
              <div className="absolute w-40 h-40 bg-blue-500/30 rounded-full blur-3xl" style={{ transform: "translateZ(-100px)" }}></div>

              {/* Main Outer Track */}
              <motion.div 
                className="absolute w-[400px] h-[400px] border-[1px] border-blue-300/40 rounded-full border-t-blue-500/80 border-r-indigo-500/50 [transform-style:preserve-3d]"
                animate={{ rotateZ: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                style={{ transform: "translateZ(80px)" }}
              >
                {/* Orbiting Satellite Data node */}
                <div className="absolute -top-3 left-1/2 -ml-3 w-6 h-6 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.9)] flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping" />
                </div>
              </motion.div>
              
              {/* Complex Inner Mechanism */}
              <motion.div 
                className="absolute w-[280px] h-[280px] border-[2px] border-indigo-400/30 rounded-full border-dashed border-b-blue-500 shadow-[inset_0_0_50px_rgba(59,130,246,0.1)] [transform-style:preserve-3d]"
                animate={{ rotateZ: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                style={{ transform: "translateZ(0px) rotateX(15deg) rotateY(-10deg)" }}
              />

              {/* Inner Core Dial */}
              <motion.div 
                className="absolute w-[160px] h-[160px] border-[4px] border-teal-400/50 rounded-full border-l-transparent border-b-transparent backdrop-blur-[2px] bg-white/5 [transform-style:preserve-3d]"
                animate={{ rotateZ: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                style={{ transform: "translateZ(-60px) rotateX(-20deg) rotateY(20deg)" }}
              >
                 <div className="absolute top-1/2 left-1/2 w-full h-[2px] bg-gradient-to-r from-transparent via-teal-400 to-transparent -translate-x-1/2 -translate-y-1/2" />
                 <div className="absolute top-1/2 left-1/2 h-full w-[2px] bg-gradient-to-b from-transparent via-blue-400 to-transparent -translate-x-1/2 -translate-y-1/2" />
              </motion.div>

              {/* Central Processor Node */}
              <div className="absolute w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.5)] border border-white/50" style={{ transform: "translateZ(20px)" }}>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg animate-pulse shadow-inner flex items-center justify-center">
                   <div className="w-4 h-4 rounded-full bg-white blur-[1px]" />
                </div>
              </div>

              {/* Data Rings (Simulating Time/Space metrics) */}
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-[400px] h-[2px] flex justify-between items-center opacity-40"
                  style={{
                    transform: `rotateZ(${i * 30}deg)`
                  }}
                >
                  <div className="w-2 h-[2px] bg-blue-400" />
                  <div className="w-2 h-[2px] bg-indigo-400" />
                </div>
              ))}

              
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
