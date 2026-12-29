import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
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
import { axisTick, cursorFill, cursorLine, gridStroke } from "../lib/chartTheme";
import { palette } from "../lib/palette";
import { Code } from "../components/Code";
import { RidesTip } from "../components/tips";
import { fortnight, totals } from "../data/dataset";
import { kilo, plain } from "../lib/format";
import { useReducedMotion } from "../lib/useReducedMotion";

type Kind = "area" | "line" | "bar";

type Options = {
  grid: boolean;
  legend: boolean;
  extra: boolean;
  smooth: boolean;
};

const KINDS: { key: Kind; label: string; chart: string; primary: string }[] = [
  { key: "area", label: "面积图", chart: "AreaChart", primary: "Area" },
  { key: "line", label: "折线图", chart: "LineChart", primary: "Line" },
  { key: "bar", label: "柱状图", chart: "BarChart", primary: "Bar" },
];

const extraLabel: Record<Kind, string> = {
  area: "渐变填充",
  line: "数据圆点",
  bar: "圆角柱体",
};

/** 关闭渐变填充时用的浅色底，与代码面板里展示的写法保持一致 */
const areaWash = "rgba(142, 137, 234, 0.18)";

function shapeBlock(kind: Kind, options: Options): string[] {
  if (kind === "area") {
    const fill = options.extra ? "url(#ridesFill)" : areaWash;
    return [
      "  <Area",
      `    type="${options.smooth ? "monotone" : "linear"}"`,
      '    dataKey="rides"',
      `    stroke="${palette.accentBright}"`,
      `    fill="${fill}"`,
      "  />",
    ];
  }

  if (kind === "line") {
    return [
      "  <Line",
      `    type="${options.smooth ? "monotone" : "linear"}"`,
      '    dataKey="rides"',
      `    stroke="${palette.accentBright}"`,
      "    strokeWidth={2}",
      `    dot={${options.extra}}`,
      "  />",
    ];
  }

  return [
    "  <Bar",
    '    dataKey="rides"',
    `    fill="${palette.accent}"`,
    `    radius={${options.extra ? "[6, 6, 0, 0]" : "0"}}`,
    "    barSize={20}",
    "  />",
  ];
}

function buildCode(kind: Kind, options: Options): string {
  const meta = KINDS.find((item) => item.key === kind) ?? KINDS[0];
  const imports = [meta.chart, meta.primary, "XAxis", "YAxis", "Tooltip"];
  if (options.grid) imports.push("CartesianGrid");
  if (options.legend) imports.push("Legend");
  imports.sort();

  const lines = [
    "import {",
    ...imports.map((name) => `  ${name},`),
    "} from 'recharts';",
    "",
    `<${meta.chart}`,
    "  data={fortnight}",
    "  margin={{ top: 16, right: 12, left: 0, bottom: 0 }}",
    ">",
  ];

  if (kind === "area" && options.extra) {
    lines.push(
      "  <defs>",
      '    <linearGradient id="ridesFill" x1="0" y1="0" x2="0" y2="1">',
      `      <stop offset="0%" stopColor="${palette.accent}" stopOpacity={0.45} />`,
      `      <stop offset="100%" stopColor="${palette.accent}" stopOpacity={0} />`,
      "    </linearGradient>",
      "  </defs>",
    );
  }

  if (options.grid) {
    lines.push('  <CartesianGrid strokeDasharray="2 8" vertical={false} />');
  }

  lines.push(
    '  <XAxis dataKey="day" />',
    "  <YAxis width={48} tickFormatter={kilo} />",
    "  <Tooltip",
    "    content={<RidesTip />}",
    "    cursor={{ strokeDasharray: '3 4' }}",
    "  />",
  );

  if (options.legend) {
    lines.push("  <Legend />");
  }

  lines.push(...shapeBlock(kind, options), `</${meta.chart}>`);

  return lines.join("\n");
}

export function Declarative() {
  const [kind, setKind] = useState<Kind>("area");
  const [options, setOptions] = useState<Options>({
    grid: true,
    legend: false,
    extra: true,
    smooth: true,
  });
  const reduced = useReducedMotion();

  const code = useMemo(() => buildCode(kind, options), [kind, options]);
  const meta = KINDS.find((item) => item.key === kind) ?? KINDS[0];

  const toggle = (key: keyof Options) =>
    setOptions((current) => ({ ...current, [key]: !current[key] }));

  const axis = (
    <>
      <XAxis
        dataKey="day"
        tick={axisTick}
        tickLine={false}
        axisLine={false}
        tickMargin={8}
        interval={1}
      />
      <YAxis tick={axisTick} tickLine={false} axisLine={false} tickFormatter={kilo} width={44} />
    </>
  );

  return (
    <section className="sec" id="declarative">
      <div className="shell">
        <header className="sec-head">
          <span className="sec-index">
            <b>01</b>
            声明式
          </span>
          <Reveal>
            <h2 className="sec-title">属性就是代码</h2>
            <p className="sec-lede">
              下面这张图由一段 JSX
              完整描述。切换图形、拨动开关，代码面板同步改写，图形立刻跟着变。图不是被一条条画出来的，而是被声明出来的。
            </p>
          </Reveal>
        </header>

        <div className="ticks" />

        <div className="controls">
          <div className="seg" role="group" aria-label="选择图形">
            {KINDS.map((item) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={kind === item.key}
                onClick={() => setKind(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="switches">
            <button
              type="button"
              className="switch"
              aria-pressed={options.grid}
              onClick={() => toggle("grid")}
            >
              <i />
              网格
            </button>
            <button
              type="button"
              className="switch"
              aria-pressed={options.legend}
              onClick={() => toggle("legend")}
            >
              <i />
              图例
            </button>
            <button
              type="button"
              className="switch"
              aria-pressed={options.extra}
              onClick={() => toggle("extra")}
            >
              <i />
              {extraLabel[kind]}
            </button>
            {kind !== "bar" ? (
              <button
                type="button"
                className="switch"
                aria-pressed={options.smooth}
                onClick={() => toggle("smooth")}
              >
                <i />
                平滑曲线
              </button>
            ) : null}
          </div>
        </div>

        <div className="demo">
          <Code code={code} title="RidesChart.tsx" />

          <ChartFrame
            label="FIG. 02"
            note={`<${meta.chart}>`}
            foot={`峰值 ${plain(totals.peak)} 次 · 日均 ${plain(totals.average)} 次 · 数据区间 12/15 — 12/28`}
          >
            <PlotGate className="demo__plot">
              <ResponsiveContainer width="100%" height="100%">
                {kind === "area" ? (
                  <AreaChart data={fortnight} margin={{ top: 16, right: 8, left: -8, bottom: 4 }}>
                    <defs>
                      <linearGradient id="ridesFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={palette.accent} stopOpacity={0.45} />
                        <stop offset="100%" stopColor={palette.accent} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    {options.grid ? (
                      <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
                    ) : null}
                    {axis}
                    <Tooltip
                      content={RidesTip}
                      cursor={cursorLine}
                      wrapperStyle={{ outline: "none" }}
                    />
                    {options.legend ? <Legend wrapperStyle={{ fontSize: 11 }} /> : null}
                    <Area
                      type={options.smooth ? "monotone" : "linear"}
                      dataKey="rides"
                      name="骑行量"
                      stroke={palette.accentBright}
                      strokeWidth={2}
                      fill={options.extra ? "url(#ridesFill)" : areaWash}
                      isAnimationActive={!reduced}
                      animationDuration={600}
                    />
                  </AreaChart>
                ) : kind === "line" ? (
                  <LineChart data={fortnight} margin={{ top: 16, right: 8, left: -8, bottom: 4 }}>
                    {options.grid ? (
                      <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
                    ) : null}
                    {axis}
                    <Tooltip
                      content={RidesTip}
                      cursor={cursorLine}
                      wrapperStyle={{ outline: "none" }}
                    />
                    {options.legend ? <Legend wrapperStyle={{ fontSize: 11 }} /> : null}
                    <Line
                      type={options.smooth ? "monotone" : "linear"}
                      dataKey="rides"
                      name="骑行量"
                      stroke={palette.accentBright}
                      strokeWidth={2}
                      dot={
                        options.extra
                          ? {
                              r: 3,
                              fill: palette.ink2,
                              stroke: palette.accentBright,
                              strokeWidth: 2,
                            }
                          : false
                      }
                      activeDot={{ r: 5, fill: palette.accentBright }}
                      isAnimationActive={!reduced}
                      animationDuration={600}
                    />
                  </LineChart>
                ) : (
                  <BarChart data={fortnight} margin={{ top: 16, right: 8, left: -8, bottom: 4 }}>
                    {options.grid ? (
                      <CartesianGrid stroke={gridStroke} strokeDasharray="2 8" vertical={false} />
                    ) : null}
                    {axis}
                    <Tooltip
                      content={RidesTip}
                      cursor={cursorFill}
                      wrapperStyle={{ outline: "none" }}
                    />
                    {options.legend ? <Legend wrapperStyle={{ fontSize: 11 }} /> : null}
                    <Bar
                      dataKey="rides"
                      name="骑行量"
                      fill={palette.accent}
                      radius={options.extra ? [6, 6, 0, 0] : 0}
                      barSize={18}
                      isAnimationActive={!reduced}
                      animationDuration={600}
                    />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </PlotGate>
          </ChartFrame>
        </div>
      </div>
    </section>
  );
}
