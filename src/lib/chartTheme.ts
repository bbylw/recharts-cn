import { palette } from "./palette";

/** 轴、网格、浮层的统一样式，保证每张图在页面里看起来是同一个系统 */
export const axisTick = {
  fill: palette.text3,
  fontSize: 11,
  fontFamily: "JetBrains Mono, ui-monospace, monospace",
} as const;

export const axisLine = { stroke: "rgba(226, 223, 245, 0.14)" } as const;

export const gridStroke = "rgba(226, 223, 245, 0.09)";

export const cursorLine = {
  stroke: "rgba(226, 223, 245, 0.32)",
  strokeDasharray: "3 4",
} as const;

/** 柱状图悬停时整列的高亮底色 */
export const cursorFill = { fill: "rgba(226, 223, 245, 0.045)" } as const;

/** 默认浮层的外观，和自定义浮层保持同一套视觉 */
export const tooltipStyle = {
  background: "rgba(14, 17, 27, 0.94)",
  border: "1px solid rgba(226, 223, 245, 0.16)",
  borderRadius: 7,
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  boxShadow: "0 18px 44px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.04)",
  fontFamily: "JetBrains Mono, ui-monospace, monospace",
  fontSize: 11.5,
  color: palette.text,
  padding: "9px 11px",
} as const;

export const tooltipLabelStyle = {
  color: palette.text3,
  fontFamily: "JetBrains Mono, ui-monospace, monospace",
  fontSize: 11,
  marginBottom: 4,
} as const;

export const tooltipItemStyle = { color: palette.text } as const;
