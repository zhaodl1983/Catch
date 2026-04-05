"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useAppStore } from "@/store/appStore";

export function EmotionInput() {
  const [content, setContent] = useState("");
  const { setEmotionContent, startEmotionFlow } = useAppStore();

  const handleSend = () => {
    if (content.trim()) {
      setEmotionContent(content);
      startEmotionFlow();
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-3xl z-20 group mt-2 md:mt-6"
    >
      <div className="absolute -inset-40 nebula-glow blur-[140px] rounded-full pointer-events-none" />

      <div className="relative bg-white/[0.02] backdrop-blur-3xl rounded-[1.7rem] md:rounded-[2.4rem] border border-white/[0.06] p-4 md:p-5 shadow-2xl overflow-hidden transition-all duration-1000 group-hover:border-white/[0.12]">
        <div className="relative">
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-transparent border-none focus:ring-0 text-lg md:text-2xl font-headline font-extralight placeholder:text-white/15 text-on-surface h-14 md:h-16 outline-none pr-16 md:pr-18"
            placeholder="现在的你，感觉怎么样..."
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
          />

          <div className="absolute right-1 md:right-1.5 bottom-1 md:bottom-1.5">
            <div className="relative group/send cursor-pointer" onClick={handleSend}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-[#7C5DFF] blur-2xl opacity-40 group-hover/send:opacity-80 transition-opacity duration-700" />
              <button
                className="relative z-10 w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-md text-on-surface hover:scale-110 transition-transform duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!content.trim()}
              >
                <span className="material-symbols-outlined text-lg md:text-xl" style={{ fontVariationSettings: '"FILL" 1' }}>
                  send
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
