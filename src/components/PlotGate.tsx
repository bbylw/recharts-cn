import { type ReactNode } from "react";

import { useInView } from "../lib/useInView";

/**
 * 图表闸门：接近视口才开始挂载图表。
 * 占位块沿用父级尺寸，挂载前后不产生布局位移。
 */
export function PlotGate({ className, children }: { className?: string; children: ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div className={className} ref={ref}>
      {inView ? children : <div className="plot-wait" aria-hidden="true" />}
    </div>
  );
}
