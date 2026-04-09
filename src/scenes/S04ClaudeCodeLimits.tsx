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
import { TagList } from "./components/TagList";
import { SectionTitle } from "./components/SplitScreen";

// S04 Claude Code 局限性 8s (竖屏)
export const S04ClaudeCodeLimits: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S04;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const sandboxPulse = spring({
    frame: frame - 10,
    fps,
    config: { damping: 10, mass: 0.5 },
  });

  const limitTags = [
    { icon: "❌", label: "管理邮件", positive: false },
    { icon: "❌", label: "控制智能家居", positive: false },
    { icon: "❌", label: "日历操作", positive: false },
    { icon: "❌", label: "系统级自动化", positive: false },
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
          <SectionTitle style={{ color: COLORS.red }}>Claude Code 做不到</SectionTitle>
        </FadeIn>

        {/* 沙盒图标（大） */}
        <FadeIn delay={10}>
          <div
            style={{
              transform: `scale(${interpolate(sandboxPulse, [0, 1], [0.8, 1])})`,
              width: 180,
              height: 180,
              borderRadius: 32,
              backgroundColor: "rgba(239, 68, 68, 0.1)",
              border: "3px solid rgba(239, 68, 68, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 90,
            }}
          >
            🏖️
          </div>
        </FadeIn>

        <FadeIn delay={15} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.caption,
              color: COLORS.textMuted,
              textAlign: "center",
            }}
          >
            运行在沙盒环境 · 权限严格受限
          </div>
        </FadeIn>

        {/* 禁止标签 */}
        <FadeIn delay={30}>
          <TagList items={limitTags} staggerDelay={10} baseDelay={10} />
        </FadeIn>

        <FadeIn delay={80} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.body,
              color: COLORS.textMuted,
              textAlign: "center",
              fontStyle: "italic",
            }}
          >
            它不是你的操作系统管家
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
