// import { useEffect, useState, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import heroVideo from "../assets/videos/hero.mp4";

// const Hero = ({ active, trigger }: { active: boolean; trigger: boolean }) => {
//   const [showText, setShowText] = useState(false);
//   const [replayKey, setReplayKey] = useState(0);
//   const [direction, setDirection] = useState<"down" | "up">("down");
  
//   // 🔥 Ref to prevent multiple triggers during a single scroll/keypress
//   const isTransitioning = useRef(false);

//   useEffect(() => {
//     const triggerDown = () => {
//       if (isTransitioning.current || showText) return;
      
//       isTransitioning.current = true;
//       setDirection("down");
//       setShowText(true);
//       setReplayKey((k) => k + 1);

//       // Lock input for a short duration to let the animation settle
//       setTimeout(() => { isTransitioning.current = false; }, 1000);
//     };

//     const triggerUp = () => {
//       if (isTransitioning.current || !showText) return;

//       isTransitioning.current = true;
//       setDirection("up");
//       setReplayKey((k) => k + 1);

//       // Lock input until the "Up" expansion finishes
//       setTimeout(() => { isTransitioning.current = false; }, 1500);
//     };

//     const handleKey = (e: KeyboardEvent) => {
//       if (e.key === "ArrowDown") triggerDown();
//       if (e.key === "ArrowUp") triggerUp();
//     };

//     const handleWheel = (e: WheelEvent) => {
//       // Sensitivity threshold to avoid accidental tiny scrolls
//       if (Math.abs(e.deltaY) < 10) return; 
      
//       if (e.deltaY > 0) triggerDown();
//       else if (e.deltaY < 0) triggerUp();
//     };

//     window.addEventListener("keydown", handleKey);
//     window.addEventListener("wheel", handleWheel, { passive: true });

//     return () => {
//       window.removeEventListener("keydown", handleKey);
//       window.removeEventListener("wheel", handleWheel);
//     };
//   }, [showText]);

//   const isUp = direction === "up";
//   const maskId = `mobility-mask-${direction}-${replayKey}`;

//   return (
//     <section className="relative h-screen snap-start w-full overflow-hidden bg-black">
//       <video
//         src={heroVideo}
//         autoPlay loop muted playsInline
//         className="absolute inset-0 w-full h-full object-cover"
//       />

//       {/* 1. NORMAL CONTENT (Final Settle) */}
//       <motion.div
//         initial={{ y: 20, opacity: 1 }}
//         animate={{ 
//            y: showText ? 20 : 0 
//         }}
//         transition={{ 
//           duration: 0.5, 
          
//         }}
//         className="relative z-10 flex h-full items-center justify-center text-center text-white px-4"
//       >
//         <div className="space-y-6 max-w-xl">
//           <h1 className="text-3xl md:text-5xl font-medium">
//             We Are Shaping The Future Of Mobility
//           </h1>
//           <button className="bg-white text-black px-6 py-3 rounded-full font-bold">
//             Explore Services
//           </button>
//         </div>
//       </motion.div>

//       <AnimatePresence>
//         {showText && (
//           <motion.div
//             key={`${direction}-${replayKey}`}
//             className="absolute inset-0 z-20"
//             initial={{ opacity: 1 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
           
//           >
//             <div className="absolute inset-0 bg-black z-0" />

//             <svg className="absolute inset-0 w-full h-full z-10">
//               <defs>
//                 <mask id={maskId}>
//                   <rect width="100%" height="100%" fill="black" />
//                   <motion.text
//                     x="50%" y="50%"
//                     textAnchor="middle" dominantBaseline="central"
//                     fill="white"
//                     className="font-black"
//                     style={{ textRendering: "geometricPrecision" }}
//                     initial={{ 
//                       fontSize: isUp ? "6vw" : "100vw",
//                       letterSpacing: isUp ? "0.02em" : "-0.06em" 
//                     }}
//                     animate={{ 
//                       fontSize: isUp ? "100vw" : "6vw",
//                       letterSpacing: isUp ? "-0.06em" : "0.02em" 
//                     }}
//                     transition={{
//                       duration: isUp ? 1 : 1.5 , 
//                       ease: [0.3, 0, 0.9, 1]
//                     }}
//                     onUpdate={(latest) => {
//                       // Trigger exit slightly early for seamless blend
//                       if (isUp && parseFloat(latest.fontSize as string) > 85) {
//                         setShowText(false);
//                       }
//                     }}
//                   >
//                     MOBILITY
//                   </motion.text>
//                 </mask>
//               </defs>

//               <foreignObject width="100%" height="100%" mask={`url(#${maskId})`}>
//                 <div className="w-full h-full relative">
//                   <video
//                     src={heroVideo}
//                     autoPlay loop muted playsInline
//                     className="absolute inset-0 w-full h-full object-cover"
//                   />
                  
//                   <motion.div
//                     className="absolute inset-0 flex items-center justify-center text-center text-white px-4"
//                     initial={{ y: isUp ? 800 : 0 }}
//                     animate={{ y: isUp ? 0 : 500 }}
//                     transition={{
//                       duration: isUp ? 1 : 1.5, 
//                       ease: [1, 1, 0.8, 1]
//                     }}
//                   >
//                     <div className="space-y-4 max-w-xl">
//                       <h1 className="text-3xl md:text-5xl font-medium">
//                         We Are Shaping The Future Of Mobility
//                       </h1>
//                       <button className="bg-white text-black px-6 py-3 rounded-full font-bold">
//                         Explore Services
//                       </button>
//                     </div>
//                   </motion.div>
//                 </div>
//               </foreignObject>
//             </svg>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };

// export default Hero;



"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroVideo from "../assets/videos/hero.mp4";

export default function Hero({ trigger, setTrigger }: { trigger: boolean, setTrigger: (v: boolean) => void }) {
  const [showText, setShowText] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [direction, setDirection] = useState<"down" | "up">("down");

  useEffect(() => {
    // When trigger changes in Page, update internal Hero state
    if (trigger && !showText) {
      setDirection("down");
      setShowText(true);
      setReplayKey((k) => k + 1);
    } else if (!trigger && showText) {
      setDirection("up");
      setReplayKey((k) => k + 1);
    }
  }, [trigger]);

  const isUp = direction === "up";
  const maskId = `mobility-mask-${direction}-${replayKey}`;

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <video src={heroVideo} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />

      <motion.div
        animate={{ y: showText ? 20 : 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex h-full items-center justify-center text-center text-white px-4"
      >
        <div className="space-y-6 max-w-xl">
          <h1 className="text-3xl md:text-5xl font-medium">We Are Shaping The Future Of Mobility</h1>
          <button className="bg-white text-black px-6 py-3 rounded-full font-bold">Explore Services</button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showText && (
          <motion.div key={`${direction}-${replayKey}`} className="absolute inset-0 z-20" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-[#021117] z-0" />
            <svg className="absolute inset-0 w-full h-full z-10">
              <defs>
                <mask id={maskId}>
                  <rect width="100%" height="100%" fill="black" />
                  <motion.text
                    x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill="white" className="font-black"
                    initial={{ fontSize: isUp ? "6vw" : "100vw", letterSpacing: isUp ? "0.02em" : "-0.06em" }}
                    animate={{ fontSize: isUp ? "100vw" : "6vw", letterSpacing: isUp ? "-0.06em" : "0.02em" }}
                    transition={{ duration: isUp ? 1 : 1.5, ease: [0.3, 0, 0.9, 1] }}
                    onUpdate={(latest) => {
                      if (isUp && parseFloat(latest.fontSize as string) > 85) {
                        setShowText(false);
                        setTrigger(false); // Sync back to parent
                      }
                    }}
                  >
                    MOBILITY
                  </motion.text>
                </mask>
              </defs>
              <foreignObject width="100%" height="100%" mask={`url(#${maskId})`}>
                <div className="w-full h-full relative">
                  <video src={heroVideo} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center text-center text-white px-4"
                    initial={{ y: isUp ? 800 : 0 }} animate={{ y: isUp ? 0 : 500 }}
                    transition={{ duration: isUp ? 1 : 1.5, ease: [1, 1, 0.8, 1] }}
                  >
                    <div className="space-y-4 max-w-xl">
                      <h1 className="text-3xl md:text-5xl font-medium">We Are Shaping The Future Of Mobility</h1>
                    </div>
                  </motion.div>
                </div>
              </foreignObject>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
