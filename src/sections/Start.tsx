import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartFrame } from "../components/ChartFrame";
import { PlotGate } from "../components/PlotGate";
import { Reveal } from "../components/Reveal";
import {
  axisLine,
  axisTick,
  cursorLine,
  gridStroke,
  tooltipItemStyle,
  tooltipLabelStyle,
  tooltipStyle,
} from "../lib/chartTheme";
import { palette } from "../lib/palette";
import { Code, CopyButton } from "../components/Code";
import { week } from "../data/dataset";
import { kilo } from "../lib/format";
import { useReducedMotion } from "../lib/useReducedMotion";

const snippet = `import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const week = [
  { day: '周一', rides: 2410 },
  { day: '周二', rides: 2680 },
  { day: '周三', rides: 2540 },
  { day: '周四', rides: 2960 },
  { day: '周五', rides: 3480 },
  { day: '周六', rides: 3860 },
  { day: '周日', rides: 3520 },
];

export function Weekly() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={week} margin={{ top: 12, right: 12, left: -8, bottom: 0 }}>
        <XAxis dataKey="day" tickLine={false} />
        <YAxis width={46} tickLine={false} axisLine={false} />
        <Tooltip />
        <Line type="monotone" dataKey="rides" stroke="${palette.accentBright}" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}`;

const LINKS = [
  { label: "指南", href: "https://recharts.github.io/guide/", meta: "Guide" },
  { label: "API 参考", href: "https://recharts.github.io/api/", meta: "API" },
  { label: "示例集", href: "https://recharts.github.io/examples/", meta: "Examples" },
  { label: "交互式组件库", href: "https://recharts.github.io/storybook/", meta: "Storybook" },
  { label: "源码", href: "https://github.com/recharts/recharts", meta: "GitHub" },
  { label: "安装包", href: "https://www.npmjs.com/package/recharts", meta: "npm" },
];

export function Start() {
  const reduced = useReducedMotion();

  return (
    <section className="sec" id="start">
      <div className="shell">
        <header className="sec-head">
          <span className="sec-index">
            <b>05</b>
            上手
          </span>
          <Reveal>
            <h2 className="sec-title">先跑通一张小图</h2>
            <p className="sec-lede">
              装好依赖，写下数据和组件，页面里就有一张能悬停的图。接下来要做的，只是不断往里加组件。
            </p>
          </Reveal>
        </header>

        <div className="ticks" />

        <div className="start">
          <div className="start__side">
            <div className="install">
              <code>pnpm add recharts</code>
              <CopyButton text="pnpm add recharts" />
            </div>
            <Code code={snippet} title="Weekly.tsx" />
          </div>

          <div className="start__side">
            <ChartFrame
              label="FIG. 09"
              note="Weekly.tsx 的渲染结果"
              foot="右侧这张图，就是左边整段代码的全部输出。"
            >
              <PlotGate className="stage__plot stage__plot--sm">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={week} margin={{ top: 12, right: 14, left: -10, bottom: 0 }}>
                    <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
                    <XAxis
                      dataKey="day"
                      tick={axisTick}
                      tickLine={false}
                      axisLine={axisLine}
                      tickMargin={8}
                      interval={0}
                    />
                    <YAxis
                      tick={axisTick}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={kilo}
                      width={44}
                      domain={[0, 4500]}
                      ticks={[0, 1500, 3000, 4500]}
                    />
                    <Tooltip
                      cursor={cursorLine}
                      contentStyle={tooltipStyle}
                      labelStyle={tooltipLabelStyle}
                      itemStyle={tooltipItemStyle}
                      wrapperStyle={{ outline: "none" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="rides"
                      name="骑行量"
                      stroke={palette.accentBright}
                      strokeWidth={2}
                      dot={{
                        r: 3,
                        fill: palette.ink2,
                        stroke: palette.accentBright,
                        strokeWidth: 2,
                      }}
                      activeDot={{ r: 5, fill: palette.accentBright }}
                      isAnimationActive={!reduced}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </PlotGate>
            </ChartFrame>

            <div className="start__note">
              <h3>接着可以做什么</h3>
              <ul>
                <li>把 data 换成接口返回的数据，图形自动跟进</li>
                <li>加一个 Tooltip，读数就有了</li>
                <li>加一个 Brush，长序列就能框选</li>
              </ul>
            </div>

            <div className="start__links">
              {LINKS.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                  <span>{link.meta}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
