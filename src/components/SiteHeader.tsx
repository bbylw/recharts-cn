import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "declarative", label: "声明式" },
  { id: "family", label: "图表家族" },
  { id: "interaction", label: "交互" },
  { id: "adaptive", label: "自适应" },
  { id: "start", label: "上手" },
];

export function SiteHeader() {
  const [active, setActive] = useState<string>("");
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
      }

      let current = "";
      for (const section of SECTIONS) {
        const node = document.getElementById(section.id);
        if (node && node.getBoundingClientRect().top <= 140) {
          current = section.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="topbar">
      <div className="shell topbar__inner">
        <a className="brand" href="#top" aria-label="回到页面顶部">
          <span className="brand__mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          recharts
        </a>

        <nav className="nav" aria-label="页面章节">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={active === section.id ? "is-active" : undefined}
              aria-current={active === section.id ? "true" : undefined}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="topbar__meta">
          <span className="tag">v3.11.3</span>
          <a className="topbar__link" href="https://github.com/recharts/recharts">
            GitHub
          </a>
        </div>
      </div>
      <span className="progress" ref={barRef} style={{ width: "100%", transform: "scaleX(0)" }} />
    </header>
  );
}
