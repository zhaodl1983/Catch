"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useAppStore, type AIVoucherRecommendation } from "@/store/appStore";
import { VoucherGenerator } from "./VoucherGenerator";
import { recommendVouchers, getDefaultVouchers } from "@/lib/ai-service";

interface OpenedPackageViewProps {
  onReply: (message: string) => void;
  emotionContent?: string;
}

export function OpenedPackageView({ onReply, emotionContent }: OpenedPackageViewProps) {
  const { aiPayload, profiles, markPackageRead } = useAppStore();
  const [showReply, setShowReply] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [showVoucher, setShowVoucher] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState<AIVoucherRecommendation[]>([]);
  const [selectedVoucher, setSelectedVoucher] = useState<AIVoucherRecommendation | null>(null);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(true);
  const [recommendError, setRecommendError] = useState<string | null>(null);

  // 标记为已读
  useEffect(() => {
    markPackageRead();
  }, [markPackageRead]);

  // 获取 AI 兑换券推荐
  useEffect(() => {
    async function fetchRecommendations() {
      if (!emotionContent) {
        setAiRecommendations(getDefaultVouchers());
        setIsLoadingRecommendations(false);
        return;
      }

      try {
        setIsLoadingRecommendations(true);
        setRecommendError(null);
        const girlfriendBio = profiles.girlfriend.bio;
        const recommendations = await recommendVouchers(emotionContent, girlfriendBio);
        setAiRecommendations(recommendations);
      } catch (error) {
        console.error("获取 AI 推荐失败:", error);
        setRecommendError("AI 推荐加载失败，使用默认模板");
        setAiRecommendations(getDefaultVouchers());
      } finally {
        setIsLoadingRecommendations(false);
      }
    }

    fetchRecommendations();
  }, [emotionContent, profiles.girlfriend.bio]);

  useEffect(() => {
    if (sent) {
      const timer = setTimeout(() => {
        // 构建包含兑换券的完整回复
        let fullMessage = replyMessage;
        if (selectedVoucher) {
          fullMessage += `\n\n---\n🎫 附上一张时空兑换券：\n【${selectedVoucher.title}】\n${selectedVoucher.subtitle}`;
        }
        onReply(fullMessage);
      }, 1300);
      return () => clearTimeout(timer);
    }
  }, [onReply, replyMessage, sent, selectedVoucher]);

  const handleSend = () => {
    if (!replyMessage.trim() && !selectedVoucher) return;
    setSent(true);
  };

  const handleVoucherSelect = (voucher: AIVoucherRecommendation) => {
    setSelectedVoucher(voucher);
  };

  const handleRemoveVoucher = () => {
    setSelectedVoucher(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 bg-[#050508] overflow-hidden"
    >
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* 顶部深渊幽蓝 */}
        <motion.div 
          className="absolute -top-[20%] -left-[10%] w-[1000px] h-[1000px] rounded-full" 
          style={{ filter: "blur(160px)", background: "#251B5A", opacity: 0.2 }} 
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }} 
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} 
        />
        {/* 底部暖调玫紫 */}
        <motion.div 
          className="absolute -bottom-[20%] -right-[10%] w-[800px] h-[800px] rounded-full" 
          style={{ filter: "blur(180px)", background: "#4A1846", opacity: 0.15 }} 
          animate={{ scale: [1, 1.3, 1], y: [0, -60, 0] }} 
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }} 
        />
        {/* 中心核心暗辉 */}
        <motion.div 
          className="absolute top-[20%] left-[30%] w-[600px] h-[600px] rounded-full" 
          style={{ filter: "blur(150px)", background: "#16285A", opacity: 0.15 }} 
          animate={{ scale: [1, 1.4, 1], opacity: [0.15, 0.25, 0.15] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} 
        />
        {/* 强力边缘暗角封边 (Vignette) 以保证居中内容的绝对高光 */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#030305_90%)]" />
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
            <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl lg:text-[6rem] leading-[1.3] text-on-surface px-4 md:px-12 tracking-tight italic font-light" style={{ textShadow: "0 0 60px rgba(124, 93, 255, 0.4), 0 0 120px rgba(124, 93, 255, 0.15)" }}>
              &ldquo;{emotionContent || "今天真的很累，但想到你也在努力，突然觉得世界又亮了一点。"}&rdquo;
            </h1>
            <div className="flex flex-col items-center gap-4 mt-6">
              <p className="text-on-surface-variant font-body text-sm md:text-xl tracking-[0.3em] md:tracking-[0.5em] uppercase opacity-50">来自 晨曦的远方</p>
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

            {/* 错误提示 */}
            {recommendError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-secondary/60 text-sm"
              >
                {recommendError}
              </motion.div>
            )}

            {/* 已选中的兑换券预览 */}
            {selectedVoucher ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative w-full max-w-2xl mx-auto"
              >
                <div className="bg-white/[0.06] backdrop-blur-3xl border border-primary/30 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-xl">
                  <div className="flex items-start gap-6">
                    <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-${selectedVoucher.color === 'quaternary' ? 'white/20' : selectedVoucher.color + '/30'} to-${selectedVoucher.color === 'quaternary' ? 'white/5' : selectedVoucher.color + '/5'} flex items-center justify-center flex-shrink-0`}>
                      <span className={`material-symbols-outlined text-3xl md:text-4xl ${selectedVoucher.color === 'quaternary' ? 'text-white/80' : 'text-' + selectedVoucher.color}`}>
                        {selectedVoucher.icon}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs tracking-wider">AI 推荐</span>
                      </div>
                      <h3 className="text-on-surface font-headline text-xl md:text-2xl font-medium tracking-wide truncate">{selectedVoucher.title}</h3>
                      <p className="text-on-surface-variant text-base opacity-70 truncate mt-1">{selectedVoucher.subtitle}</p>
                    </div>
                    <button
                      onClick={handleRemoveVoucher}
                      className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/40 hover:text-white/80 hover:border-white/40 transition-colors flex-shrink-0"
                    >
                      <span className="material-symbols-outlined text-xl">close</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.button
                onClick={() => setShowVoucher(true)}
                disabled={isLoadingRecommendations}
                className="group relative w-full max-w-2xl mx-auto overflow-hidden bg-white/[0.04] backdrop-blur-3xl border border-white/10 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] transition-all duration-700 hover:bg-white/[0.08] hover:border-primary/30 flex flex-col items-center gap-6 shadow-xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                whileHover={!isLoadingRecommendations ? { y: -8, scale: 1.02 } : {}}
                whileTap={!isLoadingRecommendations ? { scale: 0.96 } : {}}
              >
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 text-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-700 shadow-inner shadow-primary/20">
                  {isLoadingRecommendations ? (
                    <motion.span
                      className="material-symbols-outlined text-4xl md:text-6xl"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      progress_activity
                    </motion.span>
                  ) : (
                    <span className="material-symbols-outlined text-4xl md:text-6xl">redeem</span>
                  )}
                </div>
                <div className="text-center">
                  <h3 className="text-on-surface font-headline text-2xl md:text-3xl mb-3 font-medium tracking-wide">
                    {isLoadingRecommendations ? "AI 正在探索最优解..." : "附带时空约定"}
                  </h3>
                  <p className="text-on-surface-variant text-base md:text-lg opacity-60 tracking-wide font-light">
                    {isLoadingRecommendations ? "根据情绪分析生成中" : "用一张专属的兑换券，跨越异国时差"}
                  </p>
                </div>
                {!isLoadingRecommendations && (
                  <div className="flex items-center gap-2 mt-4 text-primary/70 text-sm md:text-base tracking-[0.2em] uppercase">
                    <span>开启推荐面板</span>
                    <span className="material-symbols-outlined text-xl">arrow_forward</span>
                  </div>
                )}
              </motion.button>
            )}
          </div>

          <div className="w-full flex flex-col items-center gap-6 md:gap-10">
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.div key="reply-button" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full flex flex-col items-center">
                  {!showReply ? (
                    <motion.button className="group relative overflow-hidden px-16 md:px-32 py-6 md:py-8 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-3xl transition-all duration-500 hover:bg-white/[0.1] hover:border-white/20 shadow-2xl cursor-pointer" onClick={() => setShowReply(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <span className="text-on-surface font-body text-xl md:text-3xl font-light tracking-[0.4em] uppercase">立即回响</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>
                  ) : (
                    <motion.div initial={{ opacity: 0, scale: 0.98, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="w-full max-w-5xl">
                      <div className="bg-white/[0.06] backdrop-blur-3xl border border-white/15 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-14 flex items-end gap-6 md:gap-10 shadow-inner">
                        <textarea
                          className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface text-2xl md:text-4xl placeholder:text-on-surface-variant/30 resize-none py-4 outline-none font-light leading-relaxed"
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
                        <motion.button className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-primary/80 flex items-center justify-center text-white hover:bg-primary transition-colors shadow-2xl shadow-primary/20 cursor-pointer flex-shrink-0" onClick={handleSend} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                          <span className="material-symbols-outlined text-4xl md:text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                            send
                          </span>
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div key="sent-message" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
                  <motion.div className="w-24 h-24 md:w-36 md:h-36 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8 border border-primary/20">
                    <motion.span className="material-symbols-outlined text-6xl md:text-[5rem] text-primary" style={{ fontVariationSettings: "'FILL' 1" }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}>
                      check_circle
                    </motion.span>
                  </motion.div>
                  <p className="text-primary font-body text-2xl md:text-4xl tracking-[0.2em] uppercase font-light">回响已跨越时区</p>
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
        aiRecommendations={aiRecommendations}
        isLoading={isLoadingRecommendations}
        onSelect={handleVoucherSelect}
        selectedVoucher={selectedVoucher}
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
