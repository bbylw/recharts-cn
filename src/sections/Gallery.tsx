import { Suspense, type KeyboardEvent, useState } from "react";

import { ChartFrame } from "../components/ChartFrame";
import { PlotGate } from "../components/PlotGate";
import { Reveal } from "../components/Reveal";
import { useReveal } from "../lib/useReveal";
import { family } from "./family/family";

const STEP_KEYS = new Set(["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"]);

export function Gallery() {
  const [index, setIndex] = useState(0);
  const item = family[index];
  const Active = item.Chart;
  const railRef = useReveal<HTMLDivElement>();

  const onRailKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!STEP_KEYS.has(event.key)) return;
    event.preventDefault();

    const last = family.length - 1;
    let next = index;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else {
      const step = event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 1;
      next = (index + step + family.length) % family.length;
    }

    setIndex(next);
    const tabs = event.currentTarget.querySelectorAll<HTMLButtonElement>("[role='tab']");
    tabs[next]?.focus();
  };

  return (
    <section className="sec" id="family">
      <div className="shell">
        <header className="sec-head">
          <span className="sec-index">
            <b>02</b>
            图表家族
          </span>
          <Reveal>
            <h2 className="sec-title">十种图形，同一套语法</h2>
            <p className="sec-lede">
              换掉根组件，坐标轴、浮层、图例照旧工作。下面每一张都是活的：可以悬停读数、可以用 Tab
              键走进去。它们不是截图。
            </p>
          </Reveal>
        </header>

        <div className="ticks" />

        <div className="family">
          <div
            className="rail"
            role="tablist"
            aria-orientation="vertical"
            aria-label="选择图表类型"
            ref={railRef}
            data-reveal="off"
            onKeyDown={onRailKeyDown}
          >
            {family.map((entry, entryIndex) => (
              <button
                key={entry.key}
                type="button"
                role="tab"
                id={`family-tab-${entry.key}`}
                aria-controls="family-panel"
                aria-selected={entryIndex === index}
                aria-current={entryIndex === index}
                tabIndex={entryIndex === index ? 0 : -1}
                onClick={() => setIndex(entryIndex)}
              >
                <span className="rail__idx">{String(entryIndex + 1).padStart(2, "0")}</span>
                <span className="rail__name">
                  <span className="rail__zh">{entry.zh}</span>
                  <span className="rail__en">{entry.en}</span>
                </span>
              </button>
            ))}
          </div>

          <div
            id="family-panel"
            role="tabpanel"
            aria-labelledby={`family-tab-${item.key}`}
            className="stage"
            tabIndex={0}
          >
            <ChartFrame label="FIG. 03" note={`<${item.en}>`}>
              <PlotGate className="stage__plot">
                <Suspense fallback={<div className="plot-wait" aria-hidden="true" />}>
                  <div className="stage__fade" key={item.key}>
                    <Active />
                  </div>
                </Suspense>
              </PlotGate>
            </ChartFrame>

            <div className="stage__meta">
              <p>{item.blurb}</p>
              <div className="chips">
                {item.tags.map((tag) => (
                  <span className="chip" key={tag}>
                    {`<${tag}>`}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
