"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect } from "react";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { DeliveringView } from "@/components/DeliveringView";
import { EmotionInput } from "@/components/EmotionInput";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { OpenedPackageView } from "@/components/OpenedPackageView";
import { OrbitTimeline } from "@/components/OrbitTimeline";
import { PackingView } from "@/components/PackingView";
import { ReceivedPackageView } from "@/components/ReceivedPackageView";
import { SuccessView } from "@/components/SuccessView";
import { useAppStore } from "@/store/appStore";
import type { UserRole } from "@/store/appStore";

function HomeView({
  role,
  packageReady,
  packageRead,
  onOpenPackage,
}: {
  role: UserRole;
  packageReady: boolean;
  packageRead: boolean;
  onOpenPackage: () => void;
}) {
  return (
    <div className="relative min-h-screen bg-surface-container-lowest overflow-x-hidden">
      <Navigation />
      <main className="relative h-screen pt-40 pb-8 md:pt-52 md:pb-10 px-5 md:px-20 lg:px-28 flex flex-col items-center justify-center overflow-hidden">
        <BackgroundEffects />
        {role === "girlfriend" ? (
          <>
            <Hero />
            <EmotionInput />
          </>
        ) : (
          <div className="relative z-20 w-full max-w-4xl text-center pt-8 md:pt-0">
            <h1 className="font-headline text-4xl md:text-6xl text-ethereal-lavender italic">
              已切换到接收者视角
            </h1>
            <p className="mt-5 text-white/60 tracking-[0.22em] text-sm md:text-lg">
              {packageReady ? "你有一份等待拆开的情绪包裹" : "当前还没有新的情绪包裹"}
            </p>
            <button
              onClick={onOpenPackage}
              disabled={!packageReady}
              className="mt-12 px-12 py-5 rounded-full border border-tertiary-fixed/30 bg-white/5 backdrop-blur-xl text-tertiary-fixed tracking-[0.26em] text-base md:text-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer relative"
            >
              查看包裹
              {packageReady && !packageRead && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center shadow-[0_0_12px_rgba(147,125,255,0.6)] animate-bounce">
                  <span className="w-2 h-2 bg-white rounded-full" />
                </span>
              )}
            </button>
          </div>
        )}
      </main>
      <OrbitTimeline />
    </div>
  );
}

export default function Home() {
  const {
    currentState,
    currentRole,
    packageReady,
    packageRead,
    setCurrentState,
    setCurrentRole,
    markPackageReady,
    emotionContent,
    sendReply,
  } = useAppStore();

  useEffect(() => {
    if (currentState === "home" && currentRole === "boyfriend" && packageReady) {
      setCurrentState("received");
      return;
    }
    if ((currentState === "received" || currentState === "opened") && currentRole === "girlfriend") {
      setCurrentState("home");
    }
  }, [currentRole, currentState, packageReady, setCurrentState]);

  const goDelivering = useCallback(() => setCurrentState("delivering"), [setCurrentState]);
  const goSuccess = useCallback(() => {
    markPackageReady();
    setCurrentState("success");
  }, [markPackageReady, setCurrentState]);
  const goHomeFromSuccess = useCallback(() => setCurrentState("home"), [setCurrentState]);
  const goOpened = useCallback(() => setCurrentState("opened"), [setCurrentState]);
  const goReceived = useCallback(() => setCurrentState("received"), [setCurrentState]);

  const handleReply = useCallback(
    (message: string) => {
      sendReply(message);
      setTimeout(() => {
        setCurrentState("home");
        setCurrentRole("girlfriend");
      }, 1800);
    },
    [sendReply, setCurrentState, setCurrentRole],
  );

  return (
    <AnimatePresence mode="wait">
      {currentState === "home" && (
        <HomeView
          key="home"
          role={currentRole}
          packageReady={packageReady}
          packageRead={packageRead}
          onOpenPackage={goReceived}
        />
      )}

      {currentState === "packing" && <PackingView key="packing" onComplete={goDelivering} />}

      {currentState === "delivering" && <DeliveringView key="delivering" onComplete={goSuccess} />}

      {currentState === "success" && <SuccessView key="success" onReset={goHomeFromSuccess} />}

      {currentState === "received" && <ReceivedPackageView key="received" onOpen={goOpened} />}

      {currentState === "opened" && (
        <OpenedPackageView key="opened" emotionContent={emotionContent} onReply={handleReply} />
      )}
    </AnimatePresence>
  );
}
