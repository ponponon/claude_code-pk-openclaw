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

// S02 悬念引入 6s (竖屏)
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

  const banScale = spring({
    frame: frame - 70,
    fps,
    config: { damping: 12, mass: 0.5 },
  });

  const terminalLines = [
    "$ claude-code --help",
    "> 读写代码... ✅",
    "> 运行命令... ✅",
    "> 控制操作系统... ❌",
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
        {/* 终端窗口 */}
        <FadeIn delay={5}>
          <div
            style={{
              width: 880,
              backgroundColor: "#1e1e2e",
              borderRadius: 20,
              border: "2px solid #313244",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div
              style={{
                padding: `${SPACING.sm}px ${SPACING.md}px`,
                backgroundColor: "#181825",
                display: "flex",
                gap: 10,
                alignItems: "center",
              }}
            >
              <div style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: "#f38ba8" }} />
              <div style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: "#f9e2af" }} />
              <div style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: "#a6e3a1" }} />
              <span style={{ fontFamily: FONT.mono, fontSize: FONT_SIZE.caption, color: COLORS.textMuted, marginLeft: 16 }}>Terminal</span>
            </div>
            <div style={{ padding: SPACING.md, fontFamily: FONT.mono, fontSize: FONT_SIZE.mono, color: "#cdd6f4" }}>
              {terminalLines.map((line, i) => {
                const startFrame = 15 + i * 25;
                const charsToShow = Math.max(0, Math.floor((frame - startFrame) * 1.5));
                if (charsToShow <= 0) return null;
                const isError = line.includes("❌");
                return (
                  <div
                    key={i}
                    style={{
                      marginBottom: 10,
                      color: isError ? COLORS.red : "#a6e3a1",
                    }}
                  >
                    {line.slice(0, charsToShow)}
                    {charsToShow < line.length && <span>▎</span>}
                  </div>
                );
              })}
            </div>

            {/* 禁止覆盖层 */}
            {frame > 80 && (
              <div
                style={{
                  position: "absolute",
                  top: 0, left: 0, right: 0, bottom: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(0,0,0,0.5)",
                }}
              >
                <div style={{ transform: `scale(${banScale})`, fontSize: 140 }}>🚫</div>
              </div>
            )}
          </div>
        </FadeIn>

        {/* 问题 */}
        <FadeIn delay={50} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.body,
              color: COLORS.text,
              textAlign: "center",
              lineHeight: 1.5,
            }}
          >
            Claude Code 能直接操控操作系统吗？
          </div>
        </FadeIn>

        <FadeIn delay={80} direction="up">
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: FONT_SIZE.hero,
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
