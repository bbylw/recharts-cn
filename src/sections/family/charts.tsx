import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Funnel,
  FunnelChart,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  Treemap,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";

import {
  axisLine,
  axisTick,
  cursorFill,
  cursorLine,
  gridStroke,
  tooltipItemStyle,
  tooltipLabelStyle,
  tooltipStyle,
} from "../../lib/chartTheme";
import { palette } from "../../lib/palette";
import { ClimateTip, HourTip, MixTip, StationTip } from "../../components/tips";
import {
  bikeMix,
  dayparts,
  districts,
  fortnight,
  hourly,
  journey,
  regionProfile,
  stations,
} from "../../data/dataset";
import { kilo } from "../../lib/format";
import { useMediaQuery } from "../../lib/useMediaQuery";
import { useReducedMotion } from "../../lib/useReducedMotion";

const label = {
  fill: palette.text3,
  fontSize: 10.5,
  fontFamily: "JetBrains Mono, monospace",
} as const;

export function Trend() {
  const reduced = useReducedMotion();
  const compact = useMediaQuery("(max-width: 720px)");
  const average = Math.round(
    fortnight.reduce((sum, item) => sum + item.rides, 0) / fortnight.length,
  );

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={fortnight} margin={{ top: 18, right: 26, left: -6, bottom: 4 }}>
        <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
        <XAxis
          dataKey="day"
          tick={axisTick}
          tickLine={false}
          axisLine={axisLine}
          tickMargin={8}
          minTickGap={16}
        />
        <YAxis tick={axisTick} tickLine={false} axisLine={false} tickFormatter={kilo} width={46} />
        <Tooltip
          cursor={cursorLine}
          contentStyle={tooltipStyle}
          labelStyle={tooltipLabelStyle}
          itemStyle={tooltipItemStyle}
          wrapperStyle={{ outline: "none" }}
        />
        <ReferenceLine
          y={average}
          stroke="rgba(247, 193, 94, 0.58)"
          strokeDasharray="5 5"
          label={{
            ...label,
            value: `均值 ${average.toLocaleString("en-US")}`,
            // 窄屏右侧曲线会顶到均值线上，标签挪到左侧留白里
            position: compact ? "insideTopLeft" : "insideTopRight",
            fill: palette.warn,
          }}
        />
        <Line
          type="monotone"
          dataKey="rides"
          name="骑行量"
          stroke={palette.accentBright}
          strokeWidth={2}
          dot={{ r: 2.5, fill: palette.ink2, stroke: palette.accentBright, strokeWidth: 2 }}
          activeDot={{ r: 5, fill: palette.accentBright }}
          isAnimationActive={!reduced}
          animationDuration={700}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function Hours() {
  const reduced = useReducedMotion();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={hourly} margin={{ top: 18, right: 18, left: -6, bottom: 4 }}>
        <defs>
          <linearGradient id="famClassic" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.accent} stopOpacity={0.55} />
            <stop offset="100%" stopColor={palette.accent} stopOpacity={0.04} />
          </linearGradient>
          <linearGradient id="famElectric" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.ok} stopOpacity={0.5} />
            <stop offset="100%" stopColor={palette.ok} stopOpacity={0.04} />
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
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Area
          type="monotone"
          dataKey="classic"
          name="经典单车"
          stackId="fleet"
          stroke={palette.accentBright}
          strokeWidth={1.5}
          fill="url(#famClassic)"
          isAnimationActive={!reduced}
          animationDuration={800}
        />
        <Area
          type="monotone"
          dataKey="electric"
          name="电助力"
          stackId="fleet"
          stroke={palette.ok}
          strokeWidth={1.5}
          fill="url(#famElectric)"
          isAnimationActive={!reduced}
          animationDuration={900}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function Stations() {
  const reduced = useReducedMotion();
  const compact = useMediaQuery("(max-width: 720px)");

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={stations} margin={{ top: 18, right: 16, left: -8, bottom: 4 }}>
        <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ ...axisTick, fontSize: compact ? 9 : 10.5 }}
          tickLine={false}
          axisLine={axisLine}
          tickMargin={8}
          interval={0}
        />
        <YAxis tick={axisTick} tickLine={false} axisLine={false} tickFormatter={kilo} width={46} />
        <Tooltip content={StationTip} cursor={cursorFill} wrapperStyle={{ outline: "none" }} />
        <ReferenceLine
          y={4200}
          stroke="rgba(247, 193, 94, 0.5)"
          strokeDasharray="5 5"
          // 右侧柱子矮，标签放在右上角不会压住柱体
          label={{ ...label, value: "调度阈值", position: "insideTopRight", fill: palette.warn }}
        />
        <Bar
          dataKey="rides"
          name="骑行量"
          radius={[5, 5, 0, 0]}
          barSize={40}
          isAnimationActive={!reduced}
          animationDuration={700}
        >
          {stations.map((station) => (
            <Cell
              key={station.name}
              fill={station.rides / station.capacity > 0.85 ? palette.warn : palette.accent}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function Climate() {
  const reduced = useReducedMotion();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={fortnight} margin={{ top: 18, right: 4, left: -8, bottom: 4 }}>
        <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
        <XAxis
          dataKey="day"
          tick={axisTick}
          tickLine={false}
          axisLine={axisLine}
          tickMargin={8}
          minTickGap={16}
        />
        <YAxis
          yAxisId="left"
          tick={axisTick}
          tickLine={false}
          axisLine={false}
          tickFormatter={kilo}
          width={46}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          tick={axisTick}
          tickLine={false}
          axisLine={false}
          domain={[0, 8]}
          width={38}
          unit="°"
        />
        <Tooltip
          cursor={cursorFill}
          contentStyle={tooltipStyle}
          labelStyle={tooltipLabelStyle}
          itemStyle={tooltipItemStyle}
          wrapperStyle={{ outline: "none" }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar
          yAxisId="left"
          dataKey="dispatched"
          name="调度车次"
          fill="rgba(126, 164, 242, 0.72)"
          radius={[3, 3, 0, 0]}
          barSize={12}
          isAnimationActive={!reduced}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="temperature"
          name="气温 ℃"
          stroke={palette.warn}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: palette.warn }}
          isAnimationActive={!reduced}
          animationDuration={900}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

export function ClimateScatter() {
  const reduced = useReducedMotion();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 18, right: 24, left: -4, bottom: 4 }}>
        <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" />
        <XAxis
          type="number"
          dataKey="temperature"
          name="气温"
          unit=" ℃"
          domain={[0, 8]}
          ticks={[0, 2, 4, 6, 8]}
          tick={axisTick}
          tickLine={false}
          axisLine={axisLine}
          tickMargin={8}
        />
        <YAxis
          type="number"
          dataKey="rides"
          name="骑行量"
          tick={axisTick}
          tickLine={false}
          axisLine={false}
          tickFormatter={kilo}
          // 取整好的刻度，不出现 2.9k / 4.2k 这种小数轴
          domain={[1400, 4600]}
          ticks={[1500, 2500, 3500, 4500]}
          width={46}
        />
        <ZAxis type="number" dataKey="rain" range={[50, 320]} name="降水" />
        <Tooltip content={ClimateTip} cursor={cursorLine} wrapperStyle={{ outline: "none" }} />
        <Scatter
          data={fortnight}
          fill={palette.accent}
          fillOpacity={0.55}
          stroke={palette.accentBright}
          strokeWidth={1.5}
          isAnimationActive={!reduced}
          animationDuration={700}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
}

export function Mix() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? bikeMix[0] : bikeMix[active];

  return (
    <div className="donut" onMouseLeave={() => setActive(null)}>
      <div className="donut__chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 6, right: 8, bottom: 6, left: 8 }}>
            <Tooltip content={MixTip} wrapperStyle={{ outline: "none" }} />
            <Pie
              data={bikeMix}
              dataKey="value"
              nameKey="name"
              innerRadius="63%"
              outerRadius="92%"
              paddingAngle={3}
              stroke={palette.ink2}
              strokeWidth={3}
              isAnimationActive={!reduced}
              animationDuration={800}
              onMouseEnter={(_, index) => setActive(index)}
              onMouseLeave={() => setActive(null)}
            >
              {bikeMix.map((item, index) => (
                <Cell
                  key={item.name}
                  fill={item.fill}
                  fillOpacity={active === null || active === index ? 1 : 0.38}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="donut__center" aria-hidden="true">
          <b>{current.value}%</b>
          <span>{current.name}</span>
        </div>
      </div>

      {/* 图例本身就是可聚焦的图例键，键盘聚焦也能点亮对应扇区 */}
      <div className="donut__legend" role="group" aria-label="车型占比">
        {bikeMix.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className="donut__key"
            data-active={active === index}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
          >
            <i style={{ background: item.fill }} aria-hidden="true" />
            <span>{item.name}</span>
            <em>{item.value}%</em>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Profile() {
  const reduced = useReducedMotion();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart
        data={regionProfile}
        outerRadius="70%"
        margin={{ top: 12, right: 24, bottom: 12, left: 24 }}
      >
        <PolarGrid stroke="rgba(226, 223, 245, 0.14)" />
        <PolarAngleAxis
          dataKey="axis"
          tick={{ fill: palette.text2, fontSize: 11, fontFamily: "Space Grotesk, sans-serif" }}
        />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Tooltip
          contentStyle={tooltipStyle}
          labelStyle={tooltipLabelStyle}
          itemStyle={tooltipItemStyle}
          wrapperStyle={{ outline: "none" }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Radar
          name="北城"
          dataKey="北城"
          stroke={palette.c1}
          fill={palette.c1}
          fillOpacity={0.22}
          isAnimationActive={!reduced}
        />
        <Radar
          name="南城"
          dataKey="南城"
          stroke={palette.c4}
          fill={palette.c4}
          fillOpacity={0.16}
          isAnimationActive={!reduced}
        />
        <Radar
          name="江畔"
          dataKey="江畔"
          stroke={palette.c7}
          fill={palette.c7}
          fillOpacity={0.12}
          isAnimationActive={!reduced}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function Daypart() {
  const reduced = useReducedMotion();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadialBarChart
        data={dayparts}
        innerRadius="26%"
        outerRadius="98%"
        startAngle={90}
        endAngle={-270}
        barSize={18}
      >
        <Tooltip
          contentStyle={tooltipStyle}
          labelStyle={tooltipLabelStyle}
          itemStyle={tooltipItemStyle}
          wrapperStyle={{ outline: "none" }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} iconType="square" iconSize={8} />
        <RadialBar
          dataKey="value"
          name="占比"
          background={{ fill: "rgba(226, 223, 245, 0.06)" }}
          cornerRadius={9}
          isAnimationActive={!reduced}
        />
      </RadialBarChart>
    </ResponsiveContainer>
  );
}

export function Journey() {
  const reduced = useReducedMotion();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <FunnelChart margin={{ top: 10, right: 104, bottom: 10, left: 10 }}>
        <Tooltip
          contentStyle={tooltipStyle}
          labelStyle={tooltipLabelStyle}
          itemStyle={tooltipItemStyle}
          wrapperStyle={{ outline: "none" }}
        />
        <Funnel
          data={journey}
          dataKey="value"
          nameKey="name"
          stroke={palette.ink2}
          strokeWidth={2}
          isAnimationActive={!reduced}
          animationDuration={450}
        >
          <LabelList
            position="right"
            dataKey="name"
            offset={14}
            fill={palette.text2}
            stroke="none"
            fontSize={11.5}
            fontFamily="Space Grotesk, PingFang SC, sans-serif"
          />
        </Funnel>
      </FunnelChart>
    </ResponsiveContainer>
  );
}

type TreemapTileProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  depth?: number;
  name?: string;
  fill?: string;
  size?: number;
  payload?: { size?: number };
};

function renderTreemapTile(props: TreemapTileProps) {
  const { x = 0, y = 0, width = 0, height = 0, depth, name, fill } = props;
  // 节点本身携带数据字段，部分版本也会放进 payload
  const value = typeof props.size === "number" ? props.size : props.payload?.size;

  if (!depth || !name || width <= 0 || height <= 0) {
    return <g />;
  }

  const showName = width > 56 && height > 28;
  const showValue = typeof value === "number" && width > 88 && height > 54;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={4}
        fill={fill ?? palette.accent}
        stroke={palette.ink2}
        strokeWidth={3}
      />
      {showName ? (
        <text
          x={x + 12}
          y={y + 23}
          fill={palette.ink}
          fontSize={12.5}
          fontWeight={500}
          fontFamily='"Space Grotesk", "PingFang SC", sans-serif'
        >
          {name}
        </text>
      ) : null}
      {showValue ? (
        <text
          x={x + 12}
          y={y + 42}
          fill="rgba(7, 8, 13, 0.72)"
          fontSize={11}
          fontFamily='"JetBrains Mono", monospace'
        >
          {value.toLocaleString("en-US")}
        </text>
      ) : null}
    </g>
  );
}

export function Districts() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <Treemap
        data={districts}
        dataKey="size"
        nameKey="name"
        content={renderTreemapTile}
        stroke={palette.ink2}
        aspectRatio={4 / 3}
        isAnimationActive={false}
      />
    </ResponsiveContainer>
  );
}
