import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { COLORS, FONT, SCENE_DURATIONS } from "./constants";
import { FadeIn } from "./components/FadeIn";
import { IconCard } from "./components/IconCard";
import { SectionTitle } from "./components/SplitScreen";

// S06 跨平台个人助理 12s = 360f
export const S06CrossPlatform: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = SCENE_DURATIONS.S06;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // 箭头动画进度
  const arrowProgress = interpolate(frame, [60, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const features = [
    { emoji: "📧", label: "邮件管理" },
    { emoji: "📅", label: "日历调度" },
    { emoji: "🏠", label: "智能家居" },
    { emoji: "🌐", label: "网页浏览" },
  ];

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
          <SectionTitle>跨平台个人助理</SectionTitle>
        </FadeIn>

        {/* 左侧聊天 → 右侧执行 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
            width: "100%",
          }}
        >
          {/* 聊天窗口 */}
          <FadeIn delay={15} direction="right">
            <div
              style={{
                width: 420,
                backgroundColor: "#1e1e2e",
                borderRadius: 16,
                border: "1px solid #313244",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "12px 16px",
                  backgroundColor: "#181825",
                  fontFamily: FONT.sans,
                  fontSize: 16,
                  color: COLORS.textMuted,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                ✈️ Telegram
              </div>
              <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { text: "帮我整理今天的邮件", isUser: true, showAt: 20 },
                  { text: "📧 已整理 12 封邮件", isUser: false, showAt: 50 },
                  { text: "3 点有冲突，调整日历", isUser: true, showAt: 80 },
                  { text: "📅 已调整并通知参会者", isUser: false, showAt: 110 },
                ].map((msg, i) => {
                  const msgVisible = frame >= msg.showAt;
                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        justifyContent: msg.isUser ? "flex-end" : "flex-start",
                        opacity: msgVisible ? 1 : 0,
                        transition: "opacity 0.3s",
                      }}
                    >
                      <div
                        style={{
                          padding: "10px 16px",
                          borderRadius: 16,
                          backgroundColor: msg.isUser
                            ? "rgba(59,130,246,0.3)"
                            : "rgba(255,255,255,0.08)",
                          fontFamily: FONT.sans,
                          fontSize: 18,
                          color: msg.isUser ? COLORS.text : "#a6e3a1",
                          maxWidth: 280,
                        }}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>

          {/* 箭头 */}
          <FadeIn delay={60}>
            <div
              style={{
                fontSize: 40,
                color: COLORS.primary,
                transform: `translateX(${arrowProgress * 20}px)`,
              }}
            >
              →
            </div>
          </FadeIn>

          {/* 执行面板 */}
          <FadeIn delay={70} direction="left">
            <div
              style={{
                width: 340,
                backgroundColor: "#1e1e2e",
                borderRadius: 16,
                border: "1px solid #313244",
                padding: 24,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 20,
                  color: COLORS.textMuted,
                  textAlign: "center",
                  marginBottom: 8,
                }}
              >
                🦞 OpenClaw 执行
              </div>
              {features.map((f, i) => (
                <IconCard
                  key={f.label}
                  emoji={f.emoji}
                  label={f.label}
                  delay={90 + i * 20}
                  color={COLORS.primary}
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
