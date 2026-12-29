import { type ReactNode } from "react";

import { useReveal } from "../lib/useReveal";

/** 滚动到视口时淡入的容器；只负责包裹，不改变布局层级 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useReveal<HTMLDivElement>(delay);

  return (
    <div ref={ref} data-reveal="off" className={className}>
      {children}
    </div>
  );
}
