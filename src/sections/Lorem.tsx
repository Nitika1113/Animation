
// "use client";

// import heroVideo from "../assets/videos/lorem.mp4";

// const stats = [
//   { value: "350", label: "Lorem ipsum dolor sit\namet consectetur." },
//   { value: "350", label: "Lorem ipsum dolor sit\namet consectetur." },
//   { value: "350", label: "Lorem ipsum dolor sit\namet consectetur." },
// ];

// export default function Lorem({ step }: { step: number }) {
//   return (
//     <section className="relative w-full h-screen overflow-hidden text-white font-sans">

//       {/* Background Video */}
//       <video
//         src={heroVideo}
//         autoPlay muted loop playsInline
//         className="absolute inset-0 w-full h-full object-cover"
//       />
//       <div className="absolute inset-0 bg-black/40" />

//       {/* MAIN LAYOUT */}
//       <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-20">

//         {/* Top block */}
//         <div
//           className={`
//             flex items-center w-full transition-transform duration-1200 ease-[cubic-bezier(0.25,0.1,0.25,1)]
//             ${step === 0 ? "translate-y-0" : step === 1 ? "-translate-y-12" : "-translate-y-20"}
//           `}
//         >
//           {/* LEFT TEXT */}
//           <div className="w-[55%] px-10">
//             <h1 className="text-[clamp(2rem,4vw,3.5rem)] text-white/70 leading-tight font-medium">
//               Lorem ipsum dolor sit amet consectetur.<br />
//               <span className="font-bold text-white">Augue lacus</span>
//             </h1>
//           </div>

//           {/* RIGHT CARD */}
//           <div className="w-[45%] flex justify-start">
//             <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 w-[85%] shadow-xl">
//               <p className="text-xl leading-relaxed opacity-90 mb-6">
//                 We are{" "}
//                 <span className="font-semibold">Emirates Mobility Company</span>,
//                 leaders in revolutionizing the mobility landscape.
//               </p>
//               <button className="flex items-center justify-between w-full bg-white/10 hover:bg-white/20 transition-colors px-5 py-3 rounded-full text-sm">
//                 <span>LEARN MORE</span>
//                 <span>→</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Stats row — Glides in from bottom */}
//         <div
//           className={`
//             absolute bottom-20 left-0 right-0 px-10 md:px-20 z-20
//             flex justify-between items-start w-full
//             transition-all duration-1200 ease-[cubic-bezier(0.25,0.1,0.25,1)]
//             ${step === 0 ? "translate-y-64 opacity-0" : "translate-y-0 opacity-100"}
//           `}
//         >
//           {stats.map((stat, i) => (
//             <div
//               key={i}
//               /* This wrapper handles the subtle growth (scale) when lit up */
//               className={`
//                 flex flex-col items-center text-center w-1/3 px-5 transition-transform duration-700
//                 ${step >= 2 ? "scale-110 -translate-y-3" : "scale-100 translate-y-0"}
//               `}
//             >

//               {/* Number and Plus Wrapper */}
//               <div className="flex items-start">
//                 <span
//                   className={`
//                     leading-none mr-1 transition-all duration-700 -translate-y-10 text-[clamp(4.5rem,2.5vw,1.5rem)]
//                     ${step >= 2 ? "text-white opacity-100" : "text-white opacity-50"}
//                   `}
//                 >
//                   +
//                 </span>

//                 <span
//                   className={`
//                     leading-none tracking-tighter font-medium font-sans transition-all duration-700
//                     text-[clamp(4rem,6vw,7rem)]
//                     ${step >= 2 ? "text-white opacity-100" : "text-white opacity-50"}
//                   `}
//                 >
//                   {stat.value}
//                 </span>
//               </div>

//               {/* Label */}
//               <p
//                 className={`
//                   text-lg font-medium leading-snug ml-20 mt-3 max-w-45 justify-center whitespace-pre-line transition-all duration-700
//                   ${step >= 2 ? "text-white/50 " : "text-white/40"}
//                 `}
//               >
//                 {stat.label}
//               </p>

//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }



// "use client";

// import heroVideo from "../assets/videos/lorem.mp4";

// const stats = [
//   { value: "350", label: "Lorem ipsum dolor sit\namet consectetur." },
//   { value: "350", label: "Lorem ipsum dolor sit\namet consectetur." },
//   { value: "350", label: "Lorem ipsum dolor sit\namet consectetur." },
// ];

// export default function Lorem({ step }: { step: number }) {
//   return (
//     <section className="relative w-full h-screen overflow-hidden text-white font-sans">

//       {/* Background Video */}
//       <video
//         src={heroVideo}
//         autoPlay
//         muted
//         loop
//         playsInline
//         className="absolute inset-0 w-full h-full object-cover"
//       />
//       <div className="absolute inset-0 bg-black/40" />

//       {/* MAIN LAYOUT */}
//       <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-20">

//         {/* Top block */}
//         <div
//           className={`
//             flex items-center w-full transition-transform duration-1200 ease-[cubic-bezier(0.25,0.1,0.25,1)]
//             ${step === 0 ? "translate-y-0" : step === 1 ? "-translate-y-12" : "-translate-y-20"}
//           `}
//         >
//           {/* LEFT TEXT */}
//           <div className="w-[55%] px-10">
//             <h1 className="text-[clamp(2rem,4vw,3.5rem)] text-white/70 leading-tight font-medium">
//               Lorem ipsum dolor sit amet consectetur.<br />
//               <span className="font-bold text-white">Augue lacus</span>
//             </h1>
//           </div>

//           {/* RIGHT CARD */}
//           <div className="w-[45%] flex justify-start">
//             <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 w-[85%] shadow-xl">
//               <p className="text-xl leading-relaxed opacity-90 mb-6">
//                 We are{" "}
//                 <span className="font-semibold">Emirates Mobility Company</span>,
//                 leaders in revolutionizing the mobility landscape.
//               </p>
//               <button className="flex items-center justify-between w-full bg-white/10 hover:bg-white/20 transition-colors px-5 py-3 rounded-full text-sm">
//                 <span>LEARN MORE</span>
//                 <span>→</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Stats row */}
//         <div
//           className={`
//             absolute bottom-20 left-0 right-0 px-10 md:px-20 z-20
//             flex justify-between items-start w-full
//           `}
//         >
//           {stats.map((stat, i) => (
//             <div
//               key={i}
//               className={`
//                 flex flex-col items-center text-center w-1/3 px-5
//                 transition-all duration-700 ease-out
//                 ${
//                   step >= 2
//                     ? "scale-110 -translate-y-3 opacity-100"
//                     : step === 1
//                     ? "translate-y-0 opacity-100"
//                     : "translate-y-64 opacity-0"
//                 }
//               `}
//               style={{
//                 transitionDelay: step === 1 ? `${i * 150}ms` : "0ms",
//               }}
//             >

//               {/* Number + Plus */}
//               <div className="flex items-start">
//                 <span
//                   className={`
//                     leading-none mr-1 transition-all duration-700 -translate-y-10
//                     text-[clamp(4.5rem,2.5vw,1.5rem)]
//                     ${step >= 2 ? "text-white opacity-100" : "text-white opacity-50"}
//                   `}
//                 >
//                   +
//                 </span>

//                 <span
//                   className={`
//                     leading-none tracking-tighter font-medium font-sans
//                     transition-all duration-700
//                     text-[clamp(4rem,6vw,7rem)]
//                     ${step >= 2 ? "text-white opacity-100" : "text-white opacity-50"}
//                   `}
//                 >
//                   {stat.value}
//                 </span>
//               </div>

//               {/* Label */}
//               <p
//                 className={`
//                   text-lg font-medium leading-snug ml-20 mt-3 max-w-45
//                   whitespace-pre-line transition-all duration-700
//                   ${step >= 2 ? "text-white/50" : "text-white/40"}
//                 `}
//               >
//                 {stat.label}
//               </p>

//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }


"use client";

import { useRef, useEffect } from "react";
import heroVideo from "../assets/videos/lorem.mp4";

const stats = [
  { value: "350", label: "Lorem ipsum dolor sit\namet consectetur." },
  { value: "350", label: "Lorem ipsum dolor sit\namet consectetur." },
  { value: "350", label: "Lorem ipsum dolor sit\namet consectetur." },
];

export default function Lorem({ step }: { step: number }) {
  // 1. Keep track of the previous step to detect direction
  const prevStep = useRef(step);

  useEffect(() => {
    prevStep.current = step;
  }, [step]);

  // 2. Only stagger if we are coming FROM 0 and going TO 1
  const isEnteringFromBottom = prevStep.current === 0 && step === 1;

  return (
    <section className="relative w-full h-screen overflow-hidden text-white font-sans">
      <video
        src={heroVideo}
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-20">
        <div
          className={`
            flex items-center w-full transition-transform duration-1200 ease-[cubic-bezier(0.25,0.1,0.25,1)]
            ${step === 0 ? "translate-y-0" : step === 1 ? "-translate-y-12" : "-translate-y-20"}
          `}
        >
          <div className="w-[55%] px-10">
            <h1 className="text-[clamp(2rem,4vw,3.5rem)] text-white/70 leading-tight font-medium">
              Lorem ipsum dolor sit amet consectetur.<br />
              <span className="font-bold text-white">Augue lacus</span>
            </h1>
          </div>

          <div className="w-[45%] flex justify-start">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 w-[85%] shadow-xl">
              <p className="text-xl leading-relaxed opacity-90 mb-6">
                We are <span className="font-semibold">Emirates Mobility Company</span>, leaders.
              </p>
              <button className="flex items-center justify-between w-full bg-white/10 hover:bg-white/20 transition-colors px-5 py-3 rounded-full text-sm">
                <span>LEARN MORE</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-20 left-0 right-0 px-10 md:px-20 z-20 flex justify-between items-start w-full">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`
                flex flex-col items-center text-center w-1/3 px-5
                transition-all duration-700 ease-out
                ${
                  step >= 2
                    ? "scale-110 -translate-y-3 opacity-100"
                    : step === 1
                    ? "translate-y-0 opacity-100"
                    : "translate-y-64 opacity-0"
                }
              `}
              style={{
                // 3. Precise logic: Only delay for the initial entrance
                transitionDelay: isEnteringFromBottom ? `${i * 150}ms` : "0ms",
              }}
            >
              <div className="flex items-start">
                <span className={`
                    leading-none mr-1 transition-all duration-700 -translate-y-10
                    text-[clamp(4.5rem,2.5vw,1.5rem)]
                    ${step >= 2 ? "text-white opacity-100" : "text-white opacity-50"}
                `}>+</span>

                <span className={`
                    leading-none tracking-tighter font-medium font-sans
                    transition-all duration-700
                    text-[clamp(4rem,6vw,7rem)]
                    ${step >= 2 ? "text-white opacity-100" : "text-white opacity-50"}
                `}>{stat.value}</span>
              </div>

              <p className={`
                  text-lg font-medium leading-snug ml-20 mt-3 max-w-45
                  whitespace-pre-line transition-all duration-700
                  ${step >= 2 ? "text-white/50" : "text-white/40"}
              `}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
