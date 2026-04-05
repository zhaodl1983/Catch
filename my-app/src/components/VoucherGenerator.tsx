"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useAppStore, type AIVoucherRecommendation } from "@/store/appStore";

interface VoucherGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  emotionContent?: string;
  aiRecommendations?: AIVoucherRecommendation[];
  isLoading?: boolean;
  onSelect?: (voucher: AIVoucherRecommendation) => void;
  selectedVoucher?: AIVoucherRecommendation | null;
}

type VoucherType = "luosifen" | "hotpot" | "movie" | "custom";

interface VoucherTemplate {
  id: VoucherType;
  icon: string;
  title: string;
  subtitle: string;
  stampText: string;
  color: "primary" | "secondary" | "tertiary" | "quaternary";
}

const voucherTemplates: VoucherTemplate[] = [
  {
    id: "luosifen",
    icon: "ramen_dining",
    title: "螺蛳粉时空兑换券",
    subtitle: "双份腐竹，加辣不加酸笋",
    stampText: "已盖章生效",
    color: "secondary",
  },
  {
    id: "hotpot",
    icon: "soup_kitchen",
    title: "火锅治愈券",
    subtitle: "毛肚鸭肠不限量",
    stampText: "立即生效",
    color: "primary",
  },
  {
    id: "movie",
    icon: "movie",
    title: "电影约会券",
    subtitle: "你选片，我买票",
    stampText: "长期有效",
    color: "tertiary",
  },
  {
    id: "custom",
    icon: "redeem",
    title: "自定义承诺券",
    subtitle: "写下你的专属约定",
    stampText: "待填写",
    color: "quaternary",
  },
];

// AI 推荐标签组件
function AIRecommendedBadge() {
  return (
    <div className="absolute -top-3 -right-3 px-4 py-1 rounded-full bg-primary/30 border border-primary/40 text-xs md:text-sm text-primary font-medium tracking-wider shadow-lg">
      AI 推荐
    </div>
  );
}

function colorClass(color: string) {
  if (color === "primary") return "from-primary/30 to-primary/5 text-primary";
  if (color === "secondary") return "from-secondary/30 to-secondary/5 text-secondary";
  if (color === "tertiary") return "from-tertiary/30 to-tertiary/5 text-tertiary";
  return "from-white/20 to-white/5 text-white/90";
}

function borderColorClass(color: string) {
  if (color === "primary") return "border-primary/30";
  if (color === "secondary") return "border-secondary/30";
  if (color === "tertiary") return "border-tertiary/30";
  return "border-white/20";
}

export function VoucherGenerator({
  isOpen,
  onClose,
  emotionContent,
  aiRecommendations,
  isLoading,
  onSelect,
  selectedVoucher: externalSelectedVoucher,
}: VoucherGeneratorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<VoucherTemplate | null>(null);
  const [customContent, setCustomContent] = useState("");
  const [generated, setGenerated] = useState(false);
  const [stampAnimating, setStampAnimating] = useState(false);
  const { profiles, currentRole } = useAppStore();

  const senderName = currentRole === "boyfriend" ? profiles.boyfriend.displayName : profiles.girlfriend.displayName;
  const receiverName = currentRole === "boyfriend" ? profiles.girlfriend.displayName : profiles.boyfriend.displayName;

  // 使用 AI 推荐或默认模板
  const displayVouchers = aiRecommendations || voucherTemplates.map(t => ({
    ...t,
    reasoning: "",
  }));

  const isAIRecommended = !!aiRecommendations;

  const handleGenerate = () => {
    setStampAnimating(true);
    setTimeout(() => {
      setGenerated(true);
      setStampAnimating(false);
    }, 800);
  };

  const handleClose = () => {
    setSelectedTemplate(null);
    setCustomContent("");
    setGenerated(false);
    onClose();
  };

  const handleSelectVoucher = (voucher: AIVoucherRecommendation | VoucherTemplate) => {
    // 如果是 AI 推荐模式且有 onSelect 回调，直接返回选中的 voucher
    if (onSelect && isAIRecommended) {
      onSelect(voucher as AIVoucherRecommendation);
      handleClose();
      return;
    }
    // 否则使用传统模式（盖章生效）
    setSelectedTemplate(voucher as VoucherTemplate);
  };

  const handleConfirmCustomVoucher = () => {
    if (selectedTemplate?.id === "custom" && customContent.trim() && onSelect) {
      const customVoucher: AIVoucherRecommendation = {
        id: "custom",
        icon: "redeem",
        title: customContent.slice(0, 12),
        subtitle: customContent,
        stampText: "已生效",
        color: "quaternary",
        reasoning: "专属自定义约定",
      };
      onSelect(customVoucher);
      handleClose();
    }
  };

  const currentVoucher = externalSelectedVoucher
    ? { ...externalSelectedVoucher, stampText: "已生效" }
    : selectedTemplate || voucherTemplates[0];
  const displayTitle = selectedTemplate?.id === "custom" && customContent ? customContent.slice(0, 12) : currentVoucher.title;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-[#070711]/80 backdrop-blur-md"
            onClick={handleClose}
          />

          {/* Main Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto no-scrollbar"
          >
            {/* Glass Card */}
            <div className="relative bg-surface-container-low/60 backdrop-blur-3xl border border-white/10 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-black/40">
              {/* Header */}
              <div className="flex items-center justify-between mb-10 md:mb-16">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-4xl md:text-5xl">
                    redeem
                  </span>
                  <h2 className="text-on-surface font-headline text-3xl md:text-5xl tracking-[0.1em]">
                    时空兑换券
                  </h2>
                </div>
                <button
                  onClick={handleClose}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>

              {!generated ? (
                <div className="space-y-8 md:space-y-12">
                  {/* Template Selection */}
                  <div className="space-y-6">
                    {isAIRecommended && (
                      <div className="flex items-center gap-3 px-2">
                        <span className="material-symbols-outlined text-primary text-xl md:text-2xl">auto_awesome</span>
                        <span className="text-primary/80 text-lg md:text-xl font-medium tracking-[0.15em]">AI 根据她的情绪和爱好为你推荐</span>
                      </div>
                    )}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                      {isLoading ? (
                        // Loading skeleton
                        Array.from({ length: 4 }).map((_, index) => (
                          <motion.div
                            key={`skeleton-${index}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05, duration: 0.5 }}
                            className="p-6 md:p-8 rounded-[2rem] border border-white/10 bg-white/[0.03]"
                          >
                            <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-white/5 animate-pulse mb-6" />
                            <div className="h-6 bg-white/5 animate-pulse rounded mb-4" />
                            <div className="h-4 bg-white/5 animate-pulse rounded w-3/4" />
                          </motion.div>
                        ))
                      ) : (
                        displayVouchers.map((voucher, index) => (
                          <motion.button
                            key={voucher.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05, duration: 0.5 }}
                            onClick={() => handleSelectVoucher(voucher)}
                            className={`group relative p-6 md:p-8 rounded-[2rem] border transition-all duration-500 text-left ${
                              (externalSelectedVoucher?.id === voucher.id || selectedTemplate?.id === voucher.id)
                                ? `bg-white/[0.08] ${borderColorClass(voucher.color)} shadow-lg`
                                : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/20"
                            }`}
                          >
                            {isAIRecommended && 'reasoning' in voucher && voucher.reasoning && (
                              <AIRecommendedBadge />
                            )}
                            <div className={`w-14 h-14 md:w-20 md:h-20 rounded-full bg-gradient-to-br ${colorClass(voucher.color)} flex items-center justify-center mb-5`}>
                              <span className="material-symbols-outlined text-2xl md:text-4xl">
                                {voucher.icon}
                              </span>
                            </div>
                            <h3 className="text-on-surface text-lg md:text-2xl font-medium tracking-wide mb-2 leading-tight">
                              {voucher.title}
                            </h3>
                            <p className="text-on-surface-variant text-sm md:text-base opacity-70 leading-relaxed">
                              {voucher.subtitle}
                            </p>
                            {isAIRecommended && 'reasoning' in voucher && voucher.reasoning && (
                              <p className="mt-4 text-primary/60 text-xs md:text-sm italic">
                                {voucher.reasoning}
                              </p>
                            )}
                          </motion.button>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Custom Input (if custom selected in AI mode) */}
                  {isAIRecommended && selectedTemplate?.id === "custom" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="space-y-4"
                    >
                      <textarea
                        value={customContent}
                        onChange={(e) => setCustomContent(e.target.value)}
                        placeholder="写下你的专属承诺..."
                        className="w-full bg-white/[0.04] border border-white/15 rounded-[2rem] p-6 md:p-8 text-on-surface text-lg md:text-2xl placeholder:text-on-surface-variant/40 resize-none outline-none focus:border-primary/50 transition-colors"
                        rows={3}
                      />
                      <div className="flex justify-center mt-6">
                        <motion.button
                          onClick={handleConfirmCustomVoucher}
                          disabled={!customContent.trim()}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="px-10 py-4 rounded-full bg-primary/20 border border-primary/30 text-primary text-base tracking-wider uppercase hover:bg-primary/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          确认选择
                        </motion.button>
                      </div>
                    </motion.div>
                  )}

                  {/* Preview Card - only show in traditional mode */}
                  {!isAIRecommended && (
                    <div className="flex justify-center">
                      <VoucherCard
                        title={displayTitle}
                        subtitle={currentVoucher.subtitle}
                        stampText={currentVoucher.stampText}
                        color={currentVoucher.color}
                        senderName={senderName}
                        receiverName={receiverName}
                        stampAnimating={stampAnimating}
                        isPreview
                      />
                    </div>
                  )}

                  {/* Generate Button - only show in traditional mode */}
                  {!isAIRecommended && (
                    <div className="flex justify-center">
                      <motion.button
                        onClick={handleGenerate}
                        disabled={!selectedTemplate || (selectedTemplate.id === "custom" && !customContent.trim())}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="group relative px-12 md:px-20 py-4 md:py-5 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:bg-primary/30 hover:shadow-[0_0_40px_rgba(124,93,255,0.2)] disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <div className="relative flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary text-xl">
                            verified
                          </span>
                          <span className="text-primary font-body text-base md:text-lg tracking-[0.2em] uppercase">
                            盖章生效
                          </span>
                        </div>
                      </motion.button>
                    </div>
                  )}
                </div>
              ) : (
                /* Generated Success View */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8 md:space-y-12"
                >
                  <div className="flex justify-center">
                    <VoucherCard
                      title={displayTitle}
                      subtitle={currentVoucher.subtitle}
                      stampText="已生效"
                      color={currentVoucher.color}
                      senderName={senderName}
                      receiverName={receiverName}
                      stampAnimating={false}
                      isPreview={false}
                    />
                  </div>

                  <div className="text-center space-y-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto border border-primary/30"
                    >
                      <span className="material-symbols-outlined text-3xl md:text-4xl text-primary">
                        check
                      </span>
                    </motion.div>
                    <p className="text-on-surface-variant font-body text-sm md:text-base tracking-[0.15em]">
                      兑换券已发送至 {receiverName} 的时空信箱
                    </p>
                  </div>

                  <div className="flex justify-center gap-4">
                    <motion.button
                      onClick={handleClose}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-10 md:px-14 py-3 md:py-4 rounded-full bg-white/[0.05] border border-white/15 text-on-surface font-body text-sm md:text-base tracking-[0.15em] uppercase hover:bg-white/[0.1] transition-colors"
                    >
                      完成
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Voucher Card Component */
interface VoucherCardProps {
  title: string;
  subtitle: string;
  stampText: string;
  color: string;
  senderName: string;
  receiverName: string;
  stampAnimating: boolean;
  isPreview: boolean;
}

function VoucherCard({
  title,
  subtitle,
  stampText,
  color,
  senderName,
  receiverName,
  stampAnimating,
  isPreview,
}: VoucherCardProps) {
  const currentDate = new Date().toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      className={`relative w-full max-w-md aspect-[1.6/1] rounded-2xl md:rounded-3xl overflow-hidden ${
        isPreview ? "opacity-80" : ""
      }`}
      style={{
        background: "linear-gradient(135deg, rgba(202,190,255,0.1) 0%, rgba(255,182,146,0.05) 50%, rgba(219,196,142,0.1) 100%)",
        border: "1px solid rgba(255,255,255,0.15)",
      }}
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-32 h-32 md:w-48 md:h-48 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 md:w-40 md:h-40 bg-secondary/10 rounded-full blur-3xl" />

      {/* Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-5 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary/60 text-lg">schedule</span>
              <span className="text-white/40 text-xs tracking-[0.2em] uppercase">Future Promise</span>
            </div>
            <h3 className="text-on-surface font-headline text-lg md:text-2xl tracking-wide">
              {title}
            </h3>
          </div>
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-primary/20 to-transparent flex items-center justify-center border border-primary/20">
            <span className="material-symbols-outlined text-primary text-xl md:text-2xl">redeem</span>
          </div>
        </div>

        {/* Middle */}
        <div className="space-y-2">
          <p className="text-on-surface-variant text-sm md:text-base opacity-70">
            {subtitle}
          </p>
          <div className="flex items-center gap-2 text-xs text-white/40">
            <span>凭此券，{senderName} 欠 {receiverName} 一次约定</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <p className="text-white/30 text-[10px] md:text-xs tracking-[0.15em]">
              签发日期 · {currentDate}
            </p>
            <p className="text-white/30 text-[10px] md:text-xs tracking-[0.15em]">
              兑换地点 · 下次相见时
            </p>
          </div>

          {/* Stamp */}
          <motion.div
            className="relative"
            initial={stampAnimating ? { scale: 1.5, opacity: 0, rotate: -15 } : {}}
            animate={stampAnimating ? { scale: 1, opacity: 1, rotate: -12 } : {}}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-primary/40 flex items-center justify-center"
              style={{
                background: "rgba(202,190,255,0.08)",
                boxShadow: "0 0 20px rgba(202,190,255,0.2)",
              }}
            >
              <div className="text-center">
                <span className="material-symbols-outlined text-primary text-lg md:text-xl">
                  verified
                </span>
                <p className="text-[8px] md:text-[10px] text-primary/80 tracking-[0.1em] mt-0.5">
                  {stampText}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Holographic Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/[0.02] to-transparent pointer-events-none" />
    </motion.div>
  );
}
