export const kilo = (value: number): string =>
  value >= 1000 ? `${(value / 1000).toFixed(1)}k` : `${value}`;

export const plain = (value: number): string => value.toLocaleString("en-US");

export const percent = (value: number): string => `${Math.round(value)}%`;

export const signed = (value: number): string => `${value > 0 ? "+" : ""}${value}%`;
