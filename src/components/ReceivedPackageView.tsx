"use client";

import { motion } from "framer-motion";

interface ReceivedPackageViewProps {
  onOpen: () => void;
}

export function ReceivedPackageView({ onOpen }: ReceivedPackageViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 bg-surface overflow-hidden"
    >
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary" style={{ filter: "blur(80px)", opacity: 0.15 }} animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.2, 0.15] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full bg-secondary" style={{ filter: "blur(80px)", opacity: 0.15 }} animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.22, 0.15] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }} />
        <motion.div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-tertiary/20" style={{ filter: "blur(80px)", opacity: 0.15 }} animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
        <div className="absolute inset-0 stardust opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-container-lowest via-transparent to-surface-dim opacity-80" />
      </div>

      <header className="fixed top-0 w-full bg-slate-950/40 backdrop-blur-3xl z-50 flex justify-between items-center px-10 py-7 shadow-primary/10">
        <div className="flex items-center gap-8">
          <span className="text-3xl font-serif italic text-indigo-100 drop-shadow-[0_0_10px_rgba(202,190,255,0.5)]">Catch</span>
          <nav className="hidden md:flex gap-8">
            <span className="text-lg text-indigo-100 font-bold font-serif italic tracking-tight">恢复</span>
            <span className="text-lg text-indigo-300/60 font-serif italic tracking-tight">洞察</span>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <button className="material-symbols-outlined text-indigo-200 hover:bg-white/5 p-2.5 rounded-full transition-all duration-700 cursor-pointer">settings</button>
          <button className="material-symbols-outlined text-indigo-200 hover:bg-white/5 p-2.5 rounded-full transition-all duration-700 cursor-pointer">auto_awesome</button>
          <div className="h-10 w-10 rounded-full overflow-hidden ring-1 ring-primary/30 bg-gradient-to-br from-primary/30 to-surface-container" />
        </div>
      </header>

      <main className="relative z-10 h-full flex flex-col items-center justify-center px-4 md:px-6 pt-24 md:pt-28 pb-10 md:pb-14 overflow-y-auto no-scrollbar">
        <motion.div className="relative w-60 h-60 md:w-[26rem] md:h-[26rem] flex items-center justify-center mb-8 md:mb-14" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
          <div className="absolute inset-4 bg-tertiary/10 blur-[60px] rounded-full" />

          <motion.div
            className="relative w-52 h-52 md:w-[22rem] md:h-[22rem] backdrop-blur-2xl border border-white/10 shadow-[0_0_50px_rgba(202,190,255,0.3)] flex items-center justify-center cursor-pointer transition-all duration-1000 group"
            style={{
              background: "linear-gradient(135deg, rgba(202, 190, 255, 0.15) 0%, rgba(255, 182, 146, 0.1) 100%)",
              clipPath: "path('M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z')",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpen}
          >
            <div className="absolute inset-0 opacity-40 bg-gradient-to-tr from-primary/30 via-transparent to-secondary/30" />
            <motion.span className="material-symbols-outlined text-6xl md:text-9xl text-white/80" style={{ fontVariationSettings: "'FILL' 1", filter: "drop-shadow(0 0 20px rgba(255,255,255,0.6))" }} animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              mark_email_unread
            </motion.span>
          </motion.div>
        </motion.div>

        <motion.div className="text-center space-y-4 md:space-y-7 max-w-3xl" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-serif italic text-primary-fixed tracking-[0.08em] md:tracking-[0.1em] leading-tight drop-shadow-sm">你有一封来自TA的情感包裹</h1>
          <p className="text-base md:text-2xl font-light text-on-surface-variant/80 tracking-[0.1em] md:tracking-[0.22em] px-4 leading-relaxed">静静漂流了整个夜晚，正等待着被你温柔拆开。</p>
        </motion.div>

        <motion.div className="mt-6 md:mt-16" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
          <motion.button
            onClick={onOpen}
            className="group relative px-14 py-5 rounded-full border border-tertiary-fixed/30 bg-white/5 backdrop-blur-xl transition-all duration-700 hover:bg-tertiary-fixed/10 hover:border-tertiary-fixed/60"
            style={{ boxShadow: "0 0 30px rgba(233,196,0,0.1)" }}
            whileHover={{ boxShadow: "0 0 40px rgba(233,196,0,0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 text-tertiary-fixed font-light tracking-[0.28em] md:tracking-[0.36em] text-base md:text-xl">点击拆开</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-tertiary-fixed/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </motion.button>
        </motion.div>
      </main>

      <div className="fixed bottom-4 md:bottom-12 left-1/2 -translate-x-1/2 w-full max-w-screen-xl px-5 md:px-12 flex justify-between items-end pointer-events-none opacity-40">
        <div className="text-sm font-serif italic tracking-[0.2em] text-indigo-300/40">EST. 2024</div>
        <div className="flex gap-4">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-outline-variant/30" />
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-outline-variant/30" />
        </div>
        <div className="text-sm font-serif italic tracking-[0.2em] text-indigo-300/40">SOUL SANCTUARY</div>
      </div>

      <style jsx>{`
        .stardust {
          background-image: radial-gradient(circle, white 1px, transparent 1px);
          background-size: 100px 100px;
        }
      `}</style>
    </motion.div>
  );
}
