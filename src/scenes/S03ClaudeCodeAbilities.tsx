import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { COLORS, FONT, FONT_SIZE, SPACING, SCENE_DURATIONS } from "./constants";
import { FadeIn } from "./components/FadeIn";
import { TagList } from "./components/TagList";
import { SectionTitle } from "./components/SplitScreen";

// S03 Claude Code 能力介绍 10s (竖屏 - 大号)
export const S03ClaudeCodeAbilities: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = SCENE_DURATIONS.S03;

  const fadeOut = interpolate(frame, [duration - 20, duration], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const abilityTags = [
    { icon: "✅", label: "读写代码", positive: true },
    { icon: "✅", label: "运行命令", positive: true },
    { icon: "✅", label: "执行测试", positive: true },
    { icon: "✅", label: "Git 操作", positive: true },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, opacity: fadeOut }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: `${120}px ${SPACING.lg}px ${SPACING.xl}px`,
          gap: SPACING.section,
        }}
      >
        <FadeIn delay={5}>
          <SectionTitle>Claude Code 能做什么？</SectionTitle>
        </FadeIn>

        {/* 终端模拟 - 撑满 */}
        <FadeIn delay={10} direction="up">
          <div style={{
            width: 1000, backgroundColor: "#1e1e2e", borderRadius: 24,
            border: "3px solid #313244", overflow: "hidden",
          }}>
            <div style={{
              padding: `${SPACING.md}px ${SPACING.lg}px`,
              backgroundColor: "#181825", display: "flex", gap: 12,
            }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: "#f38ba8" }} />
              <div style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: "#f9e2af" }} />
              <div style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: "#a6e3a1" }} />
            </div>
            <div style={{ padding: SPACING.lg, fontFamily: FONT.mono, fontSize: FONT_SIZE.mono, color: "#cdd6f4" }}>
              <div style={{ color: COLORS.claudeCode, marginBottom: 12, fontSize: FONT_SIZE.caption }}>// Claude Code 工作区</div>
              <div style={{ marginBottom: 10 }}>$ claude-code read src/</div>
              <div style={{ marginBottom: 10, color: "#a6e3a1" }}>✓ 读取 42 个文件</div>
              <div style={{ marginBottom: 10 }}>$ npm test</div>
              <div style={{ marginBottom: 10, color: "#a6e3a1" }}>✓ 18 tests passed</div>
              <div style={{ marginBottom: 10 }}>$ git commit -m "fix"</div>
              <div style={{ color: "#a6e3a1" }}>✓ 提交成功</div>
            </div>
          </div>
        </FadeIn>

        {/* 能力标签 */}
        <FadeIn delay={30}>
          <TagList items={abilityTags} staggerDelay={12} baseDelay={20} />
        </FadeIn>

        <FadeIn delay={100} direction="up">
          <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.caption, color: COLORS.textMuted, textAlign: "center" }}>
            专注软件开发 · 仅限代码和构建流程
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
