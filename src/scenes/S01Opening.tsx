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

// S01 开场标题 5s = 150f
export const S01Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S01;

  // 结尾淡出
  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // VS 闪电脉冲
  const pulse = spring({
    frame: frame - 30,
    fps,
    config: { damping: 10, mass: 0.3 },
  });
  const pulseScale = interpolate(pulse, [0, 1], [0.5, 1]);

  // logo 弹入
  const leftEntry = spring({ frame: frame - 10, fps, config: { damping: 100 } });
  const rightEntry = spring({ frame: frame - 20, fps, config: { damping: 100 } });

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
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          gap: 80,
        }}
      >
        {/* 左侧 Claude Code */}
        <FadeIn delay={5} direction="right">
          <div
            style={{
              transform: `translateX(${interpolate(leftEntry, [0, 1], [-100, 0])}px)`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 160,
                height: 160,
                borderRadius: 32,
                backgroundColor: "rgba(217, 119, 6, 0.2)",
                border: "2px solid rgba(217, 119, 6, 0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 64,
                margin: "0 auto 20px",
              }}
            >
              ⌨️
            </div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.claudeCode,
              }}
            >
              Claude Code
            </div>
          </div>
        </FadeIn>

        {/* 中间 VS */}
        <div
          style={{
            transform: `scale(${pulseScale})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              background: "linear-gradient(135deg, COLORS.claudeCode, COLORS.openClaw)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 40px rgba(79, 140, 255, 0.4)",
            }}
          >
            <span
              style={{
                fontFamily: FONT.sans,
                fontSize: 40,
                fontWeight: 900,
                color: COLORS.text,
              }}
            >
              VS
            </span>
          </div>
        </div>

        {/* 右侧 OpenClaw */}
        <FadeIn delay={15} direction="left">
          <div
            style={{
              transform: `translateX(${interpolate(rightEntry, [0, 1], [100, 0])}px)`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 160,
                height: 160,
                borderRadius: 32,
                backgroundColor: "rgba(59, 130, 246, 0.2)",
                border: "2px solid rgba(59, 130, 246, 0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 64,
                margin: "0 auto 20px",
              }}
            >
              🦞
            </div>
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.openClaw,
              }}
            >
              OpenClaw
            </div>
          </div>
        </FadeIn>
      </AbsoluteFill>

      {/* 底部副标题 */}
      <FadeIn delay={40} direction="up">
        <div
          style={{
            position: "absolute",
            bottom: 120,
            width: "100%",
            textAlign: "center",
            fontFamily: FONT.sans,
            fontSize: 36,
            color: COLORS.textMuted,
          }}
        >
          操作系统控制能力对比
        </div>
      </FadeIn>
    </AbsoluteFill>
  );
};
