import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT, FONT_SIZE, SPACING, SCENE_DURATIONS } from "./constants";
import { FadeIn } from "./components/FadeIn";
import { SectionTitle, SplitScreen } from "./components/SplitScreen";

// S08 模型灵活性与本地部署 12s (竖屏)
export const S08ModelFlexibility: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S08;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const models = [
    { emoji: "🟢", name: "GPT-4", startFrame: 80 },
    { emoji: "🔵", name: "DeepSeek", startFrame: 120 },
    { emoji: "🟡", name: "通义千问", startFrame: 160 },
    { emoji: "🟣", name: "Ollama", startFrame: 200 },
  ];

  const currentModelIdx = models.reduce((acc, m, i) => {
    if (frame >= m.startFrame) return i;
    return acc;
  }, -1);

  const shieldEntry = spring({
    frame: frame - 240,
    fps,
    config: { damping: 100 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, opacity: fadeOut }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: SPACING.xl,
          gap: SPACING.section,
        }}
      >
        <FadeIn delay={5}>
          <SectionTitle>模型灵活性</SectionTitle>
        </FadeIn>

        {/* 左右对比卡片 */}
        <SplitScreen
          left={
            <FadeIn delay={10} direction="right">
              <div
                style={{
                  width: "100%",
                  padding: SPACING.lg,
                  borderRadius: 24,
                  backgroundColor: "rgba(217, 119, 6, 0.08)",
                  border: "2px solid rgba(217, 119, 6, 0.2)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: SPACING.md,
                }}
              >
                <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.body, fontWeight: 700, color: COLORS.claudeCode }}>Claude Code</div>
                <div style={{ fontSize: 96 }}>🔒</div>
                <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.label, color: COLORS.red }}>锁定 Anthropic</div>
                <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.caption, color: COLORS.textMuted }}>不支持本地模型</div>
                <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.caption, color: COLORS.textMuted }}>☁️ 必须联网</div>
              </div>
            </FadeIn>
          }
          right={
            <FadeIn delay={10} direction="left">
              <div
                style={{
                  width: "100%",
                  padding: SPACING.lg,
                  borderRadius: 24,
                  backgroundColor: "rgba(59, 130, 246, 0.08)",
                  border: "2px solid rgba(59, 130, 246, 0.2)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: SPACING.md,
                }}
              >
                <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.body, fontWeight: 700, color: COLORS.openClaw }}>OpenClaw</div>
                <div
                  style={{
                    height: 120,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {currentModelIdx >= 0 && currentModelIdx < models.length && (
                    <div
                      style={{
                        fontFamily: FONT.sans,
                        fontSize: FONT_SIZE.subtitle,
                        fontWeight: 700,
                        color: COLORS.primary,
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <span style={{ fontSize: 48 }}>{models[currentModelIdx].emoji}</span>
                      {models[currentModelIdx].name}
                    </div>
                  )}
                  {currentModelIdx >= models.length && (
                    <div
                      style={{
                        transform: `scale(${shieldEntry})`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span style={{ fontSize: 72 }}>🛡️</span>
                      <span style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.label, color: COLORS.green, fontWeight: 700 }}>离线模式</span>
                    </div>
                  )}
                </div>
                <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.label, color: COLORS.green }}>模型自由切换</div>
                <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.label, color: COLORS.green }}>🖥️ 支持本地模型</div>
              </div>
            </FadeIn>
          }
        />

        <FadeIn delay={260} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.body,
              color: COLORS.textMuted,
              textAlign: "center",
            }}
          >
            数据主权完全在你手中
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
