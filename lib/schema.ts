import { z } from 'zod';

/**
 * Catch 核心数据契约 (Zod Schema)
 * 严格约束 LLM 的输出，确保前端渲染 100% 成功
 */
export const CatchSchema = z.object({
  // 对 A 的即时安抚语 (A端显示)
  instant_reply: z.string().describe("针对 A 当前情绪的即时安抚话术，语气温柔、旁白感"),
  
  // 情绪色调枚举 (影响全局 UI 渐变)
  emotion_color: z.enum(['tired', 'happy', 'sad', 'purple']).describe("情绪对应的视觉色调"),
  
  // 给 B 的关怀指南 (B端展示)
  care_guide: z.array(
    z.object({
      type: z.enum(['call', 'text', 'action']).describe("关怀动作类型"),
      action: z.string().describe("动作标题，如 '打个电话'"),
      suggestion: z.string().describe("具体的执行建议或话术")
    })
  ).min(2).max(3).describe("给 B 的 2-3 条具体关怀建议")
});

export type CatchPayload = z.infer<typeof CatchSchema>;
