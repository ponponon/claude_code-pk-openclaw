import React from "react";
import { COLORS, FONT } from "../constants";

export const SplitScreen: React.FC<{
  readonly left: React.ReactNode;
  readonly right: React.ReactNode;
  readonly leftWidth?: string;
  readonly style?: React.CSSProperties;
}> = ({ left, right, leftWidth = "50%", style }) => {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        gap: 40,
        padding: "0 60px",
        boxSizing: "border-box",
        ...style,
      }}
    >
      <div
        style={{
          width: leftWidth,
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
          width: `calc(100% - ${leftWidth} - 40px)`,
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

export const SectionTitle: React.FC<{
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({ children, style }) => {
  return (
    <div
      style={{
        fontFamily: FONT.sans,
        fontSize: 48,
        fontWeight: 700,
        color: COLORS.text,
        textAlign: "center",
        marginBottom: 30,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
