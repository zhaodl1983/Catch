# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 用户指令

- 在没有明确指定前，不要自动推送 GitHub

## 项目概述

Catch 是一个跨时区情感路由器应用，帮助异地恋情侣（林冉在北京，宇航在巴黎）传递情绪包裹。利用 AI 的理智，接住深夜感性的碎片。

## 技术栈

- **框架**: Next.js 16.2.2 (App Router)
- **语言**: TypeScript 5
- **样式**: Tailwind CSS 4
- **状态管理**: Zustand 5 (持久化到 localStorage)
- **动画**: Framer Motion
- **构建输出**: 静态导出 (`output: 'export'`, `distDir: 'dist'`)

## 常用命令

```bash
# 开发
npm run dev

# 构建（静态导出到 dist/）
npm run build

# 代码检查
npm run lint
```

## 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 主页面（状态机驱动）
│   ├── layout.tsx         # 根布局（加载 Google Fonts）
│   └── globals.css        # 全局样式 + Tailwind 主题
├── components/            # React 组件
│   ├── Navigation.tsx     # 顶部导航（角色切换 + 头像）
│   ├── Hero.tsx           # 首页主标题
│   ├── EmotionInput.tsx   # 情绪输入（林冉端）
│   ├── OrbitTimeline.tsx  # 右侧时间线（Dock 放大效果）
│   ├── PackingView.tsx    # 打包中动画
│   ├── DeliveringView.tsx # 投递中动画
│   ├── SuccessView.tsx    # 投递成功页
│   ├── ReceivedPackageView.tsx  # 收到包裹（宇航端）
│   ├── OpenedPackageView.tsx    # 拆开包裹 + 兑换券
│   ├── VoucherGenerator.tsx     # 时空兑换券生成器
│   └── BackgroundEffects.tsx    # 背景光效
├── store/
│   └── appStore.ts        # Zustand 状态管理
└── lib/
    └── prompt.ts          # AI Prompt 模板
```

## 状态机

应用使用 `AppState` 状态机管理流程：

```
home → packing → delivering → success → (切换角色) → received → opened → home
```

- `home`: 首页（根据角色显示不同内容）
- `packing`: 林冉端 - 打包情绪
- `delivering`: 投递动画
- `success`: 投递成功
- `received`: 宇航端 - 收到包裹
- `opened`: 宇航端 - 拆开包裹，可回复或生成兑换券

## 角色系统

双角色设计：
- **girlfriend (林冉)**: 发送者，北京，UTC+8
- **boyfriend (宇航)**: 接收者，巴黎，UTC+1

角色数据持久化在 localStorage，支持自定义昵称、头像、城市、时区、简介。

## UI 设计规范

- **玻璃拟态**: `bg-white/[0.04] backdrop-blur-3xl border-white/10`
- **配色**: Primary (#cabeff), Secondary (#ffb692), Tertiary (#dbc48e)
- **字体**: 
  - 标题: Shippori Mincho / Noto Serif SC
  - 正文: Plus Jakarta Sans
  - 书法: ZCOOL XiaoWei / Ma Shan Zheng
- **图标**: Material Symbols Outlined
- **动画**: 使用 `[0.16, 1, 0.3, 1]` 缓动曲线，duration 0.5-0.8s

## 注意事项

- 使用 `no-scrollbar` 类隐藏滚动条（定义在 globals.css）
- 图片使用 `unoptimized: true`（静态导出模式）
- 时间线使用 `maskImage` 实现渐隐效果（注意 tooltip 可能被裁剪）
- 兑换券功能：虚拟承诺卡片，不涉及真实支付
- **开发服务器操作**：所有开发服务器的重启操作都由用户手动操作，我不应主动启动或重启开发服务器
