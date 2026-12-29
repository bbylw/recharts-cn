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
  cursorLine,
  gridStroke,
  tooltipLabelStyle,
  tooltipStyle,
} from "../../lib/chartTheme";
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

const label = { fill: "#82808f", fontSize: 10.5, fontFamily: "JetBrains Mono, monospace" } as const;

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
        <XAxis dataKey="day" tick={axisTick} tickLine={false} axisLine={axisLine} tickMargin={8} />
        <YAxis tick={axisTick} tickLine={false} axisLine={false} tickFormatter={kilo} width={46} />
        <Tooltip
          cursor={cursorLine}
          contentStyle={tooltipStyle}
          labelStyle={tooltipLabelStyle}
          itemStyle={{ color: "#e9e7f2" }}
          wrapperStyle={{ outline: "none" }}
        />
        <ReferenceLine
          y={average}
          stroke="rgba(255, 198, 88, 0.55)"
          strokeDasharray="5 5"
          label={{
            ...label,
            value: `均值 ${average.toLocaleString("en-US")}`,
            // 窄屏右侧曲线会顶到均值线上，标签挪到左侧留白里
            position: compact ? "insideTopLeft" : "insideTopRight",
            fill: "#ffc658",
          }}
        />
        <Line
          type="monotone"
          dataKey="rides"
          name="骑行量"
          stroke="#a29dff"
          strokeWidth={2}
          dot={{ r: 2.5, fill: "#08090d", stroke: "#a29dff", strokeWidth: 2 }}
          activeDot={{ r: 5, fill: "#a29dff" }}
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
            <stop offset="0%" stopColor="#8884d8" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#8884d8" stopOpacity={0.04} />
          </linearGradient>
          <linearGradient id="famElectric" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#82ca9d" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#82ca9d" stopOpacity={0.04} />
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
          stroke="#a29dff"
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
          stroke="#82ca9d"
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
        <Tooltip
          content={StationTip}
          cursor={{ fill: "rgba(232, 230, 241, 0.04)" }}
          wrapperStyle={{ outline: "none" }}
        />
        <ReferenceLine
          y={4200}
          stroke="rgba(255, 198, 88, 0.45)"
          strokeDasharray="5 5"
          label={{ ...label, value: "调度阈值", position: "insideTopLeft", fill: "#ffc658" }}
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
              fill={station.rides / station.capacity > 0.85 ? "#ffc658" : "#8884d8"}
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
        <XAxis dataKey="day" tick={axisTick} tickLine={false} axisLine={axisLine} tickMargin={8} />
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
          cursor={{ fill: "rgba(232, 230, 241, 0.04)" }}
          contentStyle={tooltipStyle}
          labelStyle={tooltipLabelStyle}
          itemStyle={{ color: "#e9e7f2" }}
          wrapperStyle={{ outline: "none" }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar
          yAxisId="left"
          dataKey="dispatched"
          name="调度车次"
          fill="rgba(131, 166, 237, 0.7)"
          radius={[3, 3, 0, 0]}
          barSize={12}
          isAnimationActive={!reduced}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="temperature"
          name="气温 ℃"
          stroke="#ffc658"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: "#ffc658" }}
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
          tickCount={5}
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
          domain={[1600, 4200]}
          width={46}
        />
        <ZAxis type="number" dataKey="rain" range={[50, 320]} name="降水" />
        <Tooltip content={ClimateTip} cursor={cursorLine} wrapperStyle={{ outline: "none" }} />
        <Scatter
          data={fortnight}
          fill="#8884d8"
          fillOpacity={0.5}
          stroke="#b7a8ff"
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

  return (
    <div className="donut">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
          <Tooltip content={MixTip} wrapperStyle={{ outline: "none" }} />
          <Pie
            data={bikeMix}
            dataKey="value"
            nameKey="name"
            innerRadius="63%"
            outerRadius="92%"
            paddingAngle={3}
            stroke="#0b0d13"
            strokeWidth={3}
            isAnimationActive={!reduced}
            animationDuration={800}
          >
            {bikeMix.map((item) => (
              <Cell key={item.name} fill={item.fill} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="donut__center" aria-hidden="true">
        <b>61%</b>
        <span>经典单车</span>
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
        <PolarGrid stroke="rgba(232, 230, 241, 0.13)" />
        <PolarAngleAxis
          dataKey="axis"
          tick={{ fill: "#b3b1c4", fontSize: 11, fontFamily: "Space Grotesk, sans-serif" }}
        />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Tooltip
          contentStyle={tooltipStyle}
          labelStyle={tooltipLabelStyle}
          itemStyle={{ color: "#e9e7f2" }}
          wrapperStyle={{ outline: "none" }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Radar
          name="北城"
          dataKey="北城"
          stroke="#8884d8"
          fill="#8884d8"
          fillOpacity={0.22}
          isAnimationActive={!reduced}
        />
        <Radar
          name="南城"
          dataKey="南城"
          stroke="#82ca9d"
          fill="#82ca9d"
          fillOpacity={0.16}
          isAnimationActive={!reduced}
        />
        <Radar
          name="江畔"
          dataKey="江畔"
          stroke="#ffc658"
          fill="#ffc658"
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
          itemStyle={{ color: "#e9e7f2" }}
          wrapperStyle={{ outline: "none" }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} iconType="square" iconSize={8} />
        <RadialBar
          dataKey="value"
          name="占比"
          background={{ fill: "rgba(232, 230, 241, 0.05)" }}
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
          itemStyle={{ color: "#e9e7f2" }}
          wrapperStyle={{ outline: "none" }}
        />
        <Funnel
          data={journey}
          dataKey="value"
          nameKey="name"
          isAnimationActive={!reduced}
          animationDuration={800}
        >
          <LabelList
            position="right"
            dataKey="name"
            fill="#b3b1c4"
            stroke="none"
            fontSize={11}
            fontFamily="Space Grotesk, sans-serif"
          />
        </Funnel>
      </FunnelChart>
    </ResponsiveContainer>
  );
}

export function Districts() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <Treemap
        data={districts}
        dataKey="size"
        nameKey="name"
        stroke="#0b0d13"
        aspectRatio={4 / 3}
        isAnimationActive={false}
      />
    </ResponsiveContainer>
  );
}
