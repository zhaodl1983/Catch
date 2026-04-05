# 产品需求文档 (PRD) - Catch (黑客松执行版)

## 📌 0. 项目信息
- **产品名称**：Catch (接住)
- **Slogan**：不让你的任何一次情绪落空。
- **核心定位**：**跨时区情感路由器 (Emotional Router)**。利用 AI 的理智，接住深夜感性的碎片，并在正确的时区将其转化为高质量的关怀行动。
- **设计哲学**：**Liquid Minimal-Luxe (流体极简奢华)**。极致毛玻璃、呼吸式弥散光、色度偏移 (Chromatic Aberration) 与液态交互。

---

## 🎯 1. 核心功能 (The Soul of Catch)

### 1.1 核心演示路径 (P0)
1. **深夜投递 (The Drop)**：A 端（深夜区）沉浸式输入情绪。
2. **AI 即时回响 (Instant Echo)**：投递瞬间，AI 给予文学性安抚，缓解投递后的空虚。
3. **情感胶囊 (The Capsule)**：AI 提取情绪色调（疲惫、想念、忧伤等），将情绪封存在“时空隧道”中。
4. **清晨回响 (The Recover)**：B 端（醒来区）接收情感包裹。背景从冷色平滑过渡为暖金色。
5. **消息状态 (Message Status)**：增加“已读/未读”状态同步。B 端收到包裹初始为“未读”，打开包裹后自动标记为“已读”，状态跨组件同步。
6. **行动指南 (Care Guides)**：AI 将 A 的情绪转译为 3 个具体的关怀建议（如：语音唤醒、订咖啡、心跳同步）。
7. **Demo Mode**: 一键切换 `isDemoMode`，展示预设的高质量情感流转路径。

### 1.2 加分项 (P1)
1. **心跳同步 (Heartbeat Sync)**：B 端点击同步，A 端（或虚拟界面）产生脉冲震动/光晕反馈。
2. **时光机 (Timeline)**：极简的非线性时间轴，回顾过去 24 小的情绪波动。

---

## 👤 2. 用户故事与旅程 (User Story & Journey)

### 2.1 典型角色
- **林苏 (投递者)**：坐标伦敦，凌晨 1 点。刚下班，身心俱疲，渴望倾诉又不愿打扰对方。
- **陈墨 (接收者)**：坐标北京，早上 9 点。刚刚醒来，正准备开始忙碌的一天。

### 2.2 情感旅程 (The Journey)
1. **倾诉**：林苏在 Catch 输入：“回家的路好长，我好想你。”
2. **接住**：AI 即时回复：“思念已跨越 9000 公里，飞向陈墨的梦里。”林苏安心睡去。
3. **转译**：AI 识别出林苏的“孤独感”，生成“清晨咖啡”和“语音唤醒”建议。
4. **回响**：陈墨醒来开启包裹，为林苏订了一份伦敦早晨的咖啡。林苏醒来收到咖啡，感受到被接住的温度。

---

## 🔌 3. API 与数据契约 (Contract First)

### 3.1 核心数据结构 (lib/schema.ts)
```typescript
{
  A_instant_comfort: string,   // 对投递者的即时安抚
  emotion_tone: {
    label: string,             // 情绪标签，如 "疲惫"
    color_hex: string,         // 对应的霓虹色值
    intensity: number          // 情绪强度 (0-1)
  },
  B_translated_story: string,  // 对接收者的情感叙述 (AI 转译)
  care_actions: Array<{
    id: string,
    type: 'call' | 'gift' | 'sync',
    label: string,             // "订份深夜外卖"
    description: string        // "TA 此时可能需要一点碳水带来的快乐"
  }>
}
```

---

## 🛠️ 4. 技术方案 (The Catch Stack)
- **框架**：Next.js (App Router) + TypeScript。
- **UI**：Tailwind CSS + Framer Motion (液态形变动效)。
- **存储**：Zustand + Persist (LocalStorage 状态持久化)。
- **AI**：Vercel AI SDK (generateObject) + OpenAI/Claude。

---

## ✅ 5. 验收标准 (DoD)
1. **视觉惊艳度**：背景弥散光呼吸顺畅，文本具有光尘/色散细节。
2. **情感闭环**：A 输入到 B 接收的流转过程中，AI 的转译逻辑必须具有文学性。
3. **性能表现**：页面切换动效（View Transition）不掉帧，保持 60fps 的液态感。

---

## ⏱️ 6. 12 小时编码排期 (Updated)
- **H1-H2**: 项目初始化 + 核心 Store + 视觉系统 (Aurora Engine) 实现。
- **H3-H6**: Drop 视图（无边界输入）+ AI API（即时回响逻辑）。
- **H7-H8**: Recover 视图（暖色回响）+ 情感行动卡片。
- **H9-H11**: 细节打磨：色散细节、心跳同步动效、Demo 数据填充。
- **H12**: 部署 + 录制 90s 演示视频。
