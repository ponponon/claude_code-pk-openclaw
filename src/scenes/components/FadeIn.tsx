import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type FadeDirection = "up" | "down" | "left" | "right" | "none";

export const FadeIn: React.FC<{
  readonly children: React.ReactNode;
  readonly delay?: number;
  readonly direction?: FadeDirection;
  readonly distance?: number;
  readonly style?: React.CSSProperties;
}> = ({ children, delay = 0, direction = "up", distance = 30, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 100, mass: 0.5 },
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);

  const translateMap: Record<FadeDirection, string> = {
    up: `translateY(${interpolate(progress, [0, 1], [distance, 0])}px)`,
    down: `translateY(${interpolate(progress, [0, 1], [-distance, 0])}px)`,
    left: `translateX(${interpolate(progress, [0, 1], [distance, 0])}px)`,
    right: `translateX(${interpolate(progress, [0, 1], [-distance, 0])}px)`,
    none: "none",
  };

  return (
    <div
      style={{
        opacity,
        transform: translateMap[direction],
        ...style,
      }}
    >
      {children}
    </div>
  );
};
