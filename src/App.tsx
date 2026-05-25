


// "use client";

// import Hero from "./sections/Hero";
// import Future from "./sections/Future";
// import Lorem from "./sections/Lorem";
// import { useEffect, useState, useRef } from "react";

// export default function Page() {
//   const [section, setSection] = useState(0);
//   const [step, setStep] = useState(0);
//   const [loremStep, setLoremStep] = useState(0); // ← NEW
//   const [heroPlayed, setHeroPlayed] = useState(false);
//   const lock = useRef(false);

//   const handleNavigation = (direction: "down" | "up") => {
//     if (lock.current) return;
//     lock.current = true;

//     if (direction === "down") {
//       if (section === 0) {
//         if (!heroPlayed) {
//           setHeroPlayed(true);
//         } else {
//           setSection(1);
//           setStep(0);
//         }
//       } else if (section === 1) {
//         if (step < 3) {
//           setStep((prev) => prev + 1);
//         } else {
//           setSection(2);
//           setLoremStep(0); // reset when entering
//         }
//       } else if (section === 2) {
//         // ← steps inside Lorem: 0 → 1 → 2
//         setLoremStep((prev) => Math.min(prev + 1, 2));
//       }
//     }

//     else if (direction === "up") {
//       if (section === 2) {
//         if (loremStep > 0) {
//           setLoremStep((prev) => prev - 1); // reverse inside Lorem
//         } else {
//           setSection(1); // exit Lorem back to Future
//         }
//       } else if (section === 1) {
//         if (step > 0) {
//           setStep((prev) => prev - 1);
//         } else {
//           setSection(0);
//         }
//       } else if (section === 0 && heroPlayed) {
//         setHeroPlayed(false);
//       }
//     }

//     setTimeout(() => { lock.current = false; }, 1000);
//   };

//   useEffect(() => {
//     const handleKey = (e: KeyboardEvent) => {
//       if (e.key === "ArrowDown") handleNavigation("down");
//       if (e.key === "ArrowUp") handleNavigation("up");
//     };

//     const handleWheel = (e: WheelEvent) => {
//       if (Math.abs(e.deltaY) < 30) return;
//       handleNavigation(e.deltaY > 0 ? "down" : "up");
//     };

//     window.addEventListener("keydown", handleKey);
//     window.addEventListener("wheel", handleWheel);
//     return () => {
//       window.removeEventListener("keydown", handleKey);
//       window.removeEventListener("wheel", handleWheel);
//     };
//   }, [section, step, loremStep, heroPlayed]);

//   return (
//     <div className="h-screen w-screen overflow-hidden bg-black relative">
//       <div
//         className="absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.7,0,0.3,1)]"
//         style={{ transform: `translateY(-${section * 100}vh)` }}
//       >
//         <div className="h-screen w-full">
//           <Hero trigger={heroPlayed} setTrigger={setHeroPlayed} />
//         </div>
//         <div className="h-screen w-full">
//           <Future step={step} />
//         </div>
//         <div className="h-screen w-full">
//           <Lorem step={loremStep} /> {/* ← pass step */}
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import Hero from "./sections/Hero";
import Future from "./sections/Future";
import Lorem from "./sections/Lorem";
import OurInvestment from "./sections/OurInvestment";

import { useEffect, useState, useRef } from "react";

export default function Page() {
  const [section, setSection] = useState(0);
  const [step, setStep] = useState(0);
  const [loremStep, setLoremStep] = useState(0);
  const [investmentStep, setInvestmentStep] = useState(0);
  const [heroPlayed, setHeroPlayed] = useState(false);

  const lock = useRef(false);

  const handleNavigation = (direction: "down" | "up") => {
    if (lock.current) return;
    lock.current = true;

    if (direction === "down") {
      if (section === 0) {
        if (!heroPlayed) {
          setHeroPlayed(true);
        } else {
          setSection(1);
          setStep(0);
        }
      } 
      else if (section === 1) {
        if (step < 3) {
          setStep((prev) => prev + 1);
        } else {
          setSection(2);
          setLoremStep(0);
        }
      } 
      else if (section === 2) {
        if (loremStep < 2) {
          setLoremStep((prev) => prev + 1);
        } else {
          setSection(3);
          setInvestmentStep(0);
        }
      } 
      else if (section === 3) {
        setInvestmentStep((prev) => Math.min(prev + 1, 2));
      }
    }

    else if (direction === "up") {
      if (section === 3) {
        if (investmentStep > 0) {
          setInvestmentStep((prev) => prev - 1);
        } else {
          setSection(2);
        }
      } 
      else if (section === 2) {
        if (loremStep > 0) {
          setLoremStep((prev) => prev - 1);
        } else {
          setSection(1);
        }
      } 
      else if (section === 1) {
        if (step > 0) {
          setStep((prev) => prev - 1);
        } else {
          setSection(0);
        }
      } 
      else if (section === 0 && heroPlayed) {
        setHeroPlayed(false);
      }
    }

    setTimeout(() => {
      lock.current = false;
    }, 1000);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") handleNavigation("down");
      if (e.key === "ArrowUp") handleNavigation("up");
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 30) return;
      handleNavigation(e.deltaY > 0 ? "down" : "up");
    };

    window.addEventListener("keydown", handleKey);
    window.addEventListener("wheel", handleWheel);

    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [section, step, loremStep, investmentStep, heroPlayed]);

  return (
    <div className="h-screen w-screen overflow-hidden bg-black relative">
      <div
        className="absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.7,0,0.3,1)]"
        style={{ transform: `translateY(-${section * 100}vh)` }}
      >
        <div className="h-screen w-full">
          <Hero trigger={heroPlayed} setTrigger={setHeroPlayed} />
        </div>

        <div className="h-screen w-full">
          <Future step={step} />
        </div>

        <div className="h-screen w-full">
          <Lorem step={loremStep} />
        </div>

        <div className="h-screen w-full">
          <OurInvestment />
        </div>
      </div>
    </div>
  );
}