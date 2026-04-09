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
import { BarChart } from "./components/BarChart";

// S07 持久记忆对比 12s (竖屏 - 上下卡片 + 柱状图)
export const S07MemoryComparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S07;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const bubbles = ["你好", "帮我写代码", "修复这个 bug"];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, opacity: fadeOut }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: SPACING.xl,
          gap: SPACING.lg,
        }}
      >
        <FadeIn delay={5}>
          <SectionTitle>记忆机制对比</SectionTitle>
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
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: FONT_SIZE.body,
                    fontWeight: 700,
                    color: COLORS.claudeCode,
                    marginBottom: SPACING.md,
                  }}
                >
                  Claude Code
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: SPACING.md, minHeight: 120 }}>
                  {bubbles.map((text, i) => {
                    const fadeStart = 80 + i * 25;
                    const opacity = interpolate(frame, [fadeStart, fadeStart + 30], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                    const translateY = interpolate(frame, [fadeStart, fadeStart + 30], [0, -20], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                    return (
                      <div
                        key={i}
                        style={{
                          padding: `${SPACING.xs}px ${SPACING.md}px`,
                          borderRadius: 16,
                          backgroundColor: "rgba(217, 119, 6, 0.15)",
                          fontFamily: FONT.sans,
                          fontSize: FONT_SIZE.caption,
                          color: COLORS.textMuted,
                          opacity,
                          transform: `translateY(${translateY}px)`,
                        }}
                      >
                        {text}
                      </div>
                    );
                  })}
                </div>
                <FadeIn delay={120} direction="up">
                  <div
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: FONT_SIZE.caption,
                      color: COLORS.red,
                      padding: `${SPACING.xs}px ${SPACING.md}px`,
                      borderRadius: 12,
                      backgroundColor: "rgba(239, 68, 68, 0.1)",
                    }}
                  >
                    会话结束即遗忘
                  </div>
                </FadeIn>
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
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: FONT_SIZE.body,
                    fontWeight: 700,
                    color: COLORS.openClaw,
                    marginBottom: SPACING.md,
                  }}
                >
                  OpenClaw
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: SPACING.md, minHeight: 120 }}>
                  {bubbles.map((text, i) => {
                    const storeProgress = spring({
                      frame: frame - 60 - i * 25,
                      fps,
                      config: { damping: 100 },
                    });
                    return (
                      <div
                        key={i}
                        style={{
                          padding: `${SPACING.xs}px ${SPACING.md}px`,
                          borderRadius: 16,
                          backgroundColor: "rgba(59, 130, 246, 0.15)",
                          fontFamily: FONT.sans,
                          fontSize: FONT_SIZE.caption,
                          color: COLORS.text,
                          transform: `scale(${storeProgress})`,
                        }}
                      >
                        {text} → 🧠
                      </div>
                    );
                  })}
                </div>
                <FadeIn delay={120} direction="up">
                  <div
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: FONT_SIZE.caption,
                      color: COLORS.green,
                      padding: `${SPACING.xs}px ${SPACING.md}px`,
                      borderRadius: 12,
                      backgroundColor: "rgba(34, 197, 94, 0.1)",
                    }}
                  >
                    永久记住
                  </div>
                </FadeIn>
              </div>
            </FadeIn>
          }
        />

        {/* 柱状图 */}
        <FadeIn delay={140} direction="up">
          <BarChart
            data={[
              { label: "Claude Code", value: 1, color: COLORS.claudeCode },
              { label: "OpenClaw", value: 2, color: COLORS.openClaw },
            ]}
            maxValue={2.5}
            delay={150}
            height={200}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 80,
              marginTop: SPACING.xs,
            }}
          >
            <span style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.caption, color: COLORS.textMuted }}>会话级</span>
            <span style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.caption, color: COLORS.textMuted }}>长期持久</span>
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
