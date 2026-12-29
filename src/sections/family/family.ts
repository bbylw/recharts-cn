import { lazy, type ComponentType } from "react";

export type FamilyItem = {
  key: string;
  zh: string;
  en: string;
  blurb: string;
  tags: string[];
  Chart: ComponentType;
};

// 十张图共用一个异步分块：首屏只下载当前这一张，其余随切换加载
const loadCharts = () => import("./charts");
const chart = <K extends keyof Awaited<ReturnType<typeof loadCharts>>>(name: K) =>
  lazy(() => loadCharts().then((module) => ({ default: module[name] })));

const Trend = chart("Trend");
const Hours = chart("Hours");
const Stations = chart("Stations");
const Climate = chart("Climate");
const ClimateScatter = chart("ClimateScatter");
const Mix = chart("Mix");
const Profile = chart("Profile");
const Daypart = chart("Daypart");
const Journey = chart("Journey");
const Districts = chart("Districts");

export const family: FamilyItem[] = [
  {
    key: "trend",
    zh: "折线",
    en: "LineChart",
    blurb: "时间序列的默认答案。曲线、圆点、均值参考线对齐在同一条轴上，读趋势比读数字快。",
    tags: ["LineChart", "Line", "ReferenceLine"],
    Chart: Trend,
  },
  {
    key: "hours",
    zh: "面积",
    en: "AreaChart",
    blurb: "把总量和构成放进同一个轮廓。堆叠加上渐变，两种车型在高峰时段的重叠依然分得清。",
    tags: ["AreaChart", "Area", "stackId"],
    Chart: Hours,
  },
  {
    key: "stations",
    zh: "柱状",
    en: "BarChart",
    blurb:
      "比较离散类别。每根柱子都能单独上色，超过调度阈值的站点自动变色——靠的是同一个 Cell 数组。",
    tags: ["BarChart", "Bar", "Cell"],
    Chart: Stations,
  },
  {
    key: "compose",
    zh: "组合",
    en: "ComposedChart",
    blurb: "两种量纲放进同一张图：柱状看调度运力，折线看当日气温，各用一条 Y 轴，互不挤压。",
    tags: ["ComposedChart", "Bar", "Line", "YAxis"],
    Chart: Climate,
  },
  {
    key: "scatter",
    zh: "散点",
    en: "ScatterChart",
    blurb: "寻找相关性。位置表达气温与骑行量，气泡大小再承载一维降水，一屏读完三个变量。",
    tags: ["ScatterChart", "Scatter", "ZAxis"],
    Chart: ClimateScatter,
  },
  {
    key: "mix",
    zh: "饼图",
    en: "PieChart",
    blurb: "环形图讲构成，中心留白放结论。占比不超过三块时，它比任何坐标轴都直接。",
    tags: ["PieChart", "Pie", "Cell"],
    Chart: Mix,
  },
  {
    key: "profile",
    zh: "雷达",
    en: "RadarChart",
    blurb: "一次比较多个维度。三个城区的形状各自偏科，轮廓本身就是结论。",
    tags: ["RadarChart", "Radar", "PolarGrid"],
    Chart: Profile,
  },
  {
    key: "daypart",
    zh: "径向",
    en: "RadialBarChart",
    blurb: "把份额绕成一圈。类目少、只想看强弱时，环形的弧长比柱子的高度更省地方。",
    tags: ["RadialBarChart", "RadialBar"],
    Chart: Daypart,
  },
  {
    key: "journey",
    zh: "漏斗",
    en: "FunnelChart",
    blurb: "逐级收窄的转化链路。每一层的落差就是流失，标签直接挂在阶梯右侧。",
    tags: ["FunnelChart", "Funnel", "LabelList"],
    Chart: Journey,
  },
  {
    key: "districts",
    zh: "树图",
    en: "Treemap",
    blurb: "用面积表达量级。六个片区一次排进同一张画布，阴影和留白就是层级。",
    tags: ["Treemap", "dataKey"],
    Chart: Districts,
  },
];
