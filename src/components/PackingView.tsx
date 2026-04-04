"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useAppStore } from "@/store/appStore";
import type { AIPayload } from "@/store/appStore";
import { generateCyberBoyfriendReply, getDefaultCyberBoyfriendReply } from "@/lib/ai-service";

interface PackingViewProps {
  onComplete: () => void;
}

const tunnelScaleY = [0.82, 1.1, 0.9, 1.2, 0.78];

export function PackingView({ onComplete }: PackingViewProps) {
  const { emotionContent, setAIPayload } = useAppStore();
  const [isGenerating, setIsGenerating] = useState(true);
  const [generationStatus, setGenerationStatus] = useState("正在唤醒赛博分身...");

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    async function generateReply() {
      try {
        setIsGenerating(true);
        setGenerationStatus("正在唤醒赛博分身...");

        // 调用 AI 生成宇航的赛博分身回复
        const reply = await generateCyberBoyfriendReply(emotionContent);

        // 转换为 AIPayload 格式
        const payload: AIPayload = {
          instant_reply: reply.instant_reply,
          emotion_color: reply.emotion === "angry" ? "tired" : reply.emotion === "happy" ? "happy" : reply.emotion === "sad" ? "sad" : "purple",
          care_guide: reply.care_guide.map(guide => ({
            type: guide.type === "hug" ? "action" : guide.type,
            action: guide.type === "hug" ? "给个拥抱" : guide.type === "call" ? "打个电话" : guide.type === "text" ? "发条消息" : "行动起来",
            suggestion: guide.suggestion,
          })),
        };

        setAIPayload(payload);
        setGenerationStatus("赛博分身已生成回复");

        // 延迟 2 秒后完成，让用户看到状态更新
        timeout = setTimeout(onComplete, 2000);
      } catch (error) {
        console.error("生成赛博分身回复失败:", error);

        // 使用默认回复作为回退
        const defaultReply = getDefaultCyberBoyfriendReply(emotionContent);
        const payload: AIPayload = {
          instant_reply: defaultReply.instant_reply,
          emotion_color: defaultReply.emotion === "angry" ? "tired" : defaultReply.emotion === "happy" ? "happy" : defaultReply.emotion === "sad" ? "sad" : "purple",
          care_guide: defaultReply.care_guide.map(guide => ({
            type: guide.type === "hug" ? "action" : guide.type,
            action: guide.type === "hug" ? "给个拥抱" : guide.type === "call" ? "打个电话" : guide.type === "text" ? "发条消息" : "行动起来",
            suggestion: guide.suggestion,
          })),
        };

        setAIPayload(payload);
        setGenerationStatus("已使用默认回复");

        timeout = setTimeout(onComplete, 1500);
      } finally {
        setIsGenerating(false);
      }
    }

    generateReply();

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [emotionContent, onComplete, setAIPayload]);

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
          className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full"
          style={{ filter: "blur(120px)", background: "#7C5DFF", opacity: 0.15 }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.2, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-5%] right-[-5%] w-[500px] h-[500px] rounded-full"
          style={{ filter: "blur(120px)", background: "#ECAE7E", opacity: 0.12 }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.18, 0.12] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#13131b_80%)]" />
      </div>

      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-10 py-11">
        <div className="text-3xl logo-serif uppercase tracking-[0.25em] text-ethereal-lavender opacity-80">Catch</div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary/60 scale-90 animate-pulse">lock</span>
          <span className="text-sm uppercase tracking-[0.22em] text-primary/40 font-semibold">加密中</span>
        </div>
      </header>

      <main className="relative flex flex-col items-center justify-center h-full z-10 px-4 py-28 md:py-32 overflow-y-auto no-scrollbar" style={{ perspective: "1200px" }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex justify-center items-center">
          <div className="absolute inset-0 opacity-40">
            <motion.div className="absolute top-1/4 left-1/3 w-1 h-1 bg-primary rounded-full blur-[1px]" animate={{ y: [0, -20, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 3, repeat: Infinity }} />
            <motion.div className="absolute top-1/2 left-1/4 w-0.5 h-0.5 bg-secondary rounded-full blur-[1px]" animate={{ y: [0, -15, 0], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }} />
            <motion.div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-primary-fixed rounded-full blur-[2px]" animate={{ y: [0, -25, 0], opacity: [0.5, 1, 0.5] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }} />
            <motion.div className="absolute bottom-1/4 right-1/3 w-1 h-1 bg-secondary-fixed rounded-full blur-[1px]" animate={{ y: [0, -18, 0], opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 5, repeat: Infinity, delay: 2 }} />
          </div>

          <div className="absolute w-[420px] md:w-[800px] h-[760px] md:h-[1200px] flex justify-between opacity-20">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-[2px] h-[200%]"
                style={{
                  background: "linear-gradient(to bottom, transparent, #cabeff33, transparent)",
                  transform: `rotateX(75deg) translateZ(-100px) translateX(${(i - 2) * 40}px) scaleY(${tunnelScaleY[i]})`,
                }}
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>
        </div>

        <motion.div className="relative group" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="absolute inset-[-40px] border border-primary/5 rounded-full blur-xl" animate={{ scale: [1.1, 1.25, 1.1], opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />

          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[2.2rem] md:rounded-[3.2rem] backdrop-blur-3xl flex items-center justify-center border border-white/5 overflow-hidden" style={{ background: "radial-gradient(circle at 30% 30%, rgba(202, 190, 255, 0.2), rgba(255, 182, 146, 0.05))", boxShadow: "0 0 80px -10px rgba(202, 190, 255, 0.3)" }}>
            <div className="absolute inset-0">
              <motion.div className="absolute top-12 left-12 w-16 h-16 bg-primary/20 rounded-full blur-2xl" animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 5, repeat: Infinity }} />
              <motion.div className="absolute bottom-12 right-12 w-20 h-20 bg-secondary/20 rounded-full blur-2xl" animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.35, 0.2] }} transition={{ duration: 6, repeat: Infinity, delay: 1 }} />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-5">
              <motion.span className="material-symbols-outlined text-7xl md:text-9xl text-primary opacity-80" style={{ fontVariationSettings: "'FILL' 1" }} animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                favorite
              </motion.span>
              <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            </div>

            <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-gradient-to-br from-white/10 to-transparent opacity-30" />
          </div>

          <motion.div className="absolute inset-0 bg-primary/10 rounded-[3rem] blur-[60px]" animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>

        <motion.div className="mt-10 md:mt-16 text-center px-4 max-w-2xl" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
          <h1 className="font-headline font-light text-2xl md:text-4xl tracking-[0.14em] md:tracking-[0.2em] text-on-surface/90 leading-relaxed">
            正在打包你的情绪...
          </h1>
          <p className="mt-3 md:mt-6 font-headline font-light text-xs md:text-lg tracking-[0.24em] md:tracking-[0.34em] text-primary/40 uppercase">
            情感快递，穿越时空隧道
          </p>
          <motion.div
            className="mt-4 flex items-center justify-center gap-2 text-primary/60 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            {isGenerating && (
              <motion.span
                className="material-symbols-outlined text-base"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                progress_activity
              </motion.span>
            )}
            <span className="font-light tracking-wider">{generationStatus}</span>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-6 md:bottom-10 flex flex-col items-center gap-2 md:gap-4 opacity-40">
          <span className="font-label text-xs tracking-[0.3em] text-on-surface/60">深度潜入中</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </main>
    </motion.div>
  );
}
