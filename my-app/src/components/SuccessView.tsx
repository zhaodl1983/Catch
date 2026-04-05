"use client";

import { motion } from "framer-motion";
import { useAppStore } from "@/store/appStore";

interface SuccessViewProps {
  onReset: () => void;
}

export function SuccessView({ onReset }: SuccessViewProps) {
  const { aiPayload, profiles, currentRole } = useAppStore();
  const receiverRole = currentRole === "girlfriend" ? "boyfriend" : "girlfriend";
  const receiverProfile = profiles[receiverRole];
  const receiverName = receiverProfile.displayName;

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
        {/* AI 赛博回响回复 - 页面中心内容 */}
        {aiPayload?.instant_reply && (
          <motion.div
            className="max-w-5xl w-full mx-auto px-4 md:px-8 mb-8 md:mb-16"
            initial={{ y: 30, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative bg-white/[0.05] backdrop-blur-3xl border border-white/15 rounded-3xl md:rounded-[3.5rem] p-8 md:p-20 shadow-2xl shadow-primary/5">
              {/* 背景光效 */}
              <motion.div
                className="absolute -top-20 -left-20 w-40 h-40 bg-primary/20 rounded-full blur-[80px]"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -bottom-20 -right-20 w-40 h-40 bg-secondary/15 rounded-full blur-[80px]"
                animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />

              {/* 装饰元素 */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary/40" />
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary/40" />

              {/* 头像和名称 */}
              <div className="flex items-center gap-5 md:gap-7 mb-8 md:mb-12 relative z-10">
                <motion.div
                  className="w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden border border-secondary/30 shadow-lg shadow-secondary/10"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  {receiverProfile.avatarImage ? (
                    <img src={receiverProfile.avatarImage} alt={receiverName} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-secondary/40 to-secondary/10 flex items-center justify-center text-3xl md:text-5xl">
                      {receiverProfile.avatarEmoji}
                    </div>
                  )}
                </motion.div>
                <div>
                  <p className="text-on-surface font-medium text-xl md:text-3xl">{receiverName}的赛博回响</p>
                  <p className="text-on-surface-variant text-sm md:text-xl opacity-50 mt-1 md:mt-2">刚刚 · 来自硅谷</p>
                </div>
              </div>

              {/* 回复内容 */}
              <blockquote className="relative z-10 mb-6">
                <span className="absolute -top-6 -left-4 md:-top-10 md:-left-6 text-primary/30 text-7xl md:text-[8rem] font-serif leading-none">&quot;</span>
                <p className="text-on-surface font-headline text-3xl md:text-5xl leading-[1.6] tracking-wide pl-10 md:pl-16 pr-4 italic">
                  {aiPayload.instant_reply}
                </p>
                <span className="absolute -bottom-10 -right-4 md:-bottom-16 md:-right-6 text-primary/30 text-7xl md:text-[8rem] font-serif leading-none">&quot;</span>
              </blockquote>

              {/* 底部装饰线 */}
              <div className="mt-12 md:mt-16 pt-8 border-t border-white/10 relative z-10">
                <p className="text-on-surface-variant text-lg md:text-2xl opacity-60 text-center tracking-widest font-light">
                  当{receiverName}醒来时，会第一时间收到这份心意
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* 标题区域 - 带爱心装饰 */}
        <motion.div className="text-center space-y-4 md:space-y-6 max-w-4xl px-4" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
          <h1 className="font-headline text-2xl md:text-5xl font-extralight tracking-[0.1em] md:tracking-[0.15em] text-on-surface/80 leading-tight">
            你的情感包裹已成功投
            <span className="relative inline-block">
              递
            </span>
          </h1>
          <p className="font-body text-primary/50 text-base md:text-2xl tracking-[0.12em] md:tracking-[0.2em] font-light">
            跨越时空的共鸣，已稳稳落入TA的心房
          </p>
        </motion.div>

        <motion.div className="mt-8 md:mt-16" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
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
