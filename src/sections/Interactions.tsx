import { type CSSProperties, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Brush,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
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
  cursorFill,
  cursorLine,
  gridStroke,
  tooltipItemStyle,
  tooltipLabelStyle,
  tooltipStyle,
} from "../lib/chartTheme";
import { palette } from "../lib/palette";
import { HourTip, SyncTip } from "../components/tips";
import { fortnight, hourly, monthTrend, stations } from "../data/dataset";
import { kilo } from "../lib/format";
import { useMediaQuery } from "../lib/useMediaQuery";
import { useReducedMotion } from "../lib/useReducedMotion";

const load = stations.map((station) => ({
  name: station.name,
  load: Math.round((station.rides / station.capacity) * 100),
}));

const monoLabel = {
  fill: palette.warn,
  fontSize: 11,
  fontFamily: "JetBrains Mono, monospace",
} as const;

function CustomLayer() {
  const reduced = useReducedMotion();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={hourly} margin={{ top: 14, right: 12, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="hourClassic" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.accent} stopOpacity={0.48} />
            <stop offset="100%" stopColor={palette.accent} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="hourElectric" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.ok} stopOpacity={0.36} />
            <stop offset="100%" stopColor={palette.ok} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
        <XAxis
          dataKey="hour"
          tick={axisTick}
          tickLine={false}
          axisLine={axisLine}
          interval={3}
          tickMargin={8}
        />
        <YAxis
          tick={axisTick}
          tickLine={false}
          axisLine={false}
          tickFormatter={kilo}
          width={46}
          domain={[0, 2400]}
          ticks={[0, 600, 1200, 1800, 2400]}
        />
        <Tooltip content={HourTip} cursor={cursorLine} wrapperStyle={{ outline: "none" }} />
        <Area
          type="monotone"
          dataKey="classic"
          name="经典单车"
          stackId="day"
          stroke={palette.accentBright}
          strokeWidth={1.8}
          fill="url(#hourClassic)"
          activeDot={{ r: 4, fill: "#fff", stroke: palette.accentBright, strokeWidth: 2.5 }}
          isAnimationActive={!reduced}
          animationDuration={900}
        />
        <Area
          type="monotone"
          dataKey="electric"
          name="电助力"
          stackId="day"
          stroke={palette.ok}
          strokeWidth={1.6}
          fill="url(#hourElectric)"
          activeDot={{ r: 4, fill: "#fff", stroke: palette.ok, strokeWidth: 2.5 }}
          isAnimationActive={!reduced}
          animationDuration={1000}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function Threshold() {
  const [threshold, setThreshold] = useState(85);
  const reduced = useReducedMotion();
  const compact = useMediaQuery("(max-width: 720px)");
  const hot = load.filter((item) => item.load > threshold).length;

  return (
    <div>
      <ChartFrame label="FIG. 05" note="占用率 / 站点">
        <PlotGate className="stage__plot stage__plot--sm">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={load} margin={{ top: 22, right: 58, left: 4, bottom: 0 }}>
              <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ ...axisTick, fontSize: compact ? 9 : 10.5 }}
                tickLine={false}
                axisLine={axisLine}
                tickMargin={8}
                interval={0}
              />
              <YAxis
                domain={[0, 100]}
                tick={axisTick}
                tickLine={false}
                axisLine={false}
                width={42}
                unit="%"
              />
              <Tooltip
                cursor={cursorFill}
                contentStyle={tooltipStyle}
                labelStyle={tooltipLabelStyle}
                itemStyle={tooltipItemStyle}
                wrapperStyle={{ outline: "none" }}
              />
              <ReferenceLine
                y={threshold}
                stroke="rgba(247, 193, 94, 0.72)"
                strokeDasharray="5 5"
                label={{ ...monoLabel, value: `阈值 ${threshold}%`, position: "right" }}
              />
              <Bar
                dataKey="load"
                name="占用率"
                radius={[5, 5, 0, 0]}
                barSize={34}
                isAnimationActive={!reduced}
              >
                {load.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.load > threshold ? palette.warn : palette.accent}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </PlotGate>
        <div className="controls-inline">
          <label htmlFor="threshold">阈值</label>
          <input
            id="threshold"
            type="range"
            min={60}
            max={100}
            step={1}
            value={threshold}
            onChange={(event) => setThreshold(Number(event.target.value))}
            style={{ "--p": `${((threshold - 60) / 40) * 100}%` } as CSSProperties}
          />
          <span className="readout" aria-hidden="true">
            {threshold}%
          </span>
        </div>
      </ChartFrame>
      <p className="hint">
        超过阈值 {hot} 个站点 · 参考线与柱体颜色读的是同一个 state，改一处，两处一起变
      </p>
    </div>
  );
}

/** Brush 手柄：圆角紫条加两道握柄刻线，替换默认的白描边色块 */
function BrushTraveller({
  x,
  y,
  width,
  height,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  const midX = x + width / 2;
  const midY = y + height / 2;

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx={4} fill={palette.accent} stroke="none" />
      <line
        x1={midX - 1.3}
        y1={midY - 4}
        x2={midX - 1.3}
        y2={midY + 4}
        stroke={palette.ink2}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
      <line
        x1={midX + 1.3}
        y1={midY - 4}
        x2={midX + 1.3}
        y2={midY + 4}
        stroke={palette.ink2}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
    </g>
  );
}

function Zoomable() {
  const reduced = useReducedMotion();

  return (
    <ChartFrame label="FIG. 06" note="30 天 / Brush 区间">
      <PlotGate className="stage__plot">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={monthTrend} margin={{ top: 16, right: 14, left: -10, bottom: 24 }}>
            <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
            <XAxis
              dataKey="date"
              tick={axisTick}
              tickLine={false}
              axisLine={axisLine}
              tickMargin={8}
              minTickGap={24}
            />
            <YAxis
              tick={axisTick}
              tickLine={false}
              axisLine={false}
              tickFormatter={kilo}
              width={46}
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
              dot={false}
              activeDot={{ r: 4, fill: palette.accentBright }}
              isAnimationActive={!reduced}
            />
            <Brush
              dataKey="date"
              height={28}
              travellerWidth={9}
              traveller={BrushTraveller}
              stroke="rgba(142, 137, 234, 0.5)"
              fill="rgba(142, 137, 234, 0.08)"
            >
              {/* Brush 里嵌一张不带轴的小图，内层轴不能跟外层共用 xAxisId */}
              <LineChart>
                <Line
                  type="monotone"
                  dataKey="rides"
                  stroke={palette.accentBright}
                  strokeWidth={1.2}
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </Brush>
          </LineChart>
        </ResponsiveContainer>
      </PlotGate>
    </ChartFrame>
  );
}

function Synced() {
  const reduced = useReducedMotion();

  return (
    <ChartFrame label="FIG. 07" note="syncId = ops">
      <div className="stack">
        <PlotGate className="mini-plot">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={fortnight}
              syncId="ops"
              margin={{ top: 10, right: 14, left: -10, bottom: 0 }}
            >
              <defs>
                <linearGradient id="syncFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={palette.accent} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={palette.accent} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
              <XAxis dataKey="day" tick={false} height={8} axisLine={false} />
              <YAxis
                tick={axisTick}
                tickLine={false}
                axisLine={false}
                tickFormatter={kilo}
                width={44}
              />
              <Tooltip content={SyncTip} cursor={cursorLine} wrapperStyle={{ outline: "none" }} />
              <Area
                type="monotone"
                dataKey="rides"
                name="骑行量"
                stroke={palette.accentBright}
                strokeWidth={1.8}
                fill="url(#syncFill)"
                isAnimationActive={!reduced}
              />
            </AreaChart>
          </ResponsiveContainer>
        </PlotGate>

        <PlotGate className="mini-plot">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={fortnight}
              syncId="ops"
              margin={{ top: 6, right: 14, left: -10, bottom: 0 }}
            >
              <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
              <XAxis
                dataKey="day"
                tick={axisTick}
                tickLine={false}
                axisLine={axisLine}
                tickMargin={6}
                interval={1}
              />
              <YAxis
                tick={axisTick}
                tickLine={false}
                axisLine={false}
                width={44}
                domain={[0, 8]}
                unit="°"
              />
              <Tooltip content={SyncTip} cursor={cursorLine} wrapperStyle={{ outline: "none" }} />
              <Line
                type="monotone"
                dataKey="temperature"
                name="气温 ℃"
                stroke={palette.warn}
                strokeWidth={1.8}
                dot={false}
                activeDot={{ r: 3.5, fill: palette.warn }}
                isAnimationActive={!reduced}
              />
            </LineChart>
          </ResponsiveContainer>
        </PlotGate>
      </div>
    </ChartFrame>
  );
}

export function Interactions() {
  return (
    <section className="sec" id="interaction">
      <div className="shell">
        <header className="sec-head">
          <span className="sec-index">
            <b>03</b>
            交互
          </span>
          <Reveal>
            <h2 className="sec-title">交互不是装饰</h2>
            <p className="sec-lede">
              浮层、参考线、框选、缩放、键盘导航，都是组件树里的一个节点。加一行代码就有了，删掉就消失——行为跟着声明走，而不是散落在事件回调里。
            </p>
          </Reveal>
        </header>

        <div className="ticks" />

        <div className="band">
          <Reveal className="band__text">
            <h3>
              <span>01</span>
              浮层由你决定
            </h3>
            <p>
              <code>content</code>{" "}
              接收一个组件，拿到当前数据点后可以排出任意结构。这里的浮层把两种车型拆开，还顺手算了一次合计。
            </p>
            <p className="hint">悬停曲线任意位置 · 十字准线由 cursor 控制</p>
          </Reveal>
          <ChartFrame label="FIG. 04" note="24 小时 / 分时骑行">
            <PlotGate className="stage__plot stage__plot--sm">
              <CustomLayer />
            </PlotGate>
          </ChartFrame>
        </div>

        <div className="band">
          <Reveal className="band__text">
            <h3>
              <span>02</span>
              阈值就是一个数字
            </h3>
            <p>
              拖动滑块，<code>ReferenceLine</code> 的位置和柱子的配色一起改。它们读的是同一个
              state，所以永远对得上。
            </p>
          </Reveal>
          <Threshold />
        </div>

        <div className="band">
          <Reveal className="band__text">
            <h3>
              <span>03</span>
              缩放交给手势
            </h3>
            <p>
              一个 <code>Brush</code> 放在图下方，两端手柄就是可拖动的视窗。它读取同一份
              data，缩略图自己重画，主图跟着裁切。
            </p>
            <p className="hint">
              拖动两侧手柄改变区间 · 直接拖中间平移 · <kbd>Tab</kbd> 聚焦后可用方向键逐点读数
            </p>
          </Reveal>
          <Zoomable />
        </div>

        <div className="band">
          <Reveal className="band__text">
            <h3>
              <span>04</span>
              两张图，一根游标
            </h3>
            <p>
              给两张图同一个 <code>syncId</code>
              ，悬停时浮层、框选与缩放视窗都会同步。多图对照时，不用写任何联动逻辑。
            </p>
            <p className="hint">在任意一张图上移动指针，另一张会跟上</p>
          </Reveal>
          <Synced />
        </div>
      </div>
    </section>
  );
}
