/** 轴、网格、浮层的统一样式，保证每张图在页面里看起来是同一个系统 */
export const axisTick = {
  fill: "#82808f",
  fontSize: 11,
  fontFamily: "JetBrains Mono, ui-monospace, monospace",
} as const;

export const axisLine = { stroke: "rgba(232, 230, 241, 0.12)" } as const;

export const gridStroke = "rgba(232, 230, 241, 0.07)";

export const cursorLine = {
  stroke: "rgba(232, 230, 241, 0.24)",
  strokeDasharray: "3 4",
} as const;

/** 默认浮层的外观，和自定义浮层保持同一套视觉 */
export const tooltipStyle = {
  background: "rgba(13, 15, 22, 0.92)",
  border: "1px solid rgba(232, 230, 241, 0.16)",
  borderRadius: 7,
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  boxShadow: "0 18px 44px rgba(0, 0, 0, 0.5)",
  fontFamily: "JetBrains Mono, ui-monospace, monospace",
  fontSize: 11.5,
  color: "#e9e7f2",
  padding: "9px 11px",
} as const;

export const tooltipLabelStyle = {
  color: "#82808f",
  fontFamily: "JetBrains Mono, ui-monospace, monospace",
  fontSize: 11,
  marginBottom: 4,
} as const;
