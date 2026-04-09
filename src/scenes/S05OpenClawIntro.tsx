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

// S05 OpenClaw 登场 10s (竖屏)
export const S05OpenClawIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S05;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const logoEntry = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, mass: 0.4 },
  });

  const platforms = [
    { emoji: "💬", name: "WhatsApp" },
    { emoji: "✈️", name: "Telegram" },
    { emoji: "📋", name: "Slack" },
    { emoji: "🎮", name: "Discord" },
    { emoji: "📡", name: "Signal" },
  ];

  const orbitRadius = 260;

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
        {/* 中心 logo + 环绕图标 */}
        <div
          style={{
            position: "relative",
            width: 640,
            height: 640,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* 中心龙虾 */}
          <div
            style={{
              transform: `scale(${logoEntry})`,
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 96,
              boxShadow: "0 0 80px rgba(59, 130, 246, 0.5)",
              zIndex: 10,
            }}
          >
            🦞
          </div>

          {/* 环绕平台 */}
          {platforms.map((platform, i) => {
            const angle = (i / platforms.length) * Math.PI * 2 - Math.PI / 2;
            const orbitProgress = spring({
              frame: frame - 30 - i * 8,
              fps,
              config: { damping: 100 },
            });
            const rotation = interpolate(frame, [0, duration], [0, Math.PI * 0.4]);
            const currentAngle = angle + rotation;
            const x = Math.cos(currentAngle) * orbitRadius * orbitProgress;
            const y = Math.sin(currentAngle) * orbitRadius * orbitProgress;

            return (
              <div
                key={platform.name}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  opacity: orbitProgress,
                  zIndex: 5,
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 20,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    border: "2px solid rgba(255,255,255,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 40,
                  }}
                >
                  {platform.emoji}
                </div>
              </div>
            );
          })}
        </div>

        {/* 文字 */}
        <FadeIn delay={60} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.subtitle,
              fontWeight: 700,
              color: COLORS.openClaw,
              textAlign: "center",
            }}
          >
            OpenClaw：你的 AI 操作系统
          </div>
        </FadeIn>

        <FadeIn delay={90} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.body,
              color: COLORS.textMuted,
              textAlign: "center",
              display: "flex",
              gap: SPACING.md,
            }}
          >
            <span style={{ color: COLORS.green }}>开源</span>
            <span style={{ color: COLORS.textMuted }}>·</span>
            <span style={{ color: COLORS.primary }}>自主</span>
            <span style={{ color: COLORS.textMuted }}>·</span>
            <span style={{ color: COLORS.accent }}>全能</span>
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
