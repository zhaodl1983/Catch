"use client";

import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { useAppStore } from "@/store/appStore";

interface ReceivedPackageViewProps {
  onOpen: () => void;
}

export function ReceivedPackageView({ onOpen }: ReceivedPackageViewProps) {
  const { packageRead } = useAppStore();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 bg-surface overflow-hidden"
    >
      <Navigation />
      
      <main className="relative h-full flex flex-col items-center justify-center px-4 md:px-6 py-12 md:py-20 overflow-hidden">
        <BackgroundEffects />
        
        <motion.div className="relative z-10 w-52 h-52 md:w-[22rem] md:h-[22rem] flex items-center justify-center mb-10 md:mb-16" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
          <div className="absolute inset-4 bg-tertiary/10 blur-[60px] rounded-full" />

          <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <div className={`w-1.5 h-1.5 rounded-full ${packageRead ? "bg-white/20" : "bg-primary animate-pulse shadow-[0_0_8px_rgba(147,125,255,0.8)]"}`} />
            <span className={`text-[10px] uppercase tracking-[0.2em] font-medium ${packageRead ? "text-white/30" : "text-primary"}`}>
              {packageRead ? "已读" : "未读"}
            </span>
          </div>

          <motion.div
            className="relative w-44 h-44 md:w-[18rem] md:h-[18rem] backdrop-blur-2xl border border-white/10 shadow-[0_0_50px_rgba(202,190,255,0.3)] flex items-center justify-center cursor-pointer transition-all duration-1000 group"
            style={{
              background: "linear-gradient(135deg, rgba(202, 190, 255, 0.15) 0%, rgba(255, 182, 146, 0.1) 100%)",
              clipPath: "path('M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z')",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpen}
          >
            <div className="absolute inset-0 opacity-40 bg-gradient-to-tr from-primary/30 via-transparent to-secondary/30" />
            <motion.span className="material-symbols-outlined text-5xl md:text-8xl text-white/80" style={{ fontVariationSettings: "'FILL' 1", filter: "drop-shadow(0 0 20px rgba(255,255,255,0.6))" }} animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              {packageRead ? "drafts" : "mark_email_unread"}
            </motion.span>
          </motion.div>
        </motion.div>

        <motion.div className="relative z-10 text-center space-y-5 md:space-y-8 max-w-4xl" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-serif italic text-primary-fixed tracking-[0.08em] md:tracking-[0.12em] leading-tight drop-shadow-sm px-4">你有一封来自TA的情感包裹</h1>
          <p className="text-base md:text-2xl font-light text-on-surface-variant/80 tracking-[0.1em] md:tracking-[0.24em] px-6 leading-relaxed max-w-2xl mx-auto">静静漂流了整个夜晚，正等待着被你温柔拆开。</p>
        </motion.div>

        <motion.div className="relative z-10 mt-10 md:mt-20" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
          <motion.button
            onClick={onOpen}
            className="group relative px-14 py-5 rounded-full border border-tertiary-fixed/30 bg-white/5 backdrop-blur-xl transition-all duration-700 hover:bg-tertiary-fixed/10 hover:border-tertiary-fixed/60 shadow-2xl cursor-pointer"
            style={{ boxShadow: "0 0 30px rgba(233,196,0,0.1)" }}
            whileHover={{ boxShadow: "0 0 40px rgba(233,196,0,0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 text-tertiary-fixed font-light tracking-[0.28em] md:tracking-[0.36em] text-base md:text-xl">点击拆开</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-tertiary-fixed/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </motion.button>
        </motion.div>
      </main>
    </motion.div>
  );
}
