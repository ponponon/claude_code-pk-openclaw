import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, FONT_SIZE, SPACING } from "../constants";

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
        gap: SPACING.xs,
        padding: `${SPACING.sm}px ${SPACING.md}px`,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.06)",
        border: "2px solid rgba(255,255,255,0.12)",
        transform: `scale(${scale})`,
        minWidth: 140,
      }}
    >
      <span style={{ fontSize: 48 }}>{emoji}</span>
      <span
        style={{
          fontFamily: FONT.sans,
          fontSize: FONT_SIZE.caption,
          color: COLORS.textMuted,
        }}
      >
        {label}
      </span>
    </div>
  );
};
