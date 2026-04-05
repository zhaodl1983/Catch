"use client";

import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";

type MoodType = "normal" | "happy" | "sad" | "angry";

interface ConversationLine {
  from: "林冉" | "宇航" | "宇航的赛博回响";
  role: "sender" | "receiver";
  content: string;
  time: string;
}

const conversationAvatars = {
  sender: "/avatars/girlfriend-linran.png",
  receiver: "/avatars/boy.jpg",
} as const;

interface TimelineItem {
  id: string;
  mood: MoodType;
  moodLabel: string;
  moodIcon: string;
  date: string;
  time: string;
  summary: string;
  isActive?: boolean;
  conversation: ConversationLine[];
}

const timelineData: TimelineItem[] = [
  {
    id: "2026-04-06-0200",
    mood: "angry",
    moodLabel: "生气",
    moodIcon: "mood_bad",
    date: "2026.04.06",
    time: "02:00",
    summary: "哎，收到你的怒火啦，我已经把它们都锁进防爆箱。先去喝杯全糖波霸消消火。",
    conversation: [
      { from: "林冉", role: "sender", time: "02:00", content: "啊啊啊！这届甲方真的是绝了，需求改了十遍又改回来了！我现在只想吨吨吨一杯全糖波霸奶茶，把火压下去！气炸了！🤬" },
      { from: "宇航的赛博回响", role: "receiver", time: "02:00", content: "检测到极限情绪波动，我是宇航留存的精神切片，这里有稳稳的情感垫子，我先接住了。" },
      { from: "宇航", role: "receiver", time: "10:30", content: "宝，我刚开完懂王的会，算出你现在需要糖分。已经写个脚本帮把那个限量版盲盒抢到了。🎁" },
    ],
  },
  {
    id: "2026-04-04-1930",
    mood: "sad",
    moodLabel: "难过",
    moodIcon: "sentiment_sad",
    date: "2026.04.04",
    time: "19:30",
    summary: "哎，收到你的委屈啦，稳稳接住。他那边现在正傍晚，如果他在肯定会给你披件外套。",
    conversation: [
      { from: "林冉", role: "sender", time: "19:30", content: "刚加完班回家，北京下雨了，好冷。突然好想你，好想你做的黄焖鸡。这个城市太大了，有时候觉得自己好渺小啊。😔" },
      { from: "宇航的赛博回响", role: "receiver", time: "19:30", content: "哪怕相隔 9500 公里，我也能感受到你的失落。你的委屈我全都收下了，我抱不到你，但你可以抱抱那个大熊。" },
      { from: "宇航", role: "receiver", time: "23:00", content: "刚在硅谷睡醒看到消息，收到你的委屈啦。我现在正在为你复刻‘赛博黄焖鸡’，下个月回去给你做。🍗" },
    ],
  },
  {
    id: "2026-03-31-1000",
    mood: "normal",
    moodLabel: "普通",
    moodIcon: "sentiment_neutral",
    date: "2026.03.31",
    time: "10:00",
    summary: "收到这份深夜的碳水诱惑啦！帮你稳稳封存，等她明天早上醒来，让她也闻闻硅谷的可颂香气。",
    conversation: [
      { from: "宇航", role: "sender", time: "10:00", content: "刚去那家打烊最晚的面包店买了刚出炉的热可颂。闻着好香啊，冉冉，好想分你一个。🥐" },
      { from: "林冉", role: "receiver", time: "17:00", content: "宇航深夜的可颂我收到了，我也记得好好吃饭呀。你也去睡个懒觉吧，别总熬夜敲代码。🛌" },
    ],
  },
  {
    id: "2026-03-30-2230",
    mood: "happy",
    moodLabel: "开心",
    moodIcon: "sentiment_excited",
    date: "2026.03.30",
    time: "22:30",
    summary: "她说终于把最难的提案改完了，想听你夸一句。",
    isActive: true,
    conversation: [
      { from: "林冉", role: "sender", time: "22:30", content: "提案终稿终于过了，我现在只想听一句‘你超棒’。" },
      { from: "宇航的赛博回响", role: "receiver", time: "22:30", content: "就知道我的宝贝最优秀了！这份喜悦我已经妥善封存，等他一睁眼就能接收到。" },
      { from: "宇航", role: "receiver", time: "23:15", content: "你一直都超棒，今天更是 MVP。给你点赞！" },
      { from: "林冉", role: "sender", time: "23:20", content: "那我奖励自己一杯奶茶，也分你一半快乐。" },
      { from: "宇航", role: "receiver", time: "23:25", content: "成交，今天硅谷的清晨特别美，分享给你这份好心情。" },
    ],
  },
  {
    id: "2026-03-29-2012",
    mood: "normal",
    moodLabel: "普通",
    moodIcon: "sentiment_neutral",
    date: "2026.03.29",
    time: "20:12",
    summary: "下班地铁上同步今天琐事，约好周末一起吃火锅。",
    conversation: [
      { from: "林冉", role: "sender", time: "20:12", content: "今天开会开到脑袋发热，地铁人也好多。" },
      { from: "宇航", role: "receiver", time: "20:13", content: "先靠着车门闭眼两站，回家喝点热的。" },
      { from: "林冉", role: "sender", time: "20:15", content: "好，周末我们去吃上次那家火锅吧。" },
      { from: "宇航", role: "receiver", time: "20:16", content: "我来订位，你只负责带着好心情出现。" },
    ],
  },
  {
    id: "2026-03-28-2356",
    mood: "sad",
    moodLabel: "难过",
    moodIcon: "sentiment_sad",
    date: "2026.03.28",
    time: "23:56",
    summary: "她被需求临时推翻，情绪低落，你陪她复盘到深夜。",
    conversation: [
      { from: "林冉", role: "sender", time: "23:56", content: "刚改完又被推翻，我有点撑不住了。" },
      { from: "宇航", role: "receiver", time: "23:57", content: "先别怪自己，这不是你的问题，先深呼吸。" },
      { from: "林冉", role: "sender", time: "23:59", content: "我怕我明天又做不好。" },
      { from: "宇航", role: "receiver", time: "00:01", content: "我陪你拆成三步，我们一点点过，你不会一个人扛。" },
    ],
  },
  {
    id: "2026-03-27-1918",
    mood: "angry",
    moodLabel: "生气",
    moodIcon: "mood_bad",
    date: "2026.03.27",
    time: "19:18",
    summary: "因为误会短暂冷场，后来把话说开，情绪缓和。",
    conversation: [
      { from: "林冉", role: "sender", time: "19:18", content: "你今天一直没回，我真的有点生气。" },
      { from: "宇航", role: "receiver", time: "19:20", content: "抱歉，我在实验室开会手机静音，是我没提前说。" },
      { from: "林冉", role: "sender", time: "19:22", content: "我只是担心你，也怕自己被忽略。" },
      { from: "宇航", role: "receiver", time: "19:24", content: "明白了，以后我会先报平安。谢谢你愿意直说。" },
    ],
  },
  {
    id: "2026-03-15-travel",
    mood: "happy",
    moodLabel: "开心",
    moodIcon: "sentiment_excited",
    date: "2026.03.15",
    time: "14:00",
    summary: "真美好啊，这些甜蜜的记忆我已经妥善保管，随时可以重温。",
    conversation: [
      { from: "林冉", role: "sender", time: "14:00", content: "大理的天空太美了，Leica拍出来的照片根本不用调色。还有好吃的烤乳扇，你答应我下次带我去胡同‘考古’的。" },
      { from: "宇航", role: "receiver", time: "14:05", content: "成交，我带上Leica拍猫，你负责‘考古’。把无名小胡同的故事都找出来。" },
    ],
  },
];

function moodColor(mood: MoodType) {
  if (mood === "happy") return "text-yellow-300";
  if (mood === "sad") return "text-sky-300";
  if (mood === "angry") return "text-orange-300";
  return "text-white/75";
}

function moodTagColor(mood: MoodType) {
  if (mood === "happy") return "bg-yellow-300/15 text-yellow-200 border-yellow-200/30";
  if (mood === "sad") return "bg-sky-300/15 text-sky-200 border-sky-200/30";
  if (mood === "angry") return "bg-orange-300/15 text-orange-200 border-orange-200/30";
  return "bg-white/10 text-white/80 border-white/20";
}

function TimelineNode({
  item,
  mouseY,
  selected,
  onSelect,
  onHoverStart,
  onHoverEnd,
}: {
  item: TimelineItem;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  selected: boolean;
  onSelect: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseY, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
    return val - bounds.y - bounds.height / 2;
  });

  const scale = useTransform(distance, (d) => {
    const absDist = Math.abs(d);
    const normalized = Math.max(0, 1 - absDist / 120);
    return 1 + normalized * 0.9;
  });

  const x = useTransform(distance, (d) => {
    const absDist = Math.abs(d);
    const normalized = Math.max(0, 1 - absDist / 140);
    return -normalized * 16;
  });

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onSelect}
      onMouseEnter={onHoverStart}
      onFocus={onHoverStart}
      onMouseLeave={onHoverEnd}
      onBlur={onHoverEnd}
      className="group relative z-20 flex items-center gap-3 cursor-pointer"
      style={{ scale, x }}
      whileTap={{ scale: 0.95 }}
    >
      <span
        className={`${selected || item.isActive ? "text-xs font-medium text-white stardust-glow" : "text-[11px] text-white/35 group-hover:text-white/70"} transition-colors tracking-[0.2em]`}
      >
        {item.date.slice(5).replace(".", "/")}
      </span>

      {selected || item.isActive ? (
        <div className="relative flex items-center justify-center">
          <div className="absolute w-5 h-5 bg-primary/20 rounded-full animate-ping" />
          <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,1)]" />
        </div>
      ) : (
        <div className="w-2 h-2 bg-white/20 rounded-full group-hover:bg-white/40 transition-colors" />
      )}
    </motion.button>
  );
}

export function OrbitTimeline() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const mouseY = useMotionValue(Infinity);

  const selectedItem = timelineData.find((item) => item.id === selectedId) ?? null;
  const hoveredItem = timelineData.find((item) => item.id === hoveredId) ?? null;

  return (
    <>
      <motion.aside
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="fixed right-0 top-0 h-screen w-64 xl:w-80 hidden lg:flex flex-col items-end justify-center z-40 pointer-events-none"
      >
        <div
          className="h-[85vh] lg:h-full w-full flex flex-col items-center relative overflow-visible pointer-events-auto"
          style={{
            maskImage: "linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 8%, black 92%, transparent)",
          }}
          onMouseLeave={() => {
            mouseY.set(Infinity);
          }}
          onMouseMove={(e) => {
            mouseY.set(e.clientY);
          }}
        >
          <div className="absolute right-7 top-0 bottom-0 w-px bg-white/10 z-0 pointer-events-none" />

          <div className="relative z-10 flex flex-col justify-center min-h-full gap-9 xl:gap-11 py-12 items-end pr-7 xl:pr-11 w-full overflow-y-auto no-scrollbar scroll-smooth font-body">
            {timelineData.map((item) => (
              <TimelineNode
                key={item.id}
                item={item}
                mouseY={mouseY}
                selected={selectedId === item.id}
                onSelect={() => setSelectedId(item.id)}
                onHoverStart={() => setHoveredId(item.id)}
                onHoverEnd={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
              />
            ))}
          </div>

          <AnimatePresence>
            {hoveredItem ? (
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="absolute z-30 right-full mr-9 top-1/2 -translate-y-1/2 w-[480px] px-8 py-6 bg-white/[0.06] backdrop-blur-2xl border border-white/12 rounded-3xl shadow-2xl shadow-black/30"
              >
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined ${moodColor(hoveredItem.mood)} text-2xl`}>
                    {hoveredItem.moodIcon}
                  </span>
                  <span className="text-lg tracking-[0.25em] uppercase text-white/90 font-medium">{hoveredItem.moodLabel}</span>
                </div>
                <p className="mt-3 text-base text-white/65 tracking-[0.2em]">
                  {hoveredItem.date} {hoveredItem.time}
                </p>
                <p className="mt-4 text-lg md:text-xl text-white/85 leading-relaxed font-light">{hoveredItem.summary}</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </motion.aside>

      <AnimatePresence>
        {selectedItem ? (
          <>
            <motion.div
              className="hidden lg:block fixed inset-0 z-40 bg-[#070711]/55 backdrop-blur-[1px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
            />
            <motion.section
              initial={{ x: "100%", opacity: 0.85 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.85 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:flex fixed right-0 top-0 h-screen w-[min(70vw,1200px)] z-50 bg-surface-container-low/88 backdrop-blur-3xl border-l border-white/10 px-16 xl:px-24 py-20 flex-col"
            >
              <div className="flex items-start justify-between gap-8">
                <div>
                  <p className="text-lg md:text-xl tracking-[0.3em] font-light uppercase text-white/60 mb-2">上一次互动回忆</p>
                  <h3 className="mt-4 text-5xl md:text-7xl font-headline italic text-ethereal-lavender font-light tracking-wide">{selectedItem.date} {selectedItem.time}</h3>
                  <div className="mt-8 flex items-center gap-4">
                    <span className={`material-symbols-outlined text-4xl ${moodColor(selectedItem.mood)}`}>{selectedItem.moodIcon}</span>
                    <span
                      className={`text-xl px-6 py-2 rounded-full border tracking-[0.2em] ${moodTagColor(selectedItem.mood)} font-medium`}
                    >
                      {selectedItem.moodLabel}
                    </span>
                  </div>
                  <p className="mt-8 max-w-4xl text-xl md:text-2xl text-white/80 leading-[1.8] font-light">{selectedItem.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition cursor-pointer flex-shrink-0"
                >
                  <span className="material-symbols-outlined text-4xl">close</span>
                </button>
              </div>

              <div className="mt-12 h-[2px] bg-gradient-to-r from-white/0 via-white/20 to-white/0" />

              <div className="mt-8 flex-1 overflow-y-auto no-scrollbar space-y-5 pr-3">
                {selectedItem.conversation.map((line) => {
                  const isSender = line.role === "sender";
                  const avatarSrc = conversationAvatars[line.role];
                  return (
                    <div key={`${line.from}-${line.time}-${line.content.slice(0, 8)}`} className={`flex ${isSender ? "justify-start" : "justify-end"}`}>
                      <div className={`flex items-end gap-5 ${isSender ? "flex-row" : "flex-row-reverse"}`}>
                        <img
                          src={avatarSrc}
                          alt={line.from}
                          className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border border-white/20 shadow-[0_4px_16px_rgba(0,0,0,0.35)] shrink-0"
                        />
                        <div
                          className={`max-w-[85%] rounded-[2rem] px-8 py-6 border backdrop-blur-xl ${isSender
                              ? "bg-primary/10 border-primary/25 text-white/95"
                              : "bg-secondary/10 border-secondary/25 text-white/95"
                            }`}
                        >
                          <div className="flex items-center justify-between gap-6 text-sm md:text-base md:text-lg text-white/60 tracking-[0.15em] font-medium font-label">
                            <span>{line.from}</span>
                            <span>{line.time}</span>
                          </div>
                          <p className="mt-4 text-xl md:text-2xl leading-[1.8] font-light">{line.content}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
