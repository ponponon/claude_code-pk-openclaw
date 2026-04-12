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
import { Counter } from "./components/Counter";
import { BarChart } from "./components/BarChart";
import { SectionTitle } from "./components/SplitScreen";

// S09 社区技能生态 12s (竖屏 - 大号)
export const S09Ecosystem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S09;

  const fadeOut = interpolate(frame, [duration - 20, duration], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const skills = [
    { emoji: "🔍", label: "网页浏览" },
    { emoji: "📊", label: "数据分析" },
    { emoji: "🏠", label: "家居控制" },
    { emoji: "🛠️", label: "自编写技能" },
  ];

  const nodeCount = 24;
  const nodes = Array.from({ length: nodeCount }, (_, i) => ({
    angle: (i / nodeCount) * Math.PI * 2,
    radius: 180 + (i % 3) * 80,
    delay: 20 + i * 3,
  }));

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, opacity: fadeOut }}>
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: `${100}px ${SPACING.lg}px ${SPACING.xl}px`,
          gap: SPACING.lg,
        }}
      >
        <FadeIn delay={5}>
          <SectionTitle>技能生态</SectionTitle>
        </FadeIn>

        {/* 中心 logo + 星图 + 计数器 */}
        <div style={{
          position: "relative", width: 680, height: 480,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {nodes.map((node, i) => {
            const nodeScale = spring({ frame: frame - node.delay, fps, config: { damping: 100 } });
            const x = Math.cos(node.angle) * node.radius;
            const y = Math.sin(node.angle) * node.radius;
            return (
              <div key={i} style={{
                position: "absolute", left: "50%", top: "50%",
                width: 12, height: 12, borderRadius: "50%",
                backgroundColor: `rgba(79, 140, 255, ${0.3 + (i % 3) * 0.2})`,
                transform: `translate(calc(-50% + ${x * nodeScale}px), calc(-50% + ${y * nodeScale}px))`,
                opacity: nodeScale,
              }} />
            );
          })}

          <div style={{ fontSize: 72, zIndex: 10 }}>🦞</div>

          <div style={{ position: "absolute", bottom: 20, width: "100%", textAlign: "center", zIndex: 10 }}>
            <FadeIn delay={30}>
              <Counter to={5700} delay={40} suffix="+" color={COLORS.primary} />
              <div style={{ fontFamily: FONT.sans, fontSize: FONT_SIZE.caption, color: COLORS.textMuted }}>
                社区技能插件
              </div>
            </FadeIn>
          </div>
        </div>

        {/* 技能网格 - 撑满 */}
        <FadeIn delay={80}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: SPACING.md, width: "100%",
          }}>
            {skills.map((s, i) => {
              const isLast = i === skills.length - 1;
              const tagScale = spring({ frame: frame - 100 - i * 12, fps, config: { damping: 100 } });
              return (
                <div key={s.label} style={{
                  display: "flex", alignItems: "center", gap: SPACING.md,
                  padding: `${SPACING.lg}px ${SPACING.xl}px`,
                  borderRadius: 20,
                  backgroundColor: isLast ? "rgba(249, 115, 22, 0.15)" : "rgba(79, 140, 255, 0.1)",
                  border: `3px solid ${isLast ? "rgba(249, 115, 22, 0.3)" : "rgba(79, 140, 255, 0.2)"}`,
                  transform: `scale(${tagScale})`, justifyContent: "center",
                }}>
                  <span style={{ fontSize: 44 }}>{s.emoji}</span>
                  <span style={{
                    fontFamily: FONT.sans, fontSize: FONT_SIZE.label,
                    color: isLast ? COLORS.accent : COLORS.text,
                    fontWeight: isLast ? 700 : 400,
                  }}>{s.label}</span>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* 柱状图 */}
        <FadeIn delay={160} direction="up">
          <BarChart
            data={[
              { label: "Claude Code", value: 0, color: COLORS.claudeCode },
              { label: "OpenClaw", value: 5700, color: COLORS.openClaw },
            ]}
            maxValue={7000} delay={170} height={160}
          />
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
