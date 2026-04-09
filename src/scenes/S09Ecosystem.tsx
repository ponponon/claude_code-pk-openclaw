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
import { Counter } from "./components/Counter";
import { BarChart } from "./components/BarChart";
import { SectionTitle } from "./components/SplitScreen";

// S09 社区技能生态 12s = 360f
export const S09Ecosystem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = SCENE_DURATIONS.S09;

  const fadeOut = interpolate(
    frame,
    [duration - 20, duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // 技能分类
  const skills = [
    { emoji: "🔍", label: "网页浏览" },
    { emoji: "📊", label: "数据分析" },
    { emoji: "🏠", label: "家居控制" },
    { emoji: "🛠️", label: "自编写技能" },
  ];

  // 星图节点
  const nodeCount = 20;
  const nodes = Array.from({ length: nodeCount }, (_, i) => ({
    angle: (i / nodeCount) * Math.PI * 2,
    radius: 120 + (i % 3) * 60,
    delay: 20 + i * 3,
  }));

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
          gap: 30,
        }}
      >
        <FadeIn delay={5}>
          <SectionTitle>技能生态</SectionTitle>
        </FadeIn>

        {/* 计数器 + 星图 */}
        <div
          style={{
            position: "relative",
            width: 500,
            height: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* 星图节点 */}
          {nodes.map((node, i) => {
            const nodeScale = spring({
              frame: frame - node.delay,
              fps,
              config: { damping: 100 },
            });
            const x = Math.cos(node.angle) * node.radius;
            const y = Math.sin(node.angle) * node.radius;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: `rgba(79, 140, 255, ${0.3 + (i % 3) * 0.2})`,
                  transform: `translate(calc(-50% + ${x * nodeScale}px), calc(-50% + ${y * nodeScale}px))`,
                  opacity: nodeScale,
                }}
              />
            );
          })}

          {/* 中心 logo */}
          <div
            style={{
              fontSize: 50,
              zIndex: 10,
            }}
          >
            🦞
          </div>

          {/* 计数器叠加 */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              width: "100%",
              textAlign: "center",
              zIndex: 10,
            }}
          >
            <FadeIn delay={30}>
              <Counter
                to={5700}
                delay={40}
                suffix="+"
                fontSize={64}
                color={COLORS.primary}
              />
              <div
                style={{
                  fontFamily: FONT.sans,
                  fontSize: 22,
                  color: COLORS.textMuted,
                }}
              >
                社区技能插件
              </div>
            </FadeIn>
          </div>
        </div>

        {/* 技能分类标签 */}
        <FadeIn delay={80}>
          <div
            style={{
              display: "flex",
              gap: 20,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {skills.map((s, i) => {
              const isLast = i === skills.length - 1;
              const tagScale = spring({
                frame: frame - 100 - i * 12,
                fps,
                config: { damping: 100 },
              });
              return (
                <div
                  key={s.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "12px 24px",
                    borderRadius: 12,
                    backgroundColor: isLast
                      ? "rgba(249, 115, 22, 0.15)"
                      : "rgba(79, 140, 255, 0.1)",
                    border: `1px solid ${isLast ? "rgba(249, 115, 22, 0.3)" : "rgba(79, 140, 255, 0.2)"}`,
                    transform: `scale(${tagScale})`,
                  }}
                >
                  <span style={{ fontSize: 24 }}>{s.emoji}</span>
                  <span
                    style={{
                      fontFamily: FONT.sans,
                      fontSize: 22,
                      color: isLast ? COLORS.accent : COLORS.text,
                      fontWeight: isLast ? 700 : 400,
                    }}
                  >
                    {s.label}
                  </span>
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
            maxValue={7000}
            delay={170}
            height={120}
          />
        </FadeIn>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
