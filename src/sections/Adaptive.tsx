import { type CSSProperties, useEffect, useRef, useState } from "react";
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
import { fortnight } from "../data/dataset";
import { kilo } from "../lib/format";
import { useReducedMotion } from "../lib/useReducedMotion";

const PRESETS = [
  { label: "手机", width: 360 },
  { label: "平板", width: 700 },
  { label: "桌面", width: 1040 },
];

export function Adaptive() {
  const [width, setWidth] = useState(700);
  const [available, setAvailable] = useState(1100);
  const rulerRef = useRef<HTMLDivElement>(null);
  const fitted = useRef(false);
  const reduced = useReducedMotion();

  // 画布不可能比容器更宽：设定值超限时按可用宽度收窄，读数也跟着改
  useEffect(() => {
    const node = rulerRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(([entry]) => {
      const next = Math.max(240, Math.floor(entry.contentRect.width));
      setAvailable(next);

      // 首次测量把默认值收进容器，避免一进页面就写着“被裁切”
      if (!fitted.current) {
        fitted.current = true;
        setWidth((current) => Math.min(current, next));
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const effective = Math.min(width, available);
  const clamped = effective < width;

  return (
    <section className="sec" id="adaptive">
      <div className="shell">
        <header className="sec-head">
          <span className="sec-index">
            <b>04</b>
            自适应
          </span>
          <Reveal>
            <h2 className="sec-title">容器多宽，图就多宽</h2>
            <p className="sec-lede">
              ResponsiveContainer
              观察的是父容器，而不是窗口。侧栏折叠、分栏拖拽、嵌入第三方面板，图表都会按实际可用宽度重算刻度密度。
            </p>
          </Reveal>
        </header>

        <div className="ticks" />

        <div className="adaptive">
          <Reveal className="adaptive__aside">
            <p>拖动滑块改变容器宽度，刻度、留白、标签密度都会重新排布——组件本身没有变。</p>

            <div className="readout-line">
              <span>容器宽度</span>
              <b>{effective}px</b>
            </div>
            <div className="readout-line">
              <span>数据点</span>
              <b>{fortnight.length} 个</b>
            </div>

            <div className="presets">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={width === preset.width}
                  onClick={() => setWidth(preset.width)}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <input
              type="range"
              min={300}
              max={1100}
              step={10}
              value={width}
              aria-label="容器宽度"
              onChange={(event) => setWidth(Number(event.target.value))}
              style={
                {
                  marginTop: 16,
                  "--p": `${((width - 300) / 800) * 100}%`,
                } as CSSProperties
              }
            />

            <p className="hint">
              {clamped
                ? `设定 ${width}px 超出容器，这里按 ${effective}px 渲染——图表永远填满可用宽度。`
                : "同一个组件在 360px 与 1040px 下都不需要额外参数，X 轴的 interval 会自动取舍刻度。"}
            </p>
          </Reveal>

          <div className="ruler" ref={rulerRef}>
            <div className="ruler__inner" style={{ width: effective }}>
              <ChartFrame label="FIG. 08" note="ResponsiveContainer">
                <PlotGate className="stage__plot stage__plot--sm">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={fortnight}
                      margin={{ top: 14, right: 16, left: -8, bottom: 0 }}
                    >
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
                    </LineChart>
                  </ResponsiveContainer>
                </PlotGate>
              </ChartFrame>
              <div className="ruler__scale" aria-hidden="true">
                <span>{effective}px</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
