import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT } from "../constants";

export const BarChart: React.FC<{
  readonly data: ReadonlyArray<{
    readonly label: string;
    readonly value: number;
    readonly color: string;
  }>;
  readonly maxValue: number;
  readonly delay?: number;
  readonly height?: number;
}> = ({ data, maxValue, delay = 10, height = 280 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 60,
        height,
      }}
    >
      {data.map((item, i) => {
        const barProgress = spring({
          frame: frame - delay - i * 10,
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
              gap: 12,
            }}
          >
            <div
              style={{
                width: 100,
                height: barHeight,
                backgroundColor: item.color,
                borderRadius: "8px 8px 0 0",
                transition: "height 0.3s",
              }}
            />
            <div
              style={{
                fontFamily: FONT.sans,
                fontSize: 24,
                color: COLORS.textMuted,
                textAlign: "center",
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
