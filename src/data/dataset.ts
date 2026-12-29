/**
 * 全站共用一份示例数据：某城市共享单车的两周运营切片。
 * 各章节从同一份数据里取用不同维度，图形之间因此互相印证。
 */

import { palette } from "../lib/palette";

export type DayMetric = {
  day: string;
  rides: number;
  prev: number;
  temperature: number;
  rain: number;
  dispatched: number;
};

export const fortnight: DayMetric[] = [
  { day: "12/15", rides: 1980, prev: 1820, temperature: 2.4, rain: 0, dispatched: 320 },
  { day: "12/16", rides: 2140, prev: 1930, temperature: 3.1, rain: 0, dispatched: 300 },
  { day: "12/17", rides: 2260, prev: 2080, temperature: 1.8, rain: 1.6, dispatched: 340 },
  { day: "12/18", rides: 2410, prev: 2190, temperature: 0.6, rain: 3.2, dispatched: 360 },
  { day: "12/19", rides: 3180, prev: 2640, temperature: 2.9, rain: 0, dispatched: 420 },
  { day: "12/20", rides: 3420, prev: 2980, temperature: 4.2, rain: 0, dispatched: 440 },
  { day: "12/21", rides: 3260, prev: 2870, temperature: 5.1, rain: 0.4, dispatched: 410 },
  { day: "12/22", rides: 2180, prev: 1980, temperature: 3.4, rain: 2.1, dispatched: 330 },
  { day: "12/23", rides: 2300, prev: 2140, temperature: 2.2, rain: 0, dispatched: 320 },
  { day: "12/24", rides: 2620, prev: 2260, temperature: 1.4, rain: 0, dispatched: 350 },
  { day: "12/25", rides: 2860, prev: 2410, temperature: 2.6, rain: 0.8, dispatched: 380 },
  { day: "12/26", rides: 3510, prev: 3180, temperature: 4.8, rain: 0, dispatched: 460 },
  { day: "12/27", rides: 3890, prev: 3420, temperature: 6.3, rain: 0, dispatched: 480 },
  { day: "12/28", rides: 3640, prev: 3260, temperature: 5.7, rain: 0, dispatched: 450 },
];

export type HourMetric = { hour: string; classic: number; electric: number };

export const hourly: HourMetric[] = [
  { hour: "00", classic: 118, electric: 52 },
  { hour: "01", classic: 74, electric: 31 },
  { hour: "02", classic: 51, electric: 22 },
  { hour: "03", classic: 38, electric: 16 },
  { hour: "04", classic: 44, electric: 19 },
  { hour: "05", classic: 96, electric: 44 },
  { hour: "06", classic: 312, electric: 148 },
  { hour: "07", classic: 890, electric: 402 },
  { hour: "08", classic: 1180, electric: 528 },
  { hour: "09", classic: 742, electric: 331 },
  { hour: "10", classic: 528, electric: 236 },
  { hour: "11", classic: 574, electric: 262 },
  { hour: "12", classic: 668, electric: 302 },
  { hour: "13", classic: 620, electric: 281 },
  { hour: "14", classic: 536, electric: 244 },
  { hour: "15", classic: 664, electric: 301 },
  { hour: "16", classic: 1042, electric: 468 },
  { hour: "17", classic: 1486, electric: 662 },
  { hour: "18", classic: 1248, electric: 556 },
  { hour: "19", classic: 846, electric: 378 },
  { hour: "20", classic: 584, electric: 261 },
  { hour: "21", classic: 428, electric: 191 },
  { hour: "22", classic: 276, electric: 122 },
  { hour: "23", classic: 168, electric: 74 },
];

export type StationMetric = { name: string; rides: number; capacity: number };

export const stations: StationMetric[] = [
  { name: "龙湖天街", rides: 4820, capacity: 5200 },
  { name: "软件园", rides: 4310, capacity: 5200 },
  { name: "老城厢", rides: 2960, capacity: 3400 },
  { name: "大学城", rides: 3380, capacity: 4200 },
  { name: "江畔公园", rides: 2410, capacity: 3600 },
  { name: "北站", rides: 1890, capacity: 2400 },
];

export const bikeMix = [
  { name: "经典单车", value: 61, fill: palette.c1 },
  { name: "电助力", value: 31, fill: palette.c4 },
  { name: "轻量车", value: 8, fill: palette.c7 },
];

export type RegionProfile = {
  axis: string;
  北城: number;
  南城: number;
  江畔: number;
};

export const regionProfile: RegionProfile[] = [
  { axis: "通勤", 北城: 88, 南城: 62, 江畔: 46 },
  { axis: "换乘", 北城: 74, 南城: 82, 江畔: 51 },
  { axis: "夜间", 北城: 52, 南城: 78, 江畔: 64 },
  { axis: "休闲", 北城: 38, 南城: 55, 江畔: 91 },
  { axis: "景区", 北城: 27, 南城: 41, 江畔: 86 },
];

export const journey = [
  { name: "曝光", value: 128400, fill: palette.c1 },
  { name: "打开", value: 54200, fill: palette.c2 },
  { name: "扫码", value: 26800, fill: palette.c3 },
  { name: "解锁", value: 18400, fill: palette.c4 },
  { name: "完成骑行", value: 11200, fill: palette.c5 },
];

export const districts = [
  { name: "东湖", size: 9840, fill: palette.c1 },
  { name: "软件园", size: 8210, fill: palette.c2 },
  { name: "大学城", size: 7310, fill: palette.c3 },
  { name: "老城厢", size: 6120, fill: palette.c4 },
  { name: "江畔", size: 4890, fill: palette.c5 },
  { name: "北站", size: 3980, fill: palette.c7 },
];

export const dayparts = [
  { name: "早高峰", value: 34, fill: palette.c1 },
  { name: "晚高峰", value: 29, fill: palette.c2 },
  { name: "日间", value: 24, fill: palette.c4 },
  { name: "夜间", value: 13, fill: palette.c7 },
];

/** 30 天曲线，用于演示 Brush 与手势缩放 */
export const monthTrend = Array.from({ length: 30 }, (_, index) => {
  const weekday = index % 7;
  const weekendLift = weekday >= 5 ? 720 : 0;
  const wave = Math.sin(index / 2.4) * 380;
  const growth = index * 42;
  return {
    date: `12/${String(index + 1).padStart(2, "0")}`,
    rides: Math.round(2240 + weekendLift + wave + growth),
  };
});

/** 首屏小例子用的七天数据 */
export const week = [
  { day: "周一", rides: 2410 },
  { day: "周二", rides: 2680 },
  { day: "周三", rides: 2540 },
  { day: "周四", rides: 2960 },
  { day: "周五", rides: 3480 },
  { day: "周六", rides: 3860 },
  { day: "周日", rides: 3520 },
];

export const totals = {
  days: fortnight.length,
  rides: fortnight.reduce((sum, item) => sum + item.rides, 0),
  peak: Math.max(...fortnight.map((item) => item.rides)),
  peakDay: fortnight.reduce((best, item) => (item.rides > best.rides ? item : best), fortnight[0])
    .day,
  average: Math.round(fortnight.reduce((sum, item) => sum + item.rides, 0) / fortnight.length),
};
