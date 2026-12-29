import type { ReactNode } from "react";

import { useReveal } from "../lib/useReveal";

export function ChartFrame({
  label,
  note,
  foot,
  className,
  children,
}: {
  label: string;
  note?: string;
  foot?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const ref = useReveal<HTMLElement>();

  return (
    <figure ref={ref} data-reveal="off" className={className ? `figure ${className}` : "figure"}>
      <div className="figure__head">
        <span className="figure__label">{label}</span>
        {note ? <span className="figure__note">{note}</span> : null}
      </div>
      <div className="figure__body">{children}</div>
      {foot ? <figcaption className="figure__foot">{foot}</figcaption> : null}
    </figure>
  );
}
