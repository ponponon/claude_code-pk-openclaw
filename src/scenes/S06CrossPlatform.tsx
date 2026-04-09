import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { COLORS, FONT, FONT_SIZE, SPACING, SCENE_DURATIONS } from "./constants";
import { FadeIn } from "./components/FadeIn";
import { SectionTitle } from "./components/SplitScreen";

// S06 跨平台个人助理 12s (竖屏 - 上下布局)
export const S06CrossPlatform: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = SCENE_DURATIONS.S06;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const features = [
    { emoji: "📧", label: "邮件管理" },
    { emoji: "📅", label: "日历调度" },
    { emoji: "🏠", label: "智能家居" },
    { emoji: "🌐", label: "网页浏览" },
  ];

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
          <SectionTitle>跨平台个人助理</SectionTitle>
        </FadeIn>

        {/* 聊天窗口（全宽） */}
        <FadeIn delay={15} direction="up">
          <div
            style={{
              width: 920,
              backgroundColor: "#1e1e2e",
              borderRadius: 20,
              border: "2px solid #313244",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: `${SPACING.sm}px ${SPACING.md}px`,
                backgroundColor: "#181825",
                fontFamily: FONT.sans,
                fontSize: FONT_SIZE.caption,
                color: COLORS.textMuted,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              ✈️ Telegram
            </div>
            <div style={{ padding: SPACING.md, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { text: "帮我整理今天的邮件", isUser: true, showAt: 20 },
                { text: "📧 已整理 12 封邮件", isUser: false, showAt: 50 },
                { text: "3 点有冲突，调整日历", isUser: true, showAt: 80 },
                { text: "📅 已调整并通知参会者", isUser: false, showAt: 110 },
              ].map((msg, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: msg.isUser ? "flex-end" : "flex-start",
                    opacity: frame >= msg.showAt ? 1 : 0,
                  }}
                >
                  <div
                    style={{
                      padding: `${SPACING.sm}px ${SPACING.md}px`,
                      borderRadius: 20,
                      backgroundColor: msg.isUser
                        ? "rgba(59,130,246,0.3)"
                        : "rgba(255,255,255,0.08)",
                      fontFamily: FONT.sans,
                      fontSize: FONT_SIZE.label,
                      color: msg.isUser ? COLORS.text : "#a6e3a1",
                      maxWidth: 600,
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* 箭头 */}
        <FadeIn delay={60}>
          <div style={{ fontSize: 48, color: COLORS.primary }}>⬇</div>
        </FadeIn>

        {/* 功能图标网格 */}
        <FadeIn delay={70} direction="up">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: SPACING.sm,
              width: "100%",
              padding: `0 ${SPACING.lg}px`,
            }}
          >
            {features.map((f, i) => {
              const visible = frame >= 90 + i * 15;
              return (
                <div
                  key={f.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: SPACING.sm,
                    padding: `${SPACING.md}px ${SPACING.lg}px`,
                    borderRadius: 20,
                    backgroundColor: "rgba(79, 140, 255, 0.08)",
                    border: "2px solid rgba(79, 140, 255, 0.2)",
                    opacity: visible ? 1 : 0,
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontSize: 44 }}>{f.emoji}</span>
                  <span
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: FONT_SIZE.label,
                      color: COLORS.text,
                    }}
                  >
                    {f.label}
                  </span>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
