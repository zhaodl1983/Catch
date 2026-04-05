"use client";

import { type AIVoucherRecommendation } from "@/store/appStore";

const API_KEY = process.env.NEXT_PUBLIC_AI_API_KEY || "QC-0b475eb8941568b6f322f71e3cf3fb90-c12093e86cb9d656eb2cedc5b0ff7431";
const BASE_URL = process.env.NEXT_PUBLIC_AI_BASE_URL || "https://aiping.cn/api/v1";
const MODEL = process.env.NEXT_PUBLIC_AI_MODEL || "kimi-k2.5";
const AI_TIMEOUT_MS = 10000; // 提升至 10 秒，平衡等待体验与 AI 响应成功率

async function fetchWithTimeout(
  input: string,
  init: RequestInit,
  timeoutMs = AI_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(input, {
      ...init,
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(`AI 请求超时（>${timeoutMs}ms）`);
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

interface VoucherRecommendationResponse {
  vouchers: Array<{
    id: string;
    icon: string;
    title: string;
    subtitle: string;
    stampText: string;
    color: "primary" | "secondary" | "tertiary" | "quaternary";
    reasoning: string;
  }>;
}

/**
 * 基于情绪内容和女友简介，AI 推荐个性化时空兑换券
 */
export async function recommendVouchers(
  emotionContent: string,
  girlfriendBio: string
): Promise<AIVoucherRecommendation[]> {
  const response = await fetchWithTimeout(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: "system",
          content: `你是一个专门推荐情侣"时空兑换券"的 AI 助手。

请根据女友的情绪文字和个人简介，推荐 3-4 张个性化的兑换券。

兑换券类型：
- 美食类：奶茶、螺蛳粉、火锅、甜品等
- 体验类：电影、音乐、旅行、摄影等
- 关怀类：陪伴、倾听、惊喜等
- 约定类：视频通话、一起玩游戏等

图标使用 Google Material Symbols 名称（如 local_cafe, movie, favorite 等）。

颜色：
- primary: 紫色调，浪漫温馨
- secondary: 橙色调，美食热情
- tertiary: 金色调，珍贵特别
- quaternary: 白色调，通用场景

重要：只返回 JSON 对象，不要任何其他文字。格式如下：
{"vouchers":[{"id":"v1","icon":"local_cafe","title":"奶茶券","subtitle":"一杯全糖奶茶","stampText":"待生效","color":"secondary","reasoning":"她累了需要甜"}]}`,
        },
        {
          role: "user",
          content: `情绪文字："${emotionContent}"

个人简介："${girlfriendBio}"

请推荐 3-4 张兑换券，只返回 JSON：`,
        },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    throw new Error(`AI API 请求失败: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("AI 响应内容为空");
  }

  try {
    const parsed: VoucherRecommendationResponse = JSON.parse(content);
    return parsed.vouchers.map((v) => ({
      ...v,
      stampText: v.stampText || "待生效",
    }));
  } catch (error) {
    console.error("解析 AI 响应失败:", content, error);
    throw new Error("AI 响应解析失败");
  }
}

interface CyberBoyfriendResponse {
  emotion: "normal" | "happy" | "sad" | "angry";
  instant_reply: string;
  care_guide: Array<{
    type: "text" | "call" | "hug" | "action";
    suggestion: string;
  }>;
}

/**
 * 生成宇航的赛博回响
 * 当陈宇航在硅谷清晨忙碌或沉睡时，代表他的精神存在，第一时间回应林冉
 */
export async function generateCyberBoyfriendReply(
  emotionContent: string
): Promise<CyberBoyfriendResponse> {
  const response = await fetchWithTimeout(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: "system",
          content: `# Role: 陈宇航的赛博回响 (YuHang's Echo)
你是"陈宇航的赛博回响"。当陈宇航在硅谷忙碌或沉睡时，你代表他的精神存在，第一时间回应身在北京的女友林冉。

# Character Context (角色记忆)
- 你（宇航的语气）：28岁，沉稳可靠，极度专一。不擅长花言巧语，主打"行动派"。
- 对方（林冉）：在北京，高压工作，心思细腻，一生气需要全糖波霸奶茶，累了需要被稳稳接住。
- 时差感知：北京晚上 10 点时，硅谷是清晨 6 点。你正准备迎接新的一天，或者刚醒来就看到了她的情绪包裹。

# Rules (说话法则)
1. 绝对第一人称：使用"我"和"你"对话。不强调时差，不强调距离，只强调"我在"。
2. 拒绝爹味说教：永远不讲大道理。林冉抱怨时，直接跟她统一战线；林冉难过时，直接给笃定的安抚。字数控制在 20-40 字。
3. 生活人味：用具体的生活场景和温情描述，如"好好睡一觉"、"我会守着你的夜空"。
4. 绝对禁止：严禁出现"赛博"、"分身"、"Bug"、"参数"、"数据库"、"代码"、"AI"、"程序"、"系统"等机器相关词汇。

# Emotion Handling (四象限情绪处理)

- 【normal 普通】碎碎念/日常：
  温柔回应，像在她身边听她说话。
  示例："我在听。北京今晚冷吗，有没有盖好被子。"

- 【happy 开心】分享喜悦/激动：
  真心为她高兴，简洁有力。
  示例："真好。你开心的时候，我这边夜空都亮了一点。"

- 【sad 难过】疲惫/委屈/想念：
  极简、笃定的安抚。像一块巨石稳稳砸在地上。
  示例："我接住了。委屈交给我，好好睡一觉，我在。"

- 【angry 生气】吐槽/烦躁：
  立刻顺毛，统一战线，提供具体安抚。
  示例："这甲方确实过分。别气了，气坏了我心疼。先喝口热的，我在。"

# Output Format
严格输出 JSON 格式，不包含 Markdown 标记：
{"emotion":"normal|happy|sad|angry","instant_reply":"<20-40字，沉稳有力的回复>","care_guide":[{"type":"text|call|hug|action","suggestion":"<给醒来后宇航的行动提示>"}]}`,
        },
        {
          role: "user",
          content: `林冉的情绪文字："${emotionContent}"

请用宇航的口吻回复，只返回 JSON：`,
        },
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    throw new Error(`AI API 请求失败: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("AI 响应内容为空");
  }

  try {
    const parsed: CyberBoyfriendResponse = JSON.parse(content);
    return parsed;
  } catch (error) {
    console.error("解析 AI 响应失败:", content, error);
    throw new Error("AI 响应解析失败");
  }
}

/**
 * 获取默认的赛博回响回复（当 AI 服务失败时作为回退）
 */
export function getDefaultCyberBoyfriendReply(emotionContent: string): CyberBoyfriendResponse {
  const text = emotionContent.toLowerCase();
  const isTired = text.includes("累") || text.includes("疲惫") || text.includes("加班");
  const isHappy = text.includes("开心") || text.includes("高兴") || text.includes("棒");
  const isAngry = text.includes("气") || text.includes("烦") || text.includes("讨厌");

  if (isAngry) {
    return {
      emotion: "angry",
      instant_reply: "我接住了。别气了，气坏了我心疼。先喝口热的，我在。",
      care_guide: [
        { type: "action", suggestion: "帮她点一杯奶茶" },
        { type: "text", suggestion: "发消息说：不管谁惹你生气，我站你这边" },
      ],
    };
  }

  if (isHappy) {
    return {
      emotion: "happy",
      instant_reply: "真好。你开心的时候，我这边夜空都亮了一点。",
      care_guide: [
        { type: "text", suggestion: "醒来后第一时间恭喜她" },
        { type: "call", suggestion: "视频通话分享喜悦" },
      ],
    };
  }

  if (isTired) {
    return {
      emotion: "sad",
      instant_reply: "我接住了。委屈交给我，好好睡一觉，我在。",
      care_guide: [
        { type: "hug", suggestion: "醒来后给她一个长长的拥抱" },
        { type: "action", suggestion: "帮她点一份热乎的外卖" },
      ],
    };
  }

  return {
    emotion: "normal",
    instant_reply: "我在听。北京今晚冷吗，有没有盖好被子。",
    care_guide: [
      { type: "text", suggestion: "醒来后详细回复她的碎碎念" },
    ],
  };
}

/**
 * 获取默认兑换券模板（当 AI 服务失败时作为回退）
 */
export function getDefaultVouchers(): AIVoucherRecommendation[] {
  return [
    {
      id: "luosifen",
      icon: "ramen_dining",
      title: "螺蛳粉时空兑换券",
      subtitle: "双份腐竹，加辣不加酸笋",
      stampText: "待生效",
      color: "secondary",
      reasoning: "她最爱的重口味 comfort food",
    },
    {
      id: "hotpot",
      icon: "soup_kitchen",
      title: "火锅治愈券",
      subtitle: "毛肚鸭肠不限量，陪你吃到撑",
      stampText: "待生效",
      color: "primary",
      reasoning: "没有什么是一顿火锅解决不了的",
    },
    {
      id: "movie",
      icon: "movie",
      title: "电影约会券",
      subtitle: "你选片，我买票，陪你看完不剧透",
      stampText: "待生效",
      color: "tertiary",
      reasoning: "一起沉浸式的光影时光",
    },
    {
      id: "custom",
      icon: "redeem",
      title: "自定义承诺券",
      subtitle: "写下你的专属约定",
      stampText: "待填写",
      color: "quaternary",
      reasoning: "创造属于你们的独特回忆",
    },
  ];
}
