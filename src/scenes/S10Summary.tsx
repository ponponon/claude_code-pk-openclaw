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

// S10 总结：选择合适的工具 12s (竖屏)
export const S10Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S10;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const comboEntry = spring({
    frame: frame - 200,
    fps,
    config: { damping: 12, mass: 0.5 },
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
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.title,
              fontWeight: 700,
              color: COLORS.text,
              textAlign: "center",
            }}
          >
            选择合适的工具
          </div>
        </FadeIn>

        {/* 两张对比卡片（上下排列） */}
        <FadeIn delay={20} direction="up">
          <div
            style={{
              width: 880,
              padding: SPACING.lg,
              borderRadius: 24,
              backgroundColor: "rgba(217, 119, 6, 0.08)",
              border: "3px solid rgba(217, 119, 6, 0.25)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: SPACING.sm,
            }}
          >
            <span style={{ fontSize: 72 }}>⌨️</span>
            <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.body, fontWeight: 700, color: COLORS.claudeCode }}>
              Claude Code
            </div>
            <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.label, color: COLORS.textMuted }}>编程专家</div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: FONT_SIZE.label,
                color: COLORS.green,
                padding: `${SPACING.xs}px ${SPACING.lg}px`,
                borderRadius: 14,
                backgroundColor: "rgba(34, 197, 94, 0.1)",
                border: "2px solid rgba(34, 197, 94, 0.2)",
              }}
            >
              写代码 →
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={30} direction="up">
          <div
            style={{
              width: 880,
              padding: SPACING.lg,
              borderRadius: 24,
              backgroundColor: "rgba(59, 130, 246, 0.08)",
              border: "3px solid rgba(59, 130, 246, 0.25)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: SPACING.sm,
            }}
          >
            <span style={{ fontSize: 72 }}>🦞</span>
            <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.body, fontWeight: 700, color: COLORS.openClaw }}>
              OpenClaw
            </div>
            <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.label, color: COLORS.textMuted }}>全能助手</div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: FONT_SIZE.label,
                color: COLORS.primary,
                padding: `${SPACING.xs}px ${SPACING.lg}px`,
                borderRadius: 14,
                backgroundColor: "rgba(79, 140, 255, 0.1)",
                border: "2px solid rgba(79, 140, 255, 0.2)",
              }}
            >
              ← 自动化日常
            </div>
          </div>
        </FadeIn>

        {/* 搭配使用 */}
        <FadeIn delay={60} direction="up">
          <div
            style={{
              transform: `scale(${comboEntry})`,
              padding: `${SPACING.md}px ${SPACING.xl}px`,
              borderRadius: 20,
              background: "linear-gradient(135deg, rgba(217, 119, 6, 0.2), rgba(59, 130, 246, 0.2))",
              border: "2px solid rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              gap: SPACING.sm,
            }}
          >
            <span style={{ fontSize: 40 }}>🤝</span>
            <span style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.body, fontWeight: 700, color: COLORS.text }}>
              最佳方案 → 两者并用
            </span>
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
