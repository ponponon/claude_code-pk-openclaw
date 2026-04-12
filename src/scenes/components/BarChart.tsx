import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT, FONT_SIZE } from "../constants";

export const BarChart: React.FC<{
  readonly data: ReadonlyArray<{
    readonly label: string;
    readonly value: number;
    readonly color: string;
  }>;
  readonly maxValue: number;
  readonly delay?: number;
  readonly height?: number;
}> = ({ data, maxValue, delay = 10, height = 360 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 100,
        height,
      }}
    >
      {data.map((item, i) => {
        const barProgress = spring({
          frame: frame - delay - i * 12,
          fps,
          config: { damping: 100, mass: 0.5 },
        });

        const barHeight = interpolate(barProgress, [0, 1], [0, height * (item.value / maxValue)]);

        return (
          <div
            key={item.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                width: 160,
                height: barHeight,
                backgroundColor: item.color,
                borderRadius: "16px 16px 0 0",
              }}
            />
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: FONT_SIZE.caption,
                color: COLORS.textMuted,
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              {item.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
