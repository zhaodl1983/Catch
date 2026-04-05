import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Catch - 不让你的任何一次情绪落空",
  description: "跨时区情感路由器 - 利用 AI 的理智，接住深夜感性的碎片",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@200;300;400;700&family=Shippori+Mincho:wght@200;300;400&family=Plus+Jakarta+Sans:wght@200;300;400;500;600&family=Ma+Shan+Zheng&family=ZCOOL+XiaoWei&display=swap"
        />
      </head>
      <body className="antialiased selection:bg-primary-container/30">{children}</body>
    </html>
  );
}
