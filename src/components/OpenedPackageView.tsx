"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useAppStore } from "@/store/appStore";
import { VoucherGenerator } from "./VoucherGenerator";

interface OpenedPackageViewProps {
  onReply: (message: string) => void;
  emotionContent?: string;
}

export function OpenedPackageView({ onReply, emotionContent }: OpenedPackageViewProps) {
  const { aiPayload } = useAppStore();
  const [showReply, setShowReply] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [showVoucher, setShowVoucher] = useState(false);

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

      <main className="relative z-10 h-full flex flex-col items-center justify-center px-5 md:px-12 py-20 md:py-24 gap-12 md:gap-20 overflow-y-auto no-scrollbar">
        <motion.section 
          className="max-w-6xl w-full text-center" 
          initial={{ y: 30, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="space-y-6 md:space-y-12">
            <div className="flex justify-center">
              <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
            </div>
            <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.3] text-on-surface px-2 md:px-8 tracking-tight italic font-light" style={{ textShadow: "0 0 50px rgba(124, 93, 255, 0.4), 0 0 100px rgba(124, 93, 255, 0.15)" }}>
              &ldquo;{emotionContent || "今天真的很累，但想到你也在努力，突然觉得世界又亮了一点。"}&rdquo;
            </h1>
            <div className="flex flex-col items-center gap-2">
              <p className="text-on-surface-variant font-body text-xs md:text-base tracking-[0.24em] md:tracking-[0.4em] uppercase opacity-50">来自 晨曦的远方</p>
              <div className="w-12 h-[1px] bg-white/10" />
            </div>
          </div>
        </motion.section>

        <section className="w-full max-w-4xl space-y-10 md:space-y-16 flex flex-col items-center">
          {/* Voucher Section */}
          <div className="w-full space-y-6 md:space-y-10">
            <div className="flex items-center gap-4 md:gap-10 justify-center">
              <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-l from-white/20 to-transparent" />
              <h2 className="text-on-surface-variant font-body text-xs md:text-base tracking-[0.22em] md:tracking-[0.4em] uppercase opacity-40 font-medium">发送时空兑换券</h2>
              <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-r from-white/20 to-transparent" />
            </div>
            <motion.button
              onClick={() => setShowVoucher(true)}
              className="group relative w-full max-w-md mx-auto overflow-hidden bg-white/[0.04] backdrop-blur-3xl border border-white/10 p-6 md:p-10 rounded-2xl md:rounded-[2.4rem] transition-all duration-700 hover:bg-white/[0.08] hover:border-primary/30 flex flex-col items-center gap-4 md:gap-6 shadow-xl cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
            >
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 text-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-700 shadow-inner shadow-primary/20">
                <span className="material-symbols-outlined text-3xl md:text-5xl">redeem</span>
              </div>
              <div className="text-center">
                <h3 className="text-on-surface font-headline text-lg md:text-2xl mb-2 font-medium tracking-wide">生成兑换券</h3>
                <p className="text-on-surface-variant text-sm md:text-base opacity-50 tracking-wide font-light">一张跨越时空的约定，下次相见时兑现</p>
              </div>
              <div className="flex items-center gap-2 mt-2 text-primary/60 text-xs md:text-sm tracking-[0.15em]">
                <span>点击创建</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </div>
            </motion.button>
          </div>

          <div className="w-full flex flex-col items-center gap-6 md:gap-10">
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div key="reply-button" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full flex flex-col items-center">
                  {!showReply ? (
                    <motion.button className="group relative overflow-hidden px-12 md:px-24 py-4 md:py-6 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-3xl transition-all duration-500 hover:bg-white/[0.1] hover:border-white/20 shadow-2xl cursor-pointer" onClick={() => setShowReply(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <span className="text-on-surface font-body text-base md:text-xl font-light tracking-[0.3em] uppercase">立即回响</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>
                  ) : (
                    <motion.div initial={{ opacity: 0, scale: 0.98, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="w-full max-w-2xl">
                      <div className="bg-white/[0.06] backdrop-blur-3xl border border-white/15 rounded-[2rem] md:rounded-[3rem] p-5 md:p-8 flex items-end gap-4 md:gap-8 shadow-inner">
                        <textarea
                          className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface text-base md:text-2xl placeholder:text-on-surface-variant/30 resize-none py-2 outline-none font-light leading-relaxed"
                          placeholder="写下你的治愈话语..."
                          rows={1}
                          autoFocus
                          value={replyMessage}
                          onChange={(e) => {
                            setReplyMessage(e.target.value);
                            e.target.style.height = "auto";
                            e.target.style.height = e.target.scrollHeight + "px";
                          }}
                        />
                        <motion.button className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-primary/80 flex items-center justify-center text-white hover:bg-primary transition-colors shadow-2xl shadow-primary/20 cursor-pointer" onClick={handleSend} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <span className="material-symbols-outlined text-2xl md:text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                            send
                          </span>
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div key="sent-message" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
                  <motion.div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 border border-primary/20">
                    <motion.span className="material-symbols-outlined text-4xl md:text-6xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}>
                      check_circle
                    </motion.span>
                  </motion.div>
                  <p className="text-primary font-body text-lg md:text-2xl tracking-[0.2em] uppercase font-light">回响已跨越时区</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {aiPayload?.instant_reply ? (
            <div className="w-full max-w-4xl text-center text-primary/70 font-headline text-base md:text-xl italic tracking-wide">
              {aiPayload.instant_reply}
            </div>
          ) : null}
        </section>
      </main>

      {/* Voucher Generator Modal */}
      <VoucherGenerator
        isOpen={showVoucher}
        onClose={() => setShowVoucher(false)}
        emotionContent={emotionContent}
      />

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
