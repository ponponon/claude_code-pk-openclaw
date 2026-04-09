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

// S05 OpenClaw 登场 10s = 300f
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

  // 龙虾 logo 弹入
  const logoEntry = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, mass: 0.4 },
  });

  // 环绕平台图标
  const platforms = [
    { emoji: "💬", name: "WhatsApp" },
    { emoji: "✈️", name: "Telegram" },
    { emoji: "📋", name: "Slack" },
    { emoji: "🎮", name: "Discord" },
    { emoji: "📡", name: "Signal" },
  ];

  const orbitRadius = 220;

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
        }}
      >
        {/* 中心龙虾 logo */}
        <div
          style={{
            transform: `scale(${logoEntry})`,
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 80,
            boxShadow: "0 0 60px rgba(59, 130, 246, 0.4)",
            position: "relative",
            zIndex: 10,
          }}
        >
          🦞
        </div>

        {/* 环绕平台图标 */}
        {platforms.map((platform, i) => {
          const angle = (i / platforms.length) * Math.PI * 2 - Math.PI / 2;
          const orbitProgress = spring({
            frame: frame - 30 - i * 8,
            fps,
            config: { damping: 100 },
          });

          const rotation = interpolate(frame, [0, duration], [0, Math.PI * 0.5]);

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
                  width: 70,
                  height: 70,
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                }}
              >
                {platform.emoji}
              </div>
            </div>
          );
        })}

        {/* 文字 */}
        <FadeIn delay={60} direction="up">
          <div
            style={{
              marginTop: 180,
              fontFamily: FONT.sans,
              fontSize: 44,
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
              marginTop: 16,
              fontFamily: FONT.sans,
              fontSize: 28,
              color: COLORS.textMuted,
              textAlign: "center",
              display: "flex",
              gap: 24,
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
