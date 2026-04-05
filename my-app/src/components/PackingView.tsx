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

const AI_PROCESS_STEPS = [
  "正在连接 AI 情感大模型...",
  "正在解析情感包裹，提取核心脆弱点...",
  "正在生成宇航的赛博分身回应...",
  "包裹加密完成，即将通过隧道发送"
];

export function PackingView({ onComplete }: PackingViewProps) {
  const { emotionContent, setAIPayload } = useAppStore();
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    let isCancelled = false;

    async function processPacking() {
      // Step 0: 连接大模型
      setStepIndex(0);
      
      const apiPromise = generateCyberBoyfriendReply(emotionContent)
        .then(reply => ({ success: true, data: reply }))
        .catch(err => {
          console.error("生成赛博分身回复失败:", err);
          return { success: false, data: getDefaultCyberBoyfriendReply(emotionContent) };
        });

      // 强制第一步显示 1200ms
      await new Promise(r => setTimeout(r, 1200));
      if (isCancelled) return;

      // Step 1: 解析脆弱点
      setStepIndex(1);
      // 强制第二步显示 1400ms
      await new Promise(r => setTimeout(r, 1400));
      if (isCancelled) return;

      // Step 2: 生成宇航的赛博分身回应
      setStepIndex(2);
      
      const startTime = Date.now();
      const result = await apiPromise;
      const elapsedTime = Date.now() - startTime;
      
      // 强制第三步（生成结果）哪怕 API 回调特别快，也要优雅等待凑足 1600ms 视觉过渡时间
      if (elapsedTime < 1600) {
        await new Promise(r => setTimeout(r, 1600 - elapsedTime));
      }
      if (isCancelled) return;

      const reply = result.data;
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

      // Step 3: 加密完成即将发送
      setStepIndex(3);
      await new Promise(r => setTimeout(r, 1200));
      if (isCancelled) return;

      // 显示最后一步的“完成打勾”，滞空一瞬间后跳转
      setStepIndex(4);
      await new Promise(r => setTimeout(r, 600));
      if (isCancelled) return;

      onComplete();
    }

    processPacking();

    return () => {
      isCancelled = true;
    };
  }, [emotionContent, onComplete, setAIPayload]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 bg-surface-container-lowest overflow-hidden flex flex-col items-center"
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

      <main className="relative flex flex-col items-center justify-center h-full z-10 px-4 pt-16 pb-28 md:pb-32 overflow-y-auto no-scrollbar w-full max-w-4xl" style={{ perspective: "1200px" }}>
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

        <motion.div className="relative group mt-[-8vh]" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="absolute inset-[-40px] border border-primary/5 rounded-full blur-xl" animate={{ scale: [1.1, 1.25, 1.1], opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />

          <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-[2.2rem] md:rounded-[3.2rem] backdrop-blur-3xl flex items-center justify-center border border-white/5 overflow-hidden" style={{ background: "radial-gradient(circle at 30% 30%, rgba(202, 190, 255, 0.2), rgba(255, 182, 146, 0.05))", boxShadow: "0 0 80px -10px rgba(202, 190, 255, 0.3)" }}>
            <div className="absolute inset-0">
              <motion.div className="absolute top-12 left-12 w-16 h-16 bg-primary/20 rounded-full blur-2xl" animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 5, repeat: Infinity }} />
              <motion.div className="absolute bottom-12 right-12 w-20 h-20 bg-secondary/20 rounded-full blur-2xl" animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.35, 0.2] }} transition={{ duration: 6, repeat: Infinity, delay: 1 }} />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-5">
              <motion.span className="material-symbols-outlined text-6xl md:text-8xl text-primary opacity-80" style={{ fontVariationSettings: "'FILL' 1" }} animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
                favorite
              </motion.span>
              <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            </div>

            <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-gradient-to-br from-white/10 to-transparent opacity-30" />
          </div>

          <motion.div className="absolute inset-0 bg-primary/10 rounded-[3rem] blur-[60px]" animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>

        <motion.div className="mt-8 md:mt-12 text-center px-4 w-full" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
          <h1 className="font-headline font-light text-3xl md:text-5xl tracking-[0.14em] md:tracking-[0.2em] text-on-surface/90 leading-relaxed drop-shadow-lg">
            正在打包你的情绪...
          </h1>
          
          <div className="mt-10 md:mt-14 flex justify-center w-full min-h-[220px]">
            <div className="flex flex-col items-start gap-5 md:gap-7 text-left">
              {AI_PROCESS_STEPS.map((step, index) => {
                if (index > stepIndex) return null;
                const isCompleted = index < stepIndex;
                const isActive = index === stepIndex;

                return (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    className={`flex items-center gap-4 md:gap-5 font-mono text-base md:text-2xl tracking-[0.15em] ${
                      isCompleted ? "text-white/30" : "text-primary/95 font-medium drop-shadow-md"
                    }`}
                  >
                    <div className="w-8 md:w-10 flex justify-center">
                      {isCompleted ? (
                        <span className="material-symbols-outlined text-green-400/80 text-xl md:text-3xl">
                          check_circle
                        </span>
                      ) : (
                        <span className="w-3 h-3 md:w-5 md:h-5 bg-primary rounded-full animate-ping shadow-[0_0_15px_rgba(157,133,255,0.8)]" />
                      )}
                    </div>
                    <span className={isActive ? "animate-pulse" : ""}>
                      {step}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="absolute bottom-6 md:bottom-10 flex flex-col items-center gap-2 md:gap-4 opacity-40">
          <span className="font-label text-xs tracking-[0.3em] text-on-surface/60">深度潜入中</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </main>
    </motion.div>
  );
}
