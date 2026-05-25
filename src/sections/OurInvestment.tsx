// "use client";
// import { motion, AnimatePresence } from "framer-motion";
// import { useState } from "react";
// import b1 from "../assets/images/b1.jpg";
// import b2 from "../assets/images/b2.jpg";
// import b3 from "../assets/images/b3.jpg";

// const description =
//   "Lorem ipsum dolor sit amet consectetur. Augue lacus et lectus posuere iaculis pharetra lectus. Pulvinar mauris elementum sit placerat ultricies sit sem. Turpis et massa in augue tempus feugiat scelerisque.";

// const slides = [
//   { image: (b1 as any).src ?? b1, title: "Investment 1" },
//   { image: (b2 as any).src ?? b2, title: "Investment 2" },
//   { image: (b3 as any).src ?? b3, title: "Investment 3" },
// ];

// const DURATION = 1.8;
// const EASE = [0.9, 0.8, 0.8, 1.0] as const;

// export default function OurInvestment() {
//   const [[page, direction], setPage] = useState([0, 0]);
//   const index = ((page % slides.length) + slides.length) % slides.length;
//   const paginate = (dir: number) => setPage(([p]) => [p + dir, dir]);

//   return (
//     <section className="relative w-full h-screen overflow-hidden bg-black">

//       <AnimatePresence initial={false} custom={direction}>
//         {(() => {
//           const slide = slides[index];
//           return (
//             <motion.div
//               key={page}
//               custom={direction}
//               // ✅ zIndex moved to style — no TypeScript errors
//               style={{ zIndex: 2 }}
//               initial="enter"
//               animate="center"
//               exit="exit"
//               variants={{
//                 enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%" }),
//                 center: { x: "0%" },
//                 exit: (d: number) => ({ x: d < 0 ? "100%" : "-100%" }),
//               }}
//               transition={{ duration: DURATION, ease: EASE }}
//               className="absolute inset-0 w-full h-full will-change-transform"
//             >
//               <img
//                 src={slide.image as string}
//                 alt={slide.title}
//                 className="w-full h-full object-cover"
//               />
//               <div className="absolute inset-0 bg-black/45" />

//               <div className="absolute top-[12%] left-[4%] text-white max-w-[40%] z-10">
//                 <p className="text-3xl tracking-[0.2em] mb-6">
//                   Our Investments
//                 </p>
//                 <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-medium -translate-y-[-270%] leading-tight mb-4">
//                   {slide.title}
//                 </h1>
//                 <p className="text-lg leading-relaxed -translate-y-[-320%] opacity-90">
//                   {description}
//                 </p>
//               </div>
//             </motion.div>
//           );
//         })()}
//       </AnimatePresence>

//       {/* PROGRESS BARS */}
//       <div className="absolute z-20 flex gap-2 items-center"
//            style={{ bottom: "5%", left: "46%", marginTop: "8.5rem" }}>
//         {slides.map((_, i) => (
//           <div
//             key={i}
//             className="h-1 bg-white/20 overflow-hidden"
//             style={{
//               width: i === index ? "180px" : "30px",
//               transition: "width 0.6s ease",
//             }}
//           >
//             <motion.div
//               key={`bar-${i}-${page}`}
//               initial={{ width: "0%" }}
//               animate={{ width: i === index ? "100%" : "0%" }}
//               transition={{ duration: DURATION, ease: "easeInOut" }}
//               className="h-full bg-white rounded-full"
//             />
//           </div>
//         ))}
//       </div>

//       {/* CENTER + BUTTON */}
//       <div className="absolute right-[22%] top-1/2 -translate-y-1/2 z-30">
//         <button className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-lg border border-white/30  justify-center text-white text-4xl font-light hover:bg-white/40 transition-colors duration-300">
//           +
//         </button>
//       </div>

//       {/* ARROWS */}
//       <div className="absolute bottom-[5%] right-[4%] flex gap-3 z-30">
//         <button
//           onClick={() => paginate(-1)}
//           className="w-15 h-15 rounded-full border border-white text-white flex items-center justify-center text-lg hover:bg-[#505859] transition-all duration-300"
//         >
//           ←
//         </button>
//         <button
//           onClick={() => paginate(1)}
//           className="w-15 h-15 rounded-full border border-white text-white flex items-center justify-center text-lg hover:bg-[#505859] transition-all duration-300"
//         >
//           →
//         </button>
//       </div>

//     </section>
//   );
// }


"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import b1 from "../assets/images/b1.jpg";
import b2 from "../assets/images/b2.jpg";
import b3 from "../assets/images/b3.jpg";

const description =
  "Lorem ipsum dolor sit amet consectetur. Augue lacus et lectus posuere iaculis pharetra lectus. Pulvinar mauris elementum sit placerat ultricies sit sem. Turpis et massa in augue tempus feugiat scelerisque.";

const slides = [
  { 
    image: (b1 as any).src ?? b1, 
    title: "Investment 1",
    buttonPos: { top: "50%", right: "22%" } // Slide 1 position
  },
  { 
    image: (b2 as any).src ?? b2, 
    title: "Investment 2",
    buttonPos: { top: "30%", right: "15%" } // Slide 2 position
  },
  { 
    image: (b3 as any).src ?? b3, 
    title: "Investment 3",
    buttonPos: { top: "70%", right: "35%" } // Slide 3 position
  },
];

const DURATION = 0.9;
const EASE = "easeInOut";

export default function OurInvestment() {
  const [page, setPage] = useState(0);
  const index = ((page % slides.length) + slides.length) % slides.length;
  const paginate = (dir: number) => setPage((p) => p + dir);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black text-white">

      <AnimatePresence initial={false}>
        <motion.div
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION, ease: EASE }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={slides[index].image as string}
            alt={slides[index].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />

          <div className="absolute top-[12%] left-[4%] max-w-[40%] z-10">
            <p className="text-3xl tracking-[0.2em] mb-6">Our Investments</p>
            <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-medium -translate-y-[-270%] leading-tight mb-4">
              {slides[index].title}
            </h1>
            <p className="text-lg leading-relaxed -translate-y-[-320%] opacity-90">
              {description}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* PROGRESS BARS */}
      <div className="absolute z-20 flex gap-2 items-center" style={{ bottom: "5%", left: "46%" }}>
        {slides.map((_, i) => (
          <div
            key={i}
            className="h-1 bg-white/20 overflow-hidden"
            style={{
              width: i === index ? "180px" : "30px",
              transition: "width 0.9s ease",
            }}
          >
            <motion.div
              key={`bar-${i}-${page}`}
              initial={{ width: "0%" }}
              animate={{ width: i === index ? "100%" : "0%" }}
              transition={{ duration: DURATION, ease: "easeInOut" }}
              className="h-full bg-white rounded-full"
            />
          </div>
        ))}
      </div>

      {/* DYNAMIC POSITION BUTTON */}
      <motion.div 
        className="absolute z-30 -translate-y-1/2"
        // Animates to the coordinates defined in the slides array
        animate={{ 
          top: slides[index].buttonPos.top,
          right: slides[index].buttonPos.right 
        }}
        transition={{ duration: DURATION, ease: EASE }}
      >
        <button className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-lg border border-white/30 flex items-center justify-center text-4xl font-light hover:bg-white/40 transition-colors">
          +
        </button>
      </motion.div>

      <div className="absolute bottom-[5%] right-[4%] flex gap-3 z-30">
        <button onClick={() => paginate(-1)} className="w-15 h-15 rounded-full border border-white flex items-center justify-center hover:bg-[#505859] transition-all">←</button>
        <button onClick={() => paginate(1)} className="w-15 h-15 rounded-full border border-white flex items-center justify-center hover:bg-[#505859] transition-all">→</button>
      </div>
    </section>
  );
}
