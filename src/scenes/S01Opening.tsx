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

// S01 开场标题 5s (竖屏)
export const S01Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S01;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const pulse = spring({ frame: frame - 25, fps, config: { damping: 10, mass: 0.3 } });
  const pulseScale = interpolate(pulse, [0, 1], [0.6, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, opacity: fadeOut }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: SPACING.xl,
          gap: SPACING.xl,
        }}
      >
        {/* 上方 Claude Code */}
        <FadeIn delay={5} direction="down">
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: 180,
                height: 180,
                borderRadius: 36,
                backgroundColor: "rgba(217, 119, 6, 0.2)",
                border: "3px solid rgba(217, 119, 6, 0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 80,
                margin: "0 auto",
              }}
            >
              ⌨️
            </div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: FONT_SIZE.subtitle,
                fontWeight: 700,
                color: COLORS.claudeCode,
                marginTop: SPACING.sm,
              }}
            >
              Claude Code
            </div>
          </div>
        </FadeIn>

        {/* 中间 VS */}
        <div style={{ transform: `scale(${pulseScale})` }}>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #d97706, #3b82f6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 60px rgba(79, 140, 255, 0.5)",
            }}
          >
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 48,
                fontWeight: 900,
                color: COLORS.text,
              }}
            >
              VS
            </span>
          </div>
        </div>

        {/* 下方 OpenClaw */}
        <FadeIn delay={15} direction="up">
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: 180,
                height: 180,
                borderRadius: 36,
                backgroundColor: "rgba(59, 130, 246, 0.2)",
                border: "3px solid rgba(59, 130, 246, 0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 80,
                margin: "0 auto",
              }}
            >
              🦞
            </div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: FONT_SIZE.subtitle,
                fontWeight: 700,
                color: COLORS.openClaw,
                marginTop: SPACING.sm,
              }}
            >
              OpenClaw
            </div>
          </div>
        </FadeIn>

        {/* 底部副标题 */}
        <FadeIn delay={40} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.body,
              color: COLORS.textMuted,
              textAlign: "center",
              marginTop: SPACING.md,
            }}
          >
            操作系统控制能力对比
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
