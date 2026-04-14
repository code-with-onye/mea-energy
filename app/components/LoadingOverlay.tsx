"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";

export default function LoadingOverlay({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Phase 0: Initial blank
    // Phase 1: First cinematic text
    const t1 = setTimeout(() => setPhase(1), 400);
    // Phase 2: Second cinematic text
    const t2 = setTimeout(() => setPhase(2), 2600);
    // Phase 3: Logo reveal
    const t3 = setTimeout(() => setPhase(3), 5000);
    // Phase 4: Trigger exit animation
    const t4 = setTimeout(() => {
      setPhase(4);
      setTimeout(onComplete, 1200); // Wait for exit animation to complete before unmounting
    }, 7800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 4 && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center bg-[#050A07] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-100%",
            transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <div className="w-[40vw] h-[40vw] bg-[#2E6B4F] rounded-full blur-[120px]" />
          </div>

          <AnimatePresence mode="wait">
            {phase === 1 && (
              <motion.div
                key="text1"
                initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute text-center px-6"
              >
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-wide">
                  Empowering{" "}
                  <span className="font-medium text-[#2E6B4F]">Africa.</span>
                </h2>
              </motion.div>
            )}

            {phase === 2 && (
              <motion.div
                key="text2"
                initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute text-center px-6"
              >
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white tracking-wide">
                  Energising the{" "}
                  <span className="font-medium text-[#2E6B4F]">World.</span>
                </h2>
              </motion.div>
            )}

            {phase === 3 && (
              <motion.div
                key="logo"
                initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute flex flex-col items-center justify-center"
              >
                <Logo className="h-16 md:h-24 text-white" />
                <motion.div
                  className="mt-8 h-px bg-linear-to-r from-transparent via-[#2E6B4F] to-transparent"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "240px", opacity: 1 }}
                  transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
