import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, FONT_SIZE, SPACING } from "../constants";

export const TagItem: React.FC<{
  readonly icon: string;
  readonly label: string;
  readonly delay: number;
  readonly positive?: boolean;
}> = ({ icon, label, delay, positive = true }) => {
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
        alignItems: "center",
        gap: 14,
        padding: `${SPACING.sm}px ${SPACING.md}px`,
        borderRadius: 16,
        backgroundColor: positive
          ? "rgba(34, 197, 94, 0.15)"
          : "rgba(239, 68, 68, 0.15)",
        border: `2px solid ${positive ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)"}`,
        transform: `scale(${scale})`,
        fontFamily: FONT.sans,
        fontSize: FONT_SIZE.label,
        color: positive ? COLORS.green : COLORS.red,
      }}
    >
      <span style={{ fontSize: 32 }}>{icon}</span>
      <span>{label}</span>
    </div>
  );
};

export const TagList: React.FC<{
  readonly items: ReadonlyArray<{
    readonly icon: string;
    readonly label: string;
    readonly positive?: boolean;
  }>;
  readonly staggerDelay?: number;
  readonly baseDelay?: number;
}> = ({ items, staggerDelay = 8, baseDelay = 0 }) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: SPACING.sm,
        justifyContent: "center",
        padding: `0 ${SPACING.lg}px`,
      }}
    >
      {items.map((item, i) => (
        <TagItem
          key={item.label}
          icon={item.icon}
          label={item.label}
          positive={item.positive}
          delay={baseDelay + i * staggerDelay}
        />
      ))}
    </div>
  );
};
