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

// S02 悬念引入 6s = 180f
export const S02Suspense: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S02;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // 禁止符号弹出
  const banScale = spring({
    frame: frame - 60,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  // 终端打字效果
  const terminalLines = [
    "$ claude-code --help",
    "> 读写代码... ✅",
    "> 运行命令... ✅",
    "> 控制操作系统... ❌",
  ];
  const charsPerFrame = 1.5;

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
        }}
      >
        {/* 终端窗口 */}
        <FadeIn delay={5}>
          <div
            style={{
              width: 700,
              backgroundColor: "#1e1e2e",
              borderRadius: 16,
              border: "1px solid #313244",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* 终端标题栏 */}
            <div
              style={{
                padding: "12px 16px",
                backgroundColor: "#181825",
                display: "flex",
                gap: 8,
                alignItems: "center",
              }}
            >
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#f38ba8" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#f9e2af" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#a6e3a1" }} />
              <span style={{ fontFamily: FONT.mono, fontSize: 14, color: COLORS.textMuted, marginLeft: 12 }}>Terminal</span>
            </div>

            {/* 终端内容 */}
            <div style={{ padding: 20, fontFamily: FONT.mono, fontSize: 20, color: "#cdd6f4" }}>
              {terminalLines.map((line, i) => {
                const startFrame = 15 + i * 25;
                const charsToShow = Math.max(0, Math.floor((frame - startFrame) * charsPerFrame));
                if (charsToShow <= 0) return null;
                const displayText = line.slice(0, charsToShow);
                const isError = line.includes("❌");

                return (
                  <div
                    key={i}
                    style={{
                      marginBottom: 8,
                      color: isError ? COLORS.red : "#a6e3a1",
                    }}
                  >
                    {displayText}
                    {charsToShow < line.length && (
                      <span style={{ animation: "blink 0.5s infinite" }}>▎</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 禁止覆盖层 */}
            {frame > 80 && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(0,0,0,0.5)",
                }}
              >
                <div
                  style={{
                    transform: `scale(${banScale})`,
                    fontSize: 120,
                  }}
                >
                  🚫
                </div>
              </div>
            )}
          </div>
        </FadeIn>

        {/* 问题文字 */}
        <FadeIn delay={50} direction="up">
          <div
            style={{
              marginTop: 40,
              fontFamily: FONT.sans,
              fontSize: 36,
              color: COLORS.text,
              textAlign: "center",
            }}
          >
            Claude Code 能直接操控操作系统吗？
          </div>
        </FadeIn>

        <FadeIn delay={80} direction="up">
          <div
            style={{
              marginTop: 16,
              fontFamily: FONT.sans,
              fontSize: 48,
              fontWeight: 700,
              color: COLORS.red,
              textAlign: "center",
            }}
          >
            ❌ 不能
          </div>
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
