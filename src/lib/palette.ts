/**
 * 全站唯一的色板来源：CSS 变量（base.css）与此处保持同一组值，
 * 图表内联色、浮层、代码着色都从这里取，改一处整站一起变。
 *
 * 七个数据色沿用 Recharts 默认色相的先后顺序，并按深色背景重新校准：
 * 紫、蓝略微提亮，青、绿保持柔和，黄绿与琥珀压掉一些荧光感，
 * 让它们在近黑底上既分得清，又不会某一块颜色单独扎眼。
 */
export const palette = {
  accent: "#8e89ea",
  accentBright: "#b5aeff",

  // 语义色与数据色共用同一组色相：成功=绿，提醒=琥珀，信息=青
  ok: "#6fc99c",
  warn: "#f7c15e",
  info: "#7acde2",

  c1: "#8e89ea",
  c2: "#7ea4f2",
  c3: "#7acde2",
  c4: "#6fc99c",
  c5: "#9ddb74",
  c6: "#c9e45c",
  c7: "#f7c15e",

  // 图表里需要字面值的墨色与文字色
  ink: "#07080d",
  ink2: "#0a0c14",
  text: "#f0eef9",
  text2: "#c3c0d6",
  text3: "#9d9aaf",
} as const;

/** 与图例、页脚色板共用的七个数据色，顺序即分类默认顺序 */
export const series = [
  palette.c1,
  palette.c2,
  palette.c3,
  palette.c4,
  palette.c5,
  palette.c6,
  palette.c7,
] as const;
