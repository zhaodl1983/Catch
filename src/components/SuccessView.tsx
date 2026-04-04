"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/store/appStore";

interface SuccessViewProps {
  onReset: () => void;
}

export function SuccessView({ onReset }: SuccessViewProps) {
  const { aiPayload, profiles, currentRole } = useAppStore();
  const senderName = currentRole === "girlfriend" ? profiles.girlfriend.displayName : profiles.boyfriend.displayName;
  const receiverName = currentRole === "girlfriend" ? profiles.boyfriend.displayName : profiles.girlfriend.displayName;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 bg-surface-container-lowest overflow-hidden"
    >
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div
          className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-primary/20 rounded-full"
          style={{ filter: "blur(80px)", opacity: 0.25 }}
          animate={{ scale: [1, 1.1, 1], x: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-secondary/15 rounded-full"
          style={{ filter: "blur(80px)", opacity: 0.25 }}
          animate={{ scale: [1, 1.15, 1], x: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-10 py-11">
        <div className="text-3xl logo-serif uppercase tracking-[0.25em] text-ethereal-lavender opacity-80">Catch</div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary/60 scale-90">check_circle</span>
          <span className="text-sm uppercase tracking-[0.22em] text-primary/40 font-semibold">投递成功</span>
        </div>
      </header>

      <main className="relative z-10 h-full flex flex-col items-center justify-center px-4 md:px-6 py-28 md:py-32 overflow-y-auto no-scrollbar">
        <motion.div className="relative mb-8 md:mb-16" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="absolute inset-0 bg-primary/30 blur-[100px] rounded-full" animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div className="absolute inset-0 bg-secondary/20 blur-[60px] rounded-full" animate={{ opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 3, repeat: Infinity }} />

          <motion.div
            className="relative w-44 h-44 md:w-72 md:h-72 rounded-[2.2rem] md:rounded-[3.2rem] flex items-center justify-center border border-white/5 shadow-2xl overflow-hidden"
            style={{ background: "rgba(19, 19, 27, 0.4)", backdropFilter: "blur(40px)" }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <motion.span
                className="material-symbols-outlined text-8xl md:text-[11rem] text-primary"
                style={{ fontVariationSettings: "'FILL' 1", filter: "drop-shadow(0 0 20px rgba(202,190,255,0.8))" }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                favorite
              </motion.span>
              <motion.span className="material-symbols-outlined absolute -top-3 -right-3 md:-top-4 md:-right-4 text-secondary text-2xl md:text-4xl" animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity }}>
                auto_awesome
              </motion.span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="text-center space-y-4 md:space-y-7 max-w-3xl" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
          <h1 className="font-headline text-2xl md:text-6xl font-extralight tracking-[0.12em] md:tracking-[0.15em] text-on-surface leading-tight">
            你的情感包裹已成功投递
          </h1>
          <p className="font-body text-primary/60 text-sm md:text-2xl tracking-[0.14em] md:tracking-[0.2em] font-light">
            跨越时空的共鸣，已稳稳落入TA的心房。
          </p>
        </motion.div>

        {/* AI 赛博回响回复 */}
        {aiPayload?.instant_reply && (
          <motion.div
            className="mt-8 md:mt-12 max-w-2xl mx-auto px-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <div className="relative bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-10">
              {/* 装饰元素 */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-primary/30" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-primary/30" />

              {/* 头像和名称 */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-secondary/30 to-secondary/5 flex items-center justify-center border border-secondary/20">
                  <span className="material-symbols-outlined text-secondary text-lg md:text-xl">
                    auto_awesome
                  </span>
                </div>
                <div>
                  <p className="text-on-surface font-medium text-sm md:text-base">{receiverName}的赛博回响</p>
                  <p className="text-on-surface-variant text-xs opacity-50">刚刚</p>
                </div>
              </div>

              {/* 回复内容 */}
              <blockquote className="relative">
                <span className="absolute -top-2 -left-2 text-primary/20 text-4xl md:text-6xl font-serif">"</span>
                <p className="text-on-surface font-headline text-lg md:text-2xl leading-relaxed tracking-wide pl-4 md:pl-6 italic">
                  {aiPayload.instant_reply}
                </p>
                <span className="absolute -bottom-6 -right-2 text-primary/20 text-4xl md:text-6xl font-serif">"</span>
              </blockquote>

              {/* 底部装饰线 */}
              <div className="mt-6 pt-4 border-t border-white/5">
                <p className="text-on-surface-variant text-xs md:text-sm opacity-40 text-center">
                  当{receiverName}醒来时，会第一时间收到这份心意
                </p>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div className="mt-8 md:mt-20" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
          <motion.button
            onClick={onReset}
            className="group relative px-12 py-5 rounded-full overflow-hidden transition-all duration-700"
            style={{ background: "rgba(19, 19, 27, 0.4)", backdropFilter: "blur(40px)" }}
            whileHover={{ boxShadow: "0 0 40px rgba(202,190,255,0.15)" }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-center gap-3">
              <span className="text-primary-fixed-dim font-light tracking-[0.22em] text-sm md:text-base uppercase">晚安</span>
              <motion.span className="material-symbols-outlined text-primary/60 text-base" animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                arrow_forward
              </motion.span>
            </div>
          </motion.button>
        </motion.div>
      </main>

      <footer className="fixed bottom-12 w-full flex flex-col items-center gap-2 z-10 pointer-events-none">
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
        <div className="text-xs tracking-[0.5em] text-primary/20 uppercase">Interstellar Connection Verified</div>
      </footer>
    </motion.div>
  );
}
