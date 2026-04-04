"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 text-center mb-10 md:mb-16 space-y-7 md:space-y-12 max-w-6xl"
    >
      <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-calligraphy font-extralight tracking-[0.2em] md:tracking-ethereal stardust-glow text-ethereal-lavender leading-tight md:leading-[1.2]">
        宇宙很大
        <br />
        <span className="inline-block mt-2 md:mt-3">但这里只装得下</span>
        <br />
        <span className="inline-block mt-2 md:mt-3">你们俩</span>
      </h1>
      <p className="text-white/55 font-body font-light text-base md:text-xl tracking-[0.18em] md:tracking-breath max-w-4xl mx-auto line-height-relaxed opacity-65">
        等清晨的阳光，和懂你的人一起温柔拆开。
      </p>
    </motion.div>
  );
}
