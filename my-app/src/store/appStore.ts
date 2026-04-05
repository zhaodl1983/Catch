import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type AppState =
  | "home"
  | "packing"
  | "delivering"
  | "success"
  | "received"
  | "opened";

export type UserRole = "girlfriend" | "boyfriend";

export interface UserProfile {
  displayName: string;
  avatarEmoji: string;
  avatarImage?: string;
  city: string;
  timezone: string;
  bio: string;
}

export interface AIVoucherRecommendation {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  stampText: string;
  color: "primary" | "secondary" | "tertiary" | "quaternary";
  reasoning: string;
}

export interface AIPayload {
  instant_reply: string;
  emotion_color: "tired" | "happy" | "sad" | "purple";
  care_guide: Array<{
    type: "call" | "text" | "action";
    action: string;
    suggestion: string;
  }>;
  voucher_recommendations?: AIVoucherRecommendation[];
}

interface AppStore {
  currentState: AppState;
  currentRole: UserRole;
  packageReady: boolean;
  packageRead: boolean;
  profiles: Record<UserRole, UserProfile>;
  emotionContent: string;
  replyContent: string;
  aiPayload: AIPayload | null;
  setCurrentState: (state: AppState) => void;
  setCurrentRole: (role: UserRole) => void;
  updateProfile: (role: UserRole, profile: Partial<UserProfile>) => void;
  setEmotionContent: (content: string) => void;
  setReplyContent: (content: string) => void;
  setAIPayload: (payload: AIPayload) => void;
  markPackageReady: () => void;
  markPackageRead: () => void;
  startEmotionFlow: () => void;
  sendReply: (content: string) => void;
  reset: () => void;
}

const defaultProfiles: Record<UserRole, UserProfile> = {
  girlfriend: {
    displayName: "林冉",
    avatarEmoji: "☕️",
    avatarImage: "/avatars/girlfriend-linran.png",
    city: "北京朝阳",
    timezone: "UTC+8",
    bio: "28岁 | 大厂 UI 设计师 ☕️\n日常标签：一个离了冰美式就无法开机的打工人。\n小怪癖：全糖灭火器；野生胡同街溜子；深夜重口味；装备流\u201c伪\u201d自律。",
  },
  boyfriend: {
    displayName: "宇航",
    avatarEmoji: "☀️",
    avatarImage: "/avatars/boy.jpg",
    city: "美国硅谷",
    timezone: "UTC-8",
    bio: "宇航 (宇航) | 28岁 | 美国硅谷 | AI 算法工程师\n💻 日常标签：坚信万物皆可被模型优化，却唯独算不准女朋友小情绪的理科男。\n🎯 小怪癖：赛博烹饪大师；野生扫街党；硬核式浪漫；碳水精算师。",
  },
};

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      currentState: "home",
      currentRole: "girlfriend",
      packageReady: false,
      packageRead: false,
      profiles: defaultProfiles,
      emotionContent: "",
      replyContent: "",
      aiPayload: null,
      setCurrentState: (state) => set({ currentState: state }),
      setCurrentRole: (role) => set({ currentRole: role }),
      updateProfile: (role, profile) =>
        set((state) => ({
          profiles: {
            ...state.profiles,
            [role]: {
              ...state.profiles[role],
              ...profile,
            },
          },
        })),
      setEmotionContent: (content) => set({ emotionContent: content }),
      setReplyContent: (content) => set({ replyContent: content }),
      setAIPayload: (payload) => set({ aiPayload: payload }),
      markPackageReady: () => set({ packageReady: true, packageRead: false }),
      markPackageRead: () => set({ packageRead: true }),
      startEmotionFlow: () =>
        set((state) => (state.currentRole === "girlfriend" ? { currentState: "packing" } : state)),
      sendReply: (content) => set({ replyContent: content, packageReady: false, packageRead: false }),
      reset: () =>
        set({
          currentState: "home",
          currentRole: "girlfriend",
          packageReady: false,
          packageRead: false,
          emotionContent: "",
          replyContent: "",
          aiPayload: null,
        }),
    }),
    {
      name: "catch-app-store",
      version: 5,
      storage: createJSONStorage(() => localStorage),
      migrate: (persistedState, version) => {
        if (!persistedState || typeof persistedState !== "object") {
          return persistedState;
        }

        const typedState = persistedState as Partial<AppStore>;
        const previousProfiles = typedState.profiles ?? defaultProfiles;

        if (version < 2) {
          return {
            ...typedState,
            profiles: {
              ...previousProfiles,
              girlfriend: defaultProfiles.girlfriend,
            },
          };
        }

        if (version < 3) {
          return {
            ...typedState,
            profiles: {
              ...previousProfiles,
              girlfriend: {
                ...previousProfiles.girlfriend,
                avatarImage: defaultProfiles.girlfriend.avatarImage,
              },
            },
          };
        }

        if (version < 4) {
          return {
            ...typedState,
            profiles: {
              ...previousProfiles,
              boyfriend: defaultProfiles.boyfriend,
            },
          };
        }

        if (version < 5) {
          return {
            ...typedState,
            profiles: {
              ...previousProfiles,
              boyfriend: {
                ...previousProfiles.boyfriend,
                avatarImage: defaultProfiles.boyfriend.avatarImage,
              },
            },
          };
        }

        return persistedState;
      },
      partialize: (state) => ({
        profiles: state.profiles,
        currentRole: state.currentRole,
        currentState: state.currentState,
        packageReady: state.packageReady,
        packageRead: state.packageRead,
        emotionContent: state.emotionContent,
        aiPayload: state.aiPayload,
      }),
    },
  ),
);
