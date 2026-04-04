"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { type UserRole, useAppStore } from "@/store/appStore";

export function Navigation() {
  const { currentRole, setCurrentRole, setCurrentState, profiles, updateProfile } = useAppStore();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<UserRole>(currentRole);
  const [draft, setDraft] = useState(profiles[currentRole]);

  useEffect(() => {
    if (isProfileOpen) {
      setDraft(profiles[editingRole]);
    }
  }, [editingRole, isProfileOpen, profiles]);

  const openProfile = () => {
    setEditingRole(currentRole);
    setDraft(profiles[currentRole]);
    setIsProfileOpen(true);
  };

  const saveProfile = () => {
    updateProfile(editingRole, draft);
    setIsProfileOpen(false);
  };

  const activeProfile = profiles[currentRole];

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 w-full z-50 flex justify-between items-center px-5 md:px-14 py-6 md:py-9 bg-black/5 backdrop-blur-3xl"
      >
        <button
          onClick={() => setCurrentState("home")}
          className="text-3xl md:text-4xl tracking-[0.2em] md:tracking-[0.25em] text-[#e4e1ed] logo-serif uppercase cursor-pointer"
        >
          Catch
        </button>

        <div className="flex items-center p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl">
          <button
            onClick={() => setCurrentRole("girlfriend")}
            className={`px-4 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm tracking-[0.16em] uppercase transition-all cursor-pointer ${
              currentRole === "girlfriend"
                ? "bg-primary/20 text-primary shadow-[0_0_16px_rgba(124,93,255,0.35)]"
                : "text-white/50 hover:text-white/80"
            }`}
          >
            {profiles.girlfriend.displayName}
          </button>
          <button
            onClick={() => setCurrentRole("boyfriend")}
            className={`px-4 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm tracking-[0.16em] uppercase transition-all cursor-pointer ${
              currentRole === "boyfriend"
                ? "bg-secondary/20 text-secondary shadow-[0_0_16px_rgba(236,174,126,0.35)]"
                : "text-white/50 hover:text-white/80"
            }`}
          >
            {profiles.boyfriend.displayName}
          </button>
        </div>

        <div className="flex items-center gap-4 md:gap-7">
          <span className="hidden md:inline material-symbols-outlined text-[#e4e1ed]/60 cursor-pointer hover:text-primary transition-colors">
            star_rate
          </span>
          <button
            onClick={openProfile}
            className="w-11 h-11 md:w-14 md:h-14 rounded-full border border-white/20 overflow-hidden bg-gradient-to-br from-white/10 to-white/0 hover:border-primary/60 transition-colors"
            aria-label="Open profile settings"
          >
            {activeProfile.avatarImage ? (
              <img
                src={activeProfile.avatarImage}
                alt={activeProfile.displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="w-full h-full flex items-center justify-center text-lg md:text-xl">
                {activeProfile.avatarEmoji}
              </span>
            )}
          </button>
        </div>
      </motion.nav>

      {isProfileOpen ? (
        <div className="fixed inset-0 z-[60] bg-[#09070f]/75 backdrop-blur-md flex items-center justify-center px-4">
          <div className="w-full max-w-2xl rounded-3xl border border-white/15 bg-[#181421]/85 shadow-[0_25px_90px_rgba(0,0,0,0.5)] p-7 md:p-10 text-white">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl md:text-2xl tracking-[0.1em] uppercase text-white/90">
                Profile 配置
              </h3>
              <button
                onClick={() => setIsProfileOpen(false)}
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Close profile modal"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex items-center p-1 rounded-full bg-white/[0.04] border border-white/10 mb-5">
              <button
                onClick={() => setEditingRole("girlfriend")}
                className={`flex-1 px-4 py-2.5 rounded-full text-sm tracking-[0.14em] uppercase transition-all ${
                  editingRole === "girlfriend"
                    ? "bg-primary/25 text-primary"
                    : "text-white/60 hover:text-white/85"
                }`}
              >
                女朋友
              </button>
              <button
                onClick={() => setEditingRole("boyfriend")}
                className={`flex-1 px-4 py-2.5 rounded-full text-sm tracking-[0.14em] uppercase transition-all ${
                  editingRole === "boyfriend"
                    ? "bg-secondary/25 text-secondary"
                    : "text-white/60 hover:text-white/85"
                }`}
              >
                男朋友
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="text-base text-white/75">
                昵称
                <input
                  value={draft.displayName}
                  onChange={(e) => setDraft((prev) => ({ ...prev, displayName: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white outline-none focus:border-primary/70"
                />
              </label>
              <label className="text-base text-white/75">
                头像 Emoji
                <input
                  value={draft.avatarEmoji}
                  onChange={(e) => setDraft((prev) => ({ ...prev, avatarEmoji: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white outline-none focus:border-primary/70"
                />
              </label>
              <label className="text-base text-white/75 md:col-span-2">
                头像图片路径
                <input
                  value={draft.avatarImage ?? ""}
                  onChange={(e) => setDraft((prev) => ({ ...prev, avatarImage: e.target.value }))}
                  placeholder="/avatars/your-image.png"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white outline-none focus:border-primary/70"
                />
              </label>
              <label className="text-base text-white/75">
                城市
                <input
                  value={draft.city}
                  onChange={(e) => setDraft((prev) => ({ ...prev, city: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white outline-none focus:border-primary/70"
                />
              </label>
              <label className="text-base text-white/75">
                时区
                <input
                  value={draft.timezone}
                  onChange={(e) => setDraft((prev) => ({ ...prev, timezone: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white outline-none focus:border-primary/70"
                />
              </label>
              <label className="text-base text-white/75 md:col-span-2">
                简介
                <input
                  value={draft.bio}
                  onChange={(e) => setDraft((prev) => ({ ...prev, bio: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-base text-white outline-none focus:border-primary/70"
                />
              </label>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setIsProfileOpen(false)}
                className="px-5 py-2.5 rounded-xl border border-white/20 text-base text-white/75 hover:text-white hover:border-white/35 transition-colors"
              >
                取消
              </button>
              <button
                onClick={saveProfile}
                className="px-6 py-2.5 rounded-xl bg-primary/30 text-base text-primary border border-primary/50 hover:bg-primary/40 transition-colors"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
