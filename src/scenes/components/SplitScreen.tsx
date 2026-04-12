import React from "react";
import { COLORS, FONT, FONT_SIZE, SPACING } from "../constants";

// 竖屏上下堆叠
export const VStack: React.FC<{
  readonly children: React.ReactNode;
  readonly gap?: number;
  readonly align?: "center" | "flex-start" | "flex-end";
  readonly style?: React.CSSProperties;
}> = ({ children, gap = SPACING.md, align = "center", style }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align,
        gap,
        width: "100%",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const SectionTitle: React.FC<{
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({ children, style }) => {
  return (
    <div
      style={{
        fontFamily: FONT.sans,
        fontSize: FONT_SIZE.title,
        fontWeight: 700,
        color: COLORS.text,
        textAlign: "center",
        lineHeight: 1.2,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// 左右对比（紧凑间距）
export const SplitScreen: React.FC<{
  readonly left: React.ReactNode;
  readonly right: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({ left, right, style }) => {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        gap: SPACING.md,
        ...style,
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {left}
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {right}
      </div>
    </div>
  );
};
