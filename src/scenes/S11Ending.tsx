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

// S11 结尾 5s (竖屏)
export const S11Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S11;

  const bgPulse = interpolate(frame, [0, duration], [0, 1]);

  const icons = [
    { emoji: "👍", label: "点赞", delay: 20 },
    { emoji: "⭐", label: "收藏", delay: 30 },
    { emoji: "🔔", label: "关注", delay: 40 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${135 + bgPulse * 45}deg, #0f0f1a, #1a1a3e, #0f1a2e)`,
      }}
    >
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
        <FadeIn delay={10} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.subtitle,
              fontWeight: 700,
              color: COLORS.text,
              textAlign: "center",
            }}
          >
            理解边界，发挥价值
          </div>
        </FadeIn>

        {/* 三连图标 */}
        <div
          style={{
            display: "flex",
            gap: SPACING.xl,
            justifyContent: "center",
          }}
        >
          {icons.map((icon) => {
            const iconScale = spring({
              frame: frame - icon.delay,
              fps,
              config: { damping: 12, mass: 0.5 },
            });

            return (
              <div
                key={icon.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: SPACING.sm,
                  transform: `scale(${iconScale})`,
                }}
              >
                <div
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    backgroundColor: "rgba(255,255,255,0.08)",
                    border: "2px solid rgba(255,255,255,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 52,
                  }}
                >
                  {icon.emoji}
                </div>
                <span
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: FONT_SIZE.caption,
                    color: COLORS.textMuted,
                  }}
                >
                  {icon.label}
                </span>
              </div>
            );
          })}
        </div>

        <FadeIn delay={60} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.caption,
              color: COLORS.textMuted,
              textAlign: "center",
            }}
          >
            关注我，了解更多 AI 工具对比
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
