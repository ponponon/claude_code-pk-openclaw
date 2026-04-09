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

// S10 总结：选择合适的工具 12s = 360f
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

  // 底部 "搭配使用" 标签弹入
  const comboEntry = spring({
    frame: frame - 200,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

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
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 48,
              fontWeight: 700,
              color: COLORS.text,
              textAlign: "center",
            }}
          >
            选择合适的工具
          </div>
        </FadeIn>

        {/* 左右对比卡片 */}
        <div
          style={{
            display: "flex",
            gap: 40,
            justifyContent: "center",
            alignItems: "stretch",
          }}
        >
          {/* Claude Code 卡片 */}
          <FadeIn delay={20} direction="right">
            <div
              style={{
                width: 380,
                padding: 32,
                borderRadius: 20,
                backgroundColor: "rgba(217, 119, 6, 0.08)",
                border: "2px solid rgba(217, 119, 6, 0.25)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span style={{ fontSize: 56 }}>⌨️</span>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.claudeCode,
                }}
              >
                Claude Code
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 20,
                  color: COLORS.textMuted,
                  textAlign: "center",
                }}
              >
                编程专家
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 22,
                  color: COLORS.green,
                  padding: "8px 20px",
                  borderRadius: 10,
                  backgroundColor: "rgba(34, 197, 94, 0.1)",
                  border: "1px solid rgba(34, 197, 94, 0.2)",
                }}
              >
                写代码 →
              </div>
            </div>
          </FadeIn>

          {/* OpenClaw 卡片 */}
          <FadeIn delay={30} direction="left">
            <div
              style={{
                width: 380,
                padding: 32,
                borderRadius: 20,
                backgroundColor: "rgba(59, 130, 246, 0.08)",
                border: "2px solid rgba(59, 130, 246, 0.25)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span style={{ fontSize: 56 }}>🦞</span>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.openClaw,
                }}
              >
                OpenClaw
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 20,
                  color: COLORS.textMuted,
                  textAlign: "center",
                }}
              >
                全能助手
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 22,
                  color: COLORS.primary,
                  padding: "8px 20px",
                  borderRadius: 10,
                  backgroundColor: "rgba(79, 140, 255, 0.1)",
                  border: "1px solid rgba(79, 140, 255, 0.2)",
                }}
              >
                ← 自动化日常
              </div>
            </div>
          </FadeIn>
        </div>

        {/* 搭配使用 */}
        <FadeIn delay={60} direction="up">
          <div
            style={{
              transform: `scale(${comboEntry})`,
              padding: "16px 40px",
              borderRadius: 16,
              background: "linear-gradient(135deg, rgba(217, 119, 6, 0.2), rgba(59, 130, 246, 0.2))",
              border: "1px solid rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ fontSize: 28 }}>🤝</span>
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.text,
              }}
            >
              最佳方案 → 两者并用
            </span>
          </div>
        </FadeIn>

        {/* 详细条目 */}
        <FadeIn delay={120} direction="up">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
              alignItems: "center",
            }}
          >
            {[
              { text: "写代码 → Claude Code", color: COLORS.claudeCode },
              { text: "自动化日常 → OpenClaw", color: COLORS.openClaw },
              { text: "最佳方案 → 两者并用", color: COLORS.green },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 24,
                  color: item.color,
                  padding: "6px 16px",
                }}
              >
                {item.text}
              </div>
            ))}
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
