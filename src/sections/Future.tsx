


"use client";

import { motion } from "framer-motion";
import heroVideo from "../assets/videos/sec2.mp4";

const content = [
  { 
    text: "We are at the forefront of shaping a future where mobility is", 
    style: "text-[2.5rem] lg:text-[3.8rem] w-[90%] -translate-y-[-170%] -translate-x-[-35%]" 
  },
  { 
    text: "seamless,", 
    style: "text-[2.8rem] lg:text-[3.8rem] -translate-y-[-580%] mt-4 -translate-x-[-33%]" 
  },
  { 
    text: "efficient,", 
    style: "text-[2.5rem] lg:text-[3.8rem] -translate-y-[-590%] -translate-x-[-35%]" 
  },
  { 
    text: " & environmentally conscious", 
    style: "flex text-right text-[2.5rem] lg:text-[3.8rem]  w-20 -translate-y-[-200%] -translate-x-[-165%]" 
  },
];

const EASE = [0.9, 1, 0.36, 1] as const;

export default function Future({ step }: { step: number }) {
  // Logic for variable growth:
  // Step 0: 0
  // Step 1: 10
  // Step 2: 20
  // Step 3: 50 (Jump of 35)
  const variableGrowth = step < 3 ? step * 10 : 20 + 35;

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#021117]">
      
      {/* 🎬 VIDEO CONTAINER */}
      <motion.div 
        className="absolute bottom-0 right-0 w-[55%] overflow-hidden rounded-tl-3xl shadow-2xl"
        initial={{ height: "40vh" }}
        animate={{ 
          height: `${Math.min(100, 10 + variableGrowth)}vh`
        }}
        transition={{ duration: 1, ease: EASE }}
      >
        <video
          src={heroVideo}
          autoPlay muted loop playsInline
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* 📝 TEXT CONTAINER */}
      <motion.div
        className="absolute bottom-0 left-[10%] max-w-[55%] leading-snug flex flex-col"
        animate={{ 
          paddingBottom: `${2 + variableGrowth}vh` 
        }}
        transition={{ duration: 1, ease: EASE }}
      >
        {content.map((item, i) => {
          const isActive = i === step;
          const isNext = i === step + 1;
          const isPast = i < step;

          return (
            <motion.h1
              key={i}
              className={`text-white leading-[1.1] ${item.style}`}
              initial={false}
              animate={{
                // Logic: Active is bright, Next is half-visible (0.2), Past is dimmed (0.3)
                opacity: isActive ? 1 : isNext ? 0.2 : isPast ? 0.3 : 0,
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {item.text}
            </motion.h1>
          );
        })}
      </motion.div>

    </section>
  );
}
