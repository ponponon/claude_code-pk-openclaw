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
import { SectionTitle } from "./components/SplitScreen";

// S08 模型灵活性与本地部署 12s = 360f
export const S08ModelFlexibility: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S08;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // 模型切换动画
  const models = [
    { emoji: "🟢", name: "GPT-4", startFrame: 80 },
    { emoji: "🔵", name: "DeepSeek", startFrame: 120 },
    { emoji: "🟡", name: "通义千问", startFrame: 160 },
    { emoji: "🟣", name: "Ollama", startFrame: 200 },
  ];

  const currentModelIdx = models.reduce((acc, m, i) => {
    if (frame >= m.startFrame) return i;
    return acc;
  }, -1);

  // 离线盾牌
  const shieldEntry = spring({
    frame: frame - 240,
    fps,
    config: { damping: 100 },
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
          <SectionTitle>模型灵活性</SectionTitle>
        </FadeIn>

        {/* 左右分屏 */}
        <div
          style={{
            display: "flex",
            width: "100%",
            gap: 60,
            justifyContent: "center",
            alignItems: "stretch",
          }}
        >
          {/* 左侧 Claude Code：锁定 */}
          <FadeIn delay={10} direction="right">
            <div
              style={{
                width: 400,
                padding: 30,
                borderRadius: 20,
                backgroundColor: "rgba(217, 119, 6, 0.08)",
                border: "1px solid rgba(217, 119, 6, 0.2)",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
              }}
            >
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
              {/* 锁图标 */}
              <div
                style={{
                  fontSize: 80,
                }}
              >
                🔒
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 22,
                  color: COLORS.red,
                }}
              >
                锁定 Anthropic
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 22,
                  color: COLORS.textMuted,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                ☁️ 必须联网
              </div>
            </div>
          </FadeIn>

          {/* 右侧 OpenClaw：自由切换 */}
          <FadeIn delay={10} direction="left">
            <div
              style={{
                width: 400,
                padding: 30,
                borderRadius: 20,
                backgroundColor: "rgba(59, 130, 246, 0.08)",
                border: "1px solid rgba(59, 130, 246, 0.2)",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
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

              {/* 模型切换动画 */}
              <div
                style={{
                  height: 120,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                {currentModelIdx >= 0 && currentModelIdx < models.length && (
                  <div
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 36,
                      fontWeight: 700,
                      color: COLORS.primary,
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <span style={{ fontSize: 40 }}>{models[currentModelIdx].emoji}</span>
                    {models[currentModelIdx].name}
                  </div>
                )}
                {currentModelIdx >= models.length && (
                  <div
                    style={{
                      transform: `scale(${shieldEntry})`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span style={{ fontSize: 60 }}>🛡️</span>
                    <span style={{ fontFamily: FONT.sans, fontSize: 24, color: COLORS.green, fontWeight: 700 }}>
                      离线模式
                    </span>
                  </div>
                )}
              </div>

              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 22,
                  color: COLORS.green,
                }}
              >
                模型自由切换
              </div>
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 22,
                  color: COLORS.textMuted,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                💻 可本地离线
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={260} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 24,
              color: COLORS.textMuted,
              textAlign: "center",
            }}
          >
            数据主权完全在你手中
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
