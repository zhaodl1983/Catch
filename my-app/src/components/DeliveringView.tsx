"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface DeliveringViewProps {
  onComplete: () => void;
}

export function DeliveringView({ onComplete }: DeliveringViewProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 bg-surface-container-lowest overflow-hidden"
    >
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full bg-secondary-container"
          style={{ filter: "blur(80px)", opacity: 0.15 }}
          animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-[700px] h-[700px] rounded-full bg-primary-container"
          style={{ filter: "blur(80px)", opacity: 0.15 }}
          animate={{ scale: [1, 1.15, 1], x: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-secondary-container/10 via-transparent to-primary-container/15" />
      </div>

      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-10 py-11">
        <div className="text-3xl logo-serif uppercase tracking-[0.25em] text-ethereal-lavender opacity-80">Catch</div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary/60 scale-90">sync</span>
          <span className="text-sm uppercase tracking-[0.22em] text-primary/40 font-semibold">传输中</span>
        </div>
      </header>

      <main className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 md:px-6 py-28 md:py-32 overflow-y-auto no-scrollbar">
        <div className="relative w-full max-w-4xl flex flex-col items-center">
          <div className="relative w-full h-64 md:h-96 flex items-center justify-between px-6 sm:px-12 md:px-24">
            <motion.div className="relative" initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="w-16 h-16 md:w-28 md:h-28 rounded-full bg-secondary/15 flex items-center justify-center border border-secondary/20 backdrop-blur-3xl shadow-[0_0_60px_rgba(255,182,146,0.3)]">
                <span className="material-symbols-outlined text-secondary text-4xl md:text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  wb_sunny
                </span>
              </div>
              <div className="absolute -bottom-10 md:-bottom-14 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
                <p className="font-serif text-secondary text-base md:text-2xl italic tracking-wide">北京</p>
                <p className="hidden md:block text-xs font-label font-light text-secondary/60 tracking-wider mt-1.5">正在投递你的情感包裹</p>
              </div>
            </motion.div>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[55%] h-[1px] bg-gradient-to-r from-secondary/40 via-primary/30 to-primary/40 shadow-[0_0_15px_rgba(202,190,255,0.1)]">
              <motion.div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center" style={{ left: `${progress}%` }}>
                <div className="absolute bottom-full mb-2 md:mb-3 px-2.5 md:px-3.5 py-1 rounded-full bg-surface-container-low/40 backdrop-blur-3xl border border-white/10 shadow-2xl flex items-center justify-center">
                  <span className="text-xs md:text-sm font-label font-medium text-primary-fixed leading-none tracking-tighter">{progress}%</span>
                </div>
                <motion.div className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-primary flex items-center justify-center" style={{ boxShadow: "0 0 20px #cabeff" }} animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                </motion.div>
              </motion.div>
            </div>

            <motion.div className="relative" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }}>
              <div className="w-16 h-16 md:w-28 md:h-28 rounded-full bg-primary/15 flex items-center justify-center border border-primary/20 backdrop-blur-3xl shadow-[0_0_60px_rgba(202,190,255,0.4)]">
                <span className="material-symbols-outlined text-primary-fixed text-4xl md:text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  nights_stay
                </span>
              </div>
              <div className="absolute -bottom-10 md:-bottom-14 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
                <p className="font-serif text-primary-fixed text-base md:text-2xl italic tracking-wide">硅谷</p>
                <p className="hidden md:block text-xs font-label font-light text-primary-fixed/60 tracking-wider mt-1.5">正在接受你的情感包裹</p>
              </div>
            </motion.div>
          </div>

          <motion.div className="mt-12 md:mt-28 text-center" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
            <h1 className="font-headline italic text-2xl sm:text-3xl md:text-7xl text-primary-fixed tracking-tight opacity-90 mb-2 md:mb-4">
              正在将你的私语传向TA...
            </h1>
          </motion.div>
        </div>
      </main>
    </motion.div>
  );
}
