
// "use client";

// import { motion } from "framer-motion";
// import heroVideo from "../assets/videos/sec2.mp4";

// const content = [
//   { text: "We are at the forefront of shaping a future where mobility is", style: "text-[2.5rem] lg:text-[3.2rem] w-[80%] -translate-y-[-150%] -translate-x-[-20%]" },
//   { text: "seamless,", style: "text-[2.5rem] lg:text-[3.2rem] -translate-y-[-480%] -translate-x-[-18%]" },
//   { text: "efficient,", style: "text-[2.5rem] lg:text-[3.2rem] mt-4 -translate-y-[-430%] -translate-x-[-20%]" },
//   { text: " & environmentally conscious", style: "flex text-right text-[2.5rem] lg:text-[3.2rem] max-width-fit w-20 -translate-y-[-160%] -translate-x-[-20%]" },
// ];

// const EASE = [0.9, 1, 0.36, 1] as const;

// export default function Future({ step }: { step: number }) {
//   // 🔥 Sync the multipliers here (both use 15)
//   const growthRate = 15; 

//   return (
//     <section className="relative w-full h-screen overflow-hidden bg-[#021117]">
      
//       {/* 🎬 VIDEO CONTAINER */}
//       <motion.div 
//         className="absolute bottom-0 right-0 w-[65%] overflow-hidden rounded-tl-3xl shadow-2xl"
//         initial={{ height: "20vh" }}
//         animate={{ 
//           // Video takes more height each step
//           height: `${20 + (step * growthRate)}vh`,
//         }}
//         transition={{ duration: 1, ease: EASE }}
//       >
//         <video
//           src={heroVideo}
//           autoPlay muted loop playsInline
//           className="w-full h-full object-cover"
//         />
//       </motion.div>

//       {/* 📝 TEXT CONTAINER */}
//       <motion.div
//         className="absolute bottom-0 left-[10%] max-w-[55%] flex flex-col"
//         animate={{ 
//           // 🔥 NOW MATCHES VIDEO: Pushes text up at the exact same speed as video growth
//           paddingBottom: `${6 + (step * growthRate)}vh` 
//         }}
//         transition={{ duration: 1, ease: EASE }}
//       >
//         {content.map((item, i) => {
//           const active = i === step;
//           const past = i < step;

//           return (
//             <motion.h1
//               key={i}
//               className={`text-white leading-[1.1] ${item.style}`}
//               animate={{
//                 opacity: active ? 1 : past ? 0.3 : 0,
//                 // Items rise from below
//                 y: active ? 0 : past ? -10 : 30,
//               }}
//               transition={{ duration: 0.8 }}
//             >
//               {item.text}
//             </motion.h1>
//           );
//         })}
//       </motion.div>

//       {/* 📊 PROGRESS BAR */}
//       <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
//         {content.map((_, i) => (
//           <div
//             key={i}
//             className={`w-1 rounded-full transition-all duration-500 ${
//               i <= step ? "h-10 bg-cyan-400" : "h-3 bg-white/20"
//             }`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }





// "use client";

// import { motion } from "framer-motion";
// import heroVideo from "../assets/videos/sec2.mp4";

// const content = [
//   { 
//     text: "We are at the forefront of shaping a future where mobility is", 
//     style: "text-[2.5rem] lg:text-[3.2rem] w-[80%] -translate-y-[-160%] -translate-x-[-20%]" 
//   },
//   { 
//     text: "seamless,", 
//     style: "text-[2.5rem] lg:text-[3.2rem] -translate-y-[-550%] -translate-x-[-18%]" 
//   },
//   { 
//     text: "efficient,", 
//     style: "text-[2.5rem] lg:text-[3.2rem] mt-4 -translate-y-[-550%] -translate-x-[-20%]" 
//   },
//   { 
//     text: " & environmentally conscious", 
//     style: "flex text-right text-[2.5rem] lg:text-[3.2rem] max-width-fit w-20 -translate-y-[-210%] -translate-x-[-20%]" 
//   },
// ];

// const EASE = [0.9, 1, 0.36, 1] as const;

// export default function Future({ step }: { step: number }) {
//   // Balanced growth rate to keep text visible as it moves up
//   const growthRate = 15; 

//   return (
//     <section className="relative w-full h-screen overflow-hidden bg-[#021117]">
      
//       {/* 🎬 VIDEO CONTAINER */}
//       <motion.div 
//         className="absolute bottom-0 right-0 w-[65%] overflow-hidden rounded-tl-3xl shadow-2xl"
//         initial={{ height: "20vh" }}
//         animate={{ 
//           height: `${15 + (step * growthRate)}vh`,
//         }}
//         transition={{ duration: 1, ease: EASE }}
//       >
//         <video
//           src={heroVideo}
//           autoPlay muted loop playsInline
//           className="w-full h-full object-cover"
//         />
//       </motion.div>

//       {/* 📝 TEXT CONTAINER */}
//       <motion.div
//         className="absolute bottom-0 left-[10%] max-w-[55%] flex flex-col"
//         animate={{ 
//           // The container rises, but individual styles position the lines
//           paddingBottom: `${5 + (step * growthRate)}vh` 
//         }}
//         transition={{ duration: 1, ease: EASE }}
//       >
//         {content.map((item, i) => {
//           const active = i === step;
//           const past = i < step;
//           const future = i > step;

//           return (
//             <motion.h1
//               key={i}
//               className={`text-white leading-[1.1] ${item.style}`}
//               initial={false}
//               animate={{
//                 // Logic: One by one appearance with dimming
//                 opacity: future ? 0 : (active ? 1 : 0.3),
//               }}
//               transition={{ duration: 0.8 }}
//             >
//               {item.text}
//             </motion.h1>
//           );
//         })}
//       </motion.div>

//       {/* 📊 PROGRESS BAR */}
//       <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
//         {content.map((_, i) => (
//           <div
//             key={i}
//             className={`w-1 rounded-full transition-all duration-500 ${
//               i <= step ? "h-10 bg-cyan-400" : "h-3 bg-white/20"
//             }`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }





// "use client";

// import { motion } from "framer-motion";
// import heroVideo from "../assets/videos/sec2.mp4";

// const content = [
//   { 
//     text: "We are at the forefront of shaping a future where mobility is", 
//     style: "text-[2.5rem] lg:text-[3.2rem] w-[80%] -translate-y-[-165%] -translate-x-[-20%]" 
//   },
//   { 
//     text: "seamless,", 
//     style: "text-[2.5rem] lg:text-[3.2rem] -translate-y-[-560%] mt-4 -translate-x-[-18%]" 
//   },
//   { 
//     text: "efficient,", 
//     style: "text-[2.5rem] lg:text-[3.2rem] -translate-y-[-670%] -translate-x-[-20%]" 
//   },
//   { 
//     text: " & environmentally conscious", 
//     style: "flex text-right text-[2.5rem] lg:text-[3.2rem] max-w-fit w-20 -translate-y-[-235%] -translate-x-[-10%]" 
//   },
// ];

// const EASE = [0.9, 1, 0.36, 1] as const;

// export default function Future({ step }: { step: number }) {
//   const growthRate = 17; 

//   return (
//     <section className="relative w-full h-screen overflow-hidden bg-[#021117]">
      
//       {/* 🎬 VIDEO CONTAINER */}
//       <motion.div 
//         className="absolute bottom-0 right-0 w-[65%] overflow-hidden rounded-tl-3xl shadow-2xl"
//         initial={{ height: "30vh" }}
//         animate={{ 
//           height: `${Math.min(100, 15 + (step * growthRate))}vh`
//         }}
//         transition={{ duration: 1, ease: EASE }}
//       >
//         <video
//           src={heroVideo}
//           autoPlay muted loop playsInline
//           className="w-full h-full object-cover"
//         />
//       </motion.div>

//       {/* 📝 TEXT CONTAINER */}
//       <motion.div
//         className="absolute bottom-0 left-[10%] max-w-[55%] flex flex-col"
//         animate={{ 
//           paddingBottom: `${5 + (step * growthRate)}vh` 
//         }}
//         transition={{ duration: 1, ease: EASE }}
//       >
//         {content.map((item, i) => {
//           const isActive = i === step;
          
//           const isFuture = i > step;

//           return (
//             <motion.h1
//               key={i}
//               className={`text-white leading-[1.1] ${item.style}`}
//               initial={false}
//               animate={{
                
//                 opacity: isFuture ? 5 : (isActive ? 1 : 0.3),
//               }}
              
//               transition={{ duration: 0.3, ease: "easeOut" }}
//             >
//               {item.text}
//             </motion.h1>
//           );
//         })}
//       </motion.div>

//     </section>
//   );
// }



"use client";

import { motion } from "framer-motion";
import heroVideo from "../assets/videos/sec2.mp4";

const content = [
  { 
    text: "We are at the forefront of shaping a future where mobility is", 
    style: "text-[2.5rem] lg:text-[3.8rem] w-[90%] -translate-y-[-180%] -translate-x-[-30%]" 
  },
  { 
    text: "seamless,", 
    style: "text-[2.8rem] lg:text-[3.8rem] -translate-y-[-580%] mt-4 -translate-x-[-30%]" 
  },
  { 
    text: "efficient,", 
    style: "text-[2.5rem] lg:text-[3.8rem] -translate-y-[-590%] -translate-x-[-33%]" 
  },
  { 
    text: " & environmentally conscious", 
    style: "flex text-right text-[2.5rem] lg:text-[3.8rem]  w-20 -translate-y-[-200%] -translate-x-[-80%]" 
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
