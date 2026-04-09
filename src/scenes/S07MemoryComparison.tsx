import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT, SCENE_DURATIONS } from "./constants";
import { FadeIn } from "./components/FadeIn";
import { SectionTitle } from "./components/SplitScreen";
import { BarChart } from "./components/BarChart";

// S07 持久记忆对比 12s = 360f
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

  // 对话气泡示例
  const bubbles = ["你好", "帮我写代码", "修复这个 bug"];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        opacity: fadeOut,
      }}
    >
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 80,
          gap: 40,
        }}
      >
        <FadeIn delay={5}>
          <SectionTitle>记忆机制对比</SectionTitle>
        </FadeIn>

        {/* 左右分屏 */}
        <div
          style={{
            display: "flex",
            width: "100%",
            gap: 40,
            justifyContent: "center",
          }}
        >
          {/* 左侧 Claude Code：气泡消失 */}
          <FadeIn delay={10} direction="right">
            <div
              style={{
                width: 420,
                padding: 30,
                borderRadius: 20,
                backgroundColor: "rgba(217, 119, 6, 0.08)",
                border: "1px solid rgba(217, 119, 6, 0.2)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.claudeCode,
                  marginBottom: 20,
                }}
              >
                Claude Code
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                {bubbles.map((text, i) => {
                  const fadeStart = 80 + i * 25;
                  const opacity = interpolate(
                    frame,
                    [fadeStart, fadeStart + 30],
                    [1, 0],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  );
                  const translateY = interpolate(
                    frame,
                    [fadeStart, fadeStart + 30],
                    [0, -20],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                  );
                  return (
                    <div
                      key={i}
                      style={{
                        padding: "10px 18px",
                        borderRadius: 14,
                        backgroundColor: "rgba(217, 119, 6, 0.15)",
                        fontFamily: FONT.sans,
                        fontSize: 18,
                        color: COLORS.textMuted,
                        opacity,
                        transform: `translateY(${translateY}px)`,
                        alignSelf: "flex-start",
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
                    fontSize: 20,
                    color: COLORS.red,
                    padding: "8px 16px",
                    borderRadius: 8,
                    backgroundColor: "rgba(239, 68, 68, 0.1)",
                  }}
                >
                  会话结束即遗忘
                </div>
              </FadeIn>
            </div>
          </FadeIn>

          {/* 右侧 OpenClaw：气泡存入大脑 */}
          <FadeIn delay={10} direction="left">
            <div
              style={{
                width: 420,
                padding: 30,
                borderRadius: 20,
                backgroundColor: "rgba(59, 130, 246, 0.08)",
                border: "1px solid rgba(59, 130, 246, 0.2)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.openClaw,
                  marginBottom: 20,
                }}
              >
                OpenClaw
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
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
                        padding: "10px 18px",
                        borderRadius: 14,
                        backgroundColor: "rgba(59, 130, 246, 0.15)",
                        fontFamily: FONT.sans,
                        fontSize: 18,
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
                    fontSize: 20,
                    color: COLORS.green,
                    padding: "8px 16px",
                    borderRadius: 8,
                    backgroundColor: "rgba(34, 197, 94, 0.1)",
                  }}
                >
                  永久记住
                </div>
              </FadeIn>
            </div>
          </FadeIn>
        </div>

        {/* 柱状图 */}
        <FadeIn delay={140} direction="up">
          <BarChart
            data={[
              { label: "Claude Code", value: 1, color: COLORS.claudeCode },
              { label: "OpenClaw", value: 2, color: COLORS.openClaw },
            ]}
            maxValue={2.5}
            delay={150}
            height={160}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 60,
              marginTop: 8,
            }}
          >
            <span style={{ fontFamily: FONT.sans, fontSize: 16, color: COLORS.textMuted }}>会话级</span>
            <span style={{ fontFamily: FONT.sans, fontSize: 16, color: COLORS.textMuted }}>长期持久</span>
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
