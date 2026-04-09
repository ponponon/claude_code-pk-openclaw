import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT } from "../constants";

export const IconCard: React.FC<{
  readonly emoji: string;
  readonly label: string;
  readonly delay?: number;
  readonly color?: string;
}> = ({ emoji, label, delay = 0, color = COLORS.primary }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 100, mass: 0.5 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        padding: "20px 28px",
        borderRadius: 16,
        backgroundColor: "rgba(255,255,255,0.05)",
        border: `1px solid rgba(255,255,255,0.1)`,
        transform: `scale(${scale})`,
      }}
    >
      <span style={{ fontSize: 40 }}>{emoji}</span>
      <span
        style={{
          fontFamily: FONT.sans,
          fontSize: 20,
          color: COLORS.textMuted,
        }}
      >
        {label}
      </span>
    </div>
  );
};
