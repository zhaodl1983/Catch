"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useAppStore } from "@/store/appStore";

interface OpenedPackageViewProps {
  onReply: (message: string) => void;
  emotionContent?: string;
}

type GiftColor = "primary" | "secondary" | "tertiary";

const gifts: Array<{
  id: string;
  icon: string;
  title: string;
  description: string;
  color: GiftColor;
}> = [
  { id: "flowers", icon: "local_florist", title: "鲜花", description: "一束跨越屏幕的芬芳", color: "primary" },
  { id: "milktea", icon: "coffee", title: "奶茶", description: "恰到好处的5分甜", color: "secondary" },
  { id: "plushie", icon: "smart_toy", title: "玩偶", description: "一个可以依靠的软绵绵", color: "tertiary" },
];

function colorClass(color: GiftColor) {
  if (color === "primary") return "bg-primary/20 text-primary";
  if (color === "secondary") return "bg-secondary/20 text-secondary";
  return "bg-tertiary/20 text-tertiary";
}

export function OpenedPackageView({ onReply, emotionContent }: OpenedPackageViewProps) {
  const { aiPayload } = useAppStore();
  const [showReply, setShowReply] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (sent) {
      const timer = setTimeout(() => onReply(replyMessage), 1300);
      return () => clearTimeout(timer);
    }
  }, [onReply, replyMessage, sent]);

  const handleSend = () => {
    if (!replyMessage.trim()) return;
    setSent(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 bg-surface overflow-hidden"
    >
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div className="absolute -top-[10%] -left-[10%] w-[80%] h-[80%] bg-primary rounded-full" style={{ filter: "blur(140px)", opacity: 0.3 }} animate={{ scale: [1, 1.4], opacity: [0.3, 0.5] }} transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} />
        <motion.div className="absolute -bottom-[10%] -right-[10%] w-[70%] h-[70%] bg-secondary rounded-full" style={{ filter: "blur(140px)", opacity: 0.3 }} animate={{ scale: [1, 1.4], opacity: [0.3, 0.5] }} transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: -5 }} />
        <motion.div className="absolute top-[30%] left-[25%] w-[50%] h-[50%] bg-primary rounded-full opacity-20" style={{ filter: "blur(140px)" }} animate={{ scale: [1, 1.4], opacity: [0.2, 0.4] }} transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: -2 }} />
      </div>

      <main className="relative z-10 h-full grid grid-rows-[auto_auto_1fr] items-center px-5 md:px-8 pt-28 md:pt-36 pb-10 md:pb-14 gap-6 md:gap-10 overflow-y-auto no-scrollbar">
        <motion.section className="max-w-6xl w-full text-center" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <div className="space-y-4 md:space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
            </div>
            <h1 className="font-headline text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.28] text-on-surface px-2 md:px-4 tracking-tight italic font-medium" style={{ textShadow: "0 0 50px rgba(124, 93, 255, 0.5), 0 0 100px rgba(124, 93, 255, 0.2)" }}>
              &ldquo;{emotionContent || "今天真的很累，但想到你也在努力，突然觉得世界又亮了一点。"}&rdquo;
            </h1>
            <p className="text-on-surface-variant font-body text-xs md:text-base tracking-[0.24em] md:tracking-[0.4em] uppercase opacity-60">来自 晨曦的远方</p>
          </div>
        </motion.section>

        <section className="w-full max-w-6xl space-y-3 md:space-y-8 flex flex-col items-center">
          <div className="w-full flex flex-col items-center gap-3 md:gap-6">
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div key="reply-button" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="w-full flex flex-col items-center gap-3 md:gap-6">
                  {!showReply ? (
                    <motion.button className="group relative overflow-hidden px-10 md:px-20 py-4 md:py-6 rounded-full bg-white/[0.07] border border-white/20 backdrop-blur-3xl transition-all duration-500 hover:bg-white/[0.12] hover:scale-105 active:scale-95 shadow-2xl cursor-pointer" onClick={() => setShowReply(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <span className="text-on-surface font-body text-base md:text-xl font-medium tracking-[0.2em]">立即回复</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>
                  ) : (
                    <motion.div initial={{ opacity: 0, scale: 0.95, maxHeight: 0 }} animate={{ opacity: 1, scale: 1, maxHeight: 220 }} className="w-full max-w-2xl">
                      <div className="bg-white/[0.08] backdrop-blur-3xl border border-white/20 rounded-[1.8rem] md:rounded-[2.6rem] p-4 md:p-6 flex items-end gap-3 md:gap-6">
                        <textarea
                          className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface text-base md:text-xl placeholder:text-on-surface-variant/40 resize-none py-1 outline-none"
                          placeholder="写下你的治愈话语..."
                          rows={1}
                          value={replyMessage}
                          onChange={(e) => {
                            setReplyMessage(e.target.value);
                            e.target.style.height = "auto";
                            e.target.style.height = e.target.scrollHeight + "px";
                          }}
                        />
                        <motion.button className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg shadow-primary/30 cursor-pointer" onClick={handleSend} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <span className="material-symbols-outlined text-xl md:text-[30px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                            send
                          </span>
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div key="sent-message" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                  <motion.span className="material-symbols-outlined text-4xl md:text-6xl text-primary mb-2 md:mb-4" style={{ fontVariationSettings: "'FILL' 1" }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}>
                    check_circle
                  </motion.span>
                  <p className="text-on-surface-variant font-body text-base md:text-xl tracking-wider">回复已发送</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-full space-y-3 md:space-y-6">
            <div className="flex items-center gap-3 md:gap-8 justify-center">
              <div className="h-[1px] w-12 bg-white/20" />
              <h2 className="text-on-surface-variant font-body text-xs md:text-base tracking-[0.22em] md:tracking-[0.34em] uppercase opacity-60 font-semibold">赠送治愈礼物</h2>
              <div className="h-[1px] w-12 bg-white/20" />
            </div>
            <div className="grid grid-cols-3 gap-2 md:gap-6">
              {gifts.map((gift, index) => (
                <motion.button key={gift.id} className="group relative overflow-hidden bg-white/[0.04] backdrop-blur-3xl border border-white/10 p-3 md:p-7 rounded-2xl md:rounded-[2.2rem] transition-all duration-700 hover:bg-white/[0.1] hover:-translate-y-1 md:hover:-translate-y-3 flex flex-col items-center gap-2 md:gap-5 shadow-xl cursor-pointer" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }} whileHover={{ y: -8 }} whileTap={{ scale: 0.95 }}>
                  <div className={`${colorClass(gift.color)} w-12 h-12 md:w-[4.5rem] md:h-[4.5rem] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-700`}>
                    <span className="material-symbols-outlined text-2xl md:text-5xl">{gift.icon}</span>
                  </div>
                  <div className="text-center">
                    <h3 className="text-on-surface font-headline text-sm md:text-2xl mb-1 md:mb-2 font-semibold">{gift.title}</h3>
                    <p className="hidden md:block text-on-surface-variant text-sm opacity-70 tracking-wide">{gift.description}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {aiPayload?.instant_reply ? (
            <div className="w-full max-w-4xl text-center text-primary/70 font-headline text-base md:text-xl italic tracking-wide">
              {aiPayload.instant_reply}
            </div>
          ) : null}
        </section>
      </main>

      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <filter id="noiseFilter">
            <feTurbulence baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" type="fractalNoise" />
          </filter>
          <rect filter="url(#noiseFilter)" height="100%" width="100%" />
        </svg>
      </div>
    </motion.div>
  );
}
