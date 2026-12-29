import type { TooltipContentProps } from "recharts";

import { plain } from "../lib/format";
import { palette } from "../lib/palette";
import type { DayMetric, HourMetric, StationMetric } from "../data/dataset";

type Row = { label: string; value: string; color?: string };

function TipShell({ label, rows, note }: { label?: string; rows: Row[]; note?: string }) {
  return (
    <div className="tip">
      {label ? <span className="tip__label">{label}</span> : null}
      {rows.map((row) => (
        <div className="tip__row" key={row.label}>
          <span>
            {row.color ? <i className="tip__swatch" style={{ background: row.color }} /> : null}
            {row.label}
          </span>
          <b>{row.value}</b>
        </div>
      ))}
      {note ? <div className="tip__row tip__delta">{note}</div> : null}
    </div>
  );
}

const firstDatum = <T,>(props: Partial<TooltipContentProps>): T | undefined =>
  props.payload?.[0]?.payload as T | undefined;

/** 首屏：当日与上周同期 */
export function RidesTip(props: Partial<TooltipContentProps>) {
  const datum = firstDatum<DayMetric>(props);
  if (!props.active || !datum) return null;
  const delta = Math.round(((datum.rides - datum.prev) / datum.prev) * 100);

  return (
    <TipShell
      label={`${datum.day}`}
      rows={[
        { label: "骑行量", value: plain(datum.rides), color: palette.accent },
        { label: "上周同期", value: plain(datum.prev), color: palette.text3 },
      ]}
      note={`环比 ${delta > 0 ? "+" : ""}${delta}%`}
    />
  );
}

/** 24 小时：两种车型堆叠 */
export function HourTip(props: Partial<TooltipContentProps>) {
  const datum = firstDatum<HourMetric>(props);
  if (!props.active || !datum) return null;

  return (
    <TipShell
      label={`${datum.hour}:00`}
      rows={[
        { label: "经典单车", value: plain(datum.classic), color: palette.accent },
        { label: "电助力", value: plain(datum.electric), color: palette.ok },
        { label: "合计", value: plain(datum.classic + datum.electric) },
      ]}
    />
  );
}

/** 站点：骑行量与车位占用 */
export function StationTip(props: Partial<TooltipContentProps>) {
  const datum = firstDatum<StationMetric>(props);
  if (!props.active || !datum) return null;
  const load = Math.round((datum.rides / datum.capacity) * 100);

  return (
    <TipShell
      label={datum.name}
      rows={[
        { label: "骑行量", value: plain(datum.rides) },
        { label: "车位上限", value: plain(datum.capacity) },
        {
          label: "占用率",
          value: `${load}%`,
          color: load > 85 ? palette.warn : palette.ok,
        },
      ]}
    />
  );
}

/** 散点：温度、骑行量、降水 */
export function ClimateTip(props: Partial<TooltipContentProps>) {
  const datum = firstDatum<DayMetric>(props);
  if (!props.active || !datum) return null;

  return (
    <TipShell
      label={datum.day}
      rows={[
        { label: "气温", value: `${datum.temperature.toFixed(1)} ℃`, color: palette.warn },
        { label: "骑行量", value: plain(datum.rides), color: palette.accent },
        { label: "降水", value: `${datum.rain.toFixed(1)} mm` },
      ]}
    />
  );
}

/** 车型占比 */
export function MixTip(props: Partial<TooltipContentProps>) {
  const entry = props.payload?.[0];
  if (!props.active || !entry) return null;
  const share = typeof entry.payload?.value === "number" ? entry.payload.value : 0;

  return (
    <TipShell
      label={String(entry.name ?? "")}
      rows={[{ label: "占比", value: `${share}%`, color: entry.payload?.fill }]}
    />
  );
}

/** 双图联动：骑行量与气温 */
export function SyncTip(props: Partial<TooltipContentProps>) {
  const datum = firstDatum<DayMetric>(props);
  if (!props.active || !datum) return null;

  return (
    <TipShell
      label={`${datum.day}`}
      rows={[
        { label: "骑行量", value: plain(datum.rides), color: palette.accent },
        { label: "气温", value: `${datum.temperature.toFixed(1)} ℃`, color: palette.warn },
      ]}
    />
  );
}
