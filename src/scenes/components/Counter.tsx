import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT, FONT_SIZE } from "../constants";

export const Counter: React.FC<{
  readonly from?: number;
  readonly to: number;
  readonly delay?: number;
  readonly suffix?: string;
  readonly fontSize?: number;
  readonly color?: string;
}> = ({ from = 0, to, delay = 0, suffix = "", fontSize = FONT_SIZE.counter, color = COLORS.primary }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 100, mass: 0.8 },
  });

  const value = Math.round(interpolate(progress, [0, 1], [from, to]));

  return (
    <div
      style={{
        fontFamily: FONT.sans,
        fontSize,
        fontWeight: 700,
        color,
        lineHeight: 1,
      }}
    >
      {value.toLocaleString()}
      {suffix}
    </div>
  );
};
