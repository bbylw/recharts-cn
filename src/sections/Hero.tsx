import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { axisLine, axisTick, cursorLine, gridStroke } from "../lib/chartTheme";
import { palette } from "../lib/palette";
import { CopyButton } from "../components/Code";
import { RidesTip } from "../components/tips";
import { fortnight, totals } from "../data/dataset";
import { kilo, plain } from "../lib/format";
import { useMediaQuery } from "../lib/useMediaQuery";
import { useReducedMotion } from "../lib/useReducedMotion";

export function Hero() {
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 760px)");

  return (
    <section className="hero" id="top">
      <div className="shell hero__intro">
        <div>
          <p className="eyebrow">React · 声明式图表库</p>
          <h1>
            把数据交给组件，
            <br />
            图形<span>自己</span>长出来。
          </h1>
        </div>

        <div className="hero__aside">
          <p className="lede">
            <strong>Recharts</strong> 用 React
            组件描述一张图：坐标轴、图形、浮层都是组件，颜色、间距、行为都是
            props。状态一变，图形随之重绘，不需要手写绘图指令。
          </p>

          <div className="install">
            <code>pnpm add recharts</code>
            <CopyButton text="pnpm add recharts" />
          </div>

          <div className="links">
            <a href="https://recharts.github.io/guide/">阅读指南</a>
            <a href="https://recharts.github.io/api/">API 参考</a>
            <a href="https://github.com/recharts/recharts">在 GitHub 上查看</a>
          </div>
        </div>
      </div>

      <div className="hero__chart">
        <div className="chart-band">
          <div className="chart-band__head">
            <div className="legend">
              <span className="legend__item">
                <i className="dot" />
                每日骑行量
              </span>
              <span className="legend__item">
                <i className="dot dot--dash" />
                上周同期
              </span>
              <span className="legend__item">
                <i className="dot dot--amber" />
                峰值
              </span>
            </div>
            <span className="mono">示例数据 · 城市共享单车 · 12/15 — 12/28</span>
          </div>

          <div className="hero__plot">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={fortnight} margin={{ top: 30, right: 12, left: 4, bottom: 4 }}>
                <defs>
                  <linearGradient id="heroFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={palette.accent} stopOpacity={0.48} />
                    <stop offset="100%" stopColor={palette.accent} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={axisTick}
                  tickLine={false}
                  axisLine={axisLine}
                  tickMargin={10}
                  minTickGap={18}
                />
                <YAxis
                  tick={axisTick}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={kilo}
                  width={48}
                  domain={[0, 4500]}
                  ticks={[0, 1500, 3000, 4500]}
                />
                <Tooltip
                  defaultIndex={wide ? 11 : undefined}
                  content={RidesTip}
                  cursor={cursorLine}
                  wrapperStyle={{ outline: "none" }}
                />
                <Area
                  type="monotone"
                  dataKey="rides"
                  stroke={palette.accentBright}
                  strokeWidth={2}
                  fill="url(#heroFill)"
                  activeDot={{ r: 4.5, fill: "#fff", stroke: palette.accent, strokeWidth: 3 }}
                  animationDuration={1100}
                  isAnimationActive={!reduced}
                />
                <Line
                  type="monotone"
                  dataKey="prev"
                  stroke="rgba(226, 223, 245, 0.48)"
                  strokeWidth={1.5}
                  strokeDasharray="5 5"
                  dot={false}
                  activeDot={false}
                  animationDuration={1300}
                  isAnimationActive={!reduced}
                />
                <ReferenceDot
                  x="12/27"
                  y={totals.peak}
                  r={4}
                  fill={palette.warn}
                  stroke={palette.ink}
                  strokeWidth={2}
                  label={{
                    value: `峰值 ${plain(totals.peak)}`,
                    position: "top",
                    fill: palette.warn,
                    fontSize: 11,
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="hero__foot">
            <span className="mono">
              14 日总量 {plain(totals.rides)} 次 · 日均 {plain(totals.average)} 次 · 峰值出现在{" "}
              {totals.peakDay}
            </span>
            <span className="mono">指针移到曲线上，浮层由 Tooltip 组件渲染</span>
          </div>
        </div>
      </div>
    </section>
  );
}
