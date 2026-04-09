import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { COLORS, FONT, SCENE_DURATIONS } from "./constants";
import { FadeIn } from "./components/FadeIn";
import { TagList } from "./components/TagList";
import { SectionTitle } from "./components/SplitScreen";

// S03 Claude Code 能力介绍 10s = 300f
export const S03ClaudeCodeAbilities: React.FC = () => {
  const frame = useCurrentFrame();
  const duration = SCENE_DURATIONS.S03;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const abilityTags = [
    { icon: "✅", label: "读写代码", positive: true },
    { icon: "✅", label: "运行命令", positive: true },
    { icon: "✅", label: "执行测试", positive: true },
    { icon: "✅", label: "Git 操作", positive: true },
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
          <SectionTitle>Claude Code 能做什么？</SectionTitle>
        </FadeIn>

        {/* 左右布局：左侧终端，右侧标签 */}
        <div
          style={{
            display: "flex",
            width: "100%",
            gap: 60,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* 左侧终端模拟 */}
          <FadeIn delay={10} direction="right">
            <div
              style={{
                width: 480,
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
                  display: "flex",
                  gap: 8,
                }}
              >
                <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#f38ba8" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#f9e2af" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#a6e3a1" }} />
              </div>
              <div style={{ padding: 20, fontFamily: FONT.mono, fontSize: 16, color: "#cdd6f4" }}>
                <div style={{ color: COLORS.claudeCode, marginBottom: 8 }}>// Claude Code 工作区</div>
                <div style={{ marginBottom: 6 }}>$ claude-code read src/</div>
                <div style={{ marginBottom: 6, color: "#a6e3a1" }}>✓ 读取 42 个文件</div>
                <div style={{ marginBottom: 6 }}>$ npm test</div>
                <div style={{ marginBottom: 6, color: "#a6e3a1" }}>✓ 18 tests passed</div>
                <div style={{ marginBottom: 6 }}>$ git commit -m "fix"</div>
                <div style={{ color: "#a6e3a1" }}>✓ 提交成功</div>
              </div>
            </div>
          </FadeIn>

          {/* 右侧能力标签 */}
          <FadeIn delay={20} direction="left">
            <TagList items={abilityTags} staggerDelay={12} baseDelay={30} />
          </FadeIn>
        </div>

        <FadeIn delay={100} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 24,
              color: COLORS.textMuted,
              textAlign: "center",
            }}
          >
            专注软件开发 · 仅限代码和构建流程
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
