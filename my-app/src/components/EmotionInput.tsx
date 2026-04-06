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
      className="relative w-full max-w-5xl z-20 group mt-4 md:mt-12 -translate-y-10"
    >
      <div className="absolute -inset-40 nebula-glow blur-[140px] rounded-full pointer-events-none" />

      <div className="relative bg-white/[0.02] backdrop-blur-3xl rounded-[2rem] md:rounded-[3rem] border border-white/[0.06] p-4 md:p-6 shadow-2xl overflow-hidden transition-all duration-1000 group-hover:border-white/[0.12]">
        <div className="relative flex items-center">
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-transparent border-none focus:ring-0 text-2xl md:text-4xl font-headline font-extralight placeholder:text-white/15 text-on-surface h-20 md:h-24 outline-none pr-20 md:pr-28 pl-4 md:pl-8 leading-normal"
            placeholder="现在的你，感觉怎么样..."
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
          />

          <div className="absolute right-2 md:right-4">
            <div className="relative group/send cursor-pointer" onClick={handleSend}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 md:w-20 md:h-20 bg-[#7C5DFF] blur-2xl opacity-40 group-hover/send:opacity-80 transition-opacity duration-700" />
              <button
                className="relative z-10 w-14 h-14 md:w-20 md:h-20 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-md text-on-surface hover:scale-110 transition-transform duration-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                disabled={!content.trim()}
              >
                <span className="material-symbols-outlined text-2xl md:text-4xl" style={{ fontVariationSettings: '"FILL" 1' }}>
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
