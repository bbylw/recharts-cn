import { useState } from "react";

import { ChartFrame } from "../components/ChartFrame";
import { family } from "./family/family";

export function Gallery() {
  const [index, setIndex] = useState(0);
  const item = family[index];
  const Active = item.Chart;

  return (
    <section className="sec" id="family">
      <div className="shell">
        <header className="sec-head">
          <span className="sec-index">
            <b>02</b>
            图表家族
          </span>
          <div>
            <h2 className="sec-title">十种图形，同一套语法</h2>
            <p className="sec-lede">
              换掉根组件，坐标轴、浮层、图例照旧工作。下面每一张都是活的：可以悬停读数、可以用 Tab
              键走进去。它们不是截图。
            </p>
          </div>
        </header>

        <div className="ticks" />

        <div className="family">
          <div className="rail" role="group" aria-label="选择图表类型">
            {family.map((entry, entryIndex) => (
              <button
                key={entry.key}
                type="button"
                aria-current={entryIndex === index}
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

          <div>
            <ChartFrame label="FIG. 03" note={`<${item.en}>`}>
              <div className="stage__plot">
                <Active key={item.key} />
              </div>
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
