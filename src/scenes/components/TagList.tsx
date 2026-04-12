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
        gap: 16,
        padding: `${SPACING.md}px ${SPACING.lg}px`,
        borderRadius: 20,
        backgroundColor: positive
          ? "rgba(34, 197, 94, 0.15)"
          : "rgba(239, 68, 68, 0.15)",
        border: `3px solid ${positive ? "rgba(34, 197, 94, 0.35)" : "rgba(239, 68, 68, 0.35)"}`,
        transform: `scale(${scale})`,
        fontFamily: FONT.sans,
        fontSize: FONT_SIZE.label,
        color: positive ? COLORS.green : COLORS.red,
      }}
    >
      <span style={{ fontSize: 40 }}>{icon}</span>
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
        gap: SPACING.md,
        justifyContent: "center",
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
