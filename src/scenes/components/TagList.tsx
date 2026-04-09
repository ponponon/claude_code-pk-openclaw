import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT } from "../constants";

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
        gap: 10,
        padding: "10px 20px",
        borderRadius: 12,
        backgroundColor: positive
          ? "rgba(34, 197, 94, 0.15)"
          : "rgba(239, 68, 68, 0.15)",
        border: `1px solid ${positive ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)"}`,
        transform: `scale(${scale})`,
        fontFamily: FONT.sans,
        fontSize: 28,
        color: positive ? COLORS.green : COLORS.red,
      }}
    >
      <span style={{ fontSize: 24 }}>{icon}</span>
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
        gap: 12,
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
