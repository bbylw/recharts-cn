import { useEffect, useRef, useState } from "react";

type Token = { text: string; kind: string };

const TOKEN_RE =
  /("[^"\n]*"|'[^'\n]*')|(<\/?[A-Za-z][\w.]*)|([A-Za-z_][\w-]*)(?==)|(\{[^{}\n]*\})|(\b\d+(?:\.\d+)?\b)/g;

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let cursor = 0;

  for (const match of line.matchAll(TOKEN_RE)) {
    const start = match.index ?? 0;
    if (start > cursor) {
      tokens.push({ text: line.slice(cursor, start), kind: "plain" });
    }

    let kind = "plain";
    if (match[1]) kind = "str";
    else if (match[2]) kind = "tag";
    else if (match[3]) kind = "attr";
    else if (match[4]) kind = "expr";
    else if (match[5]) kind = "num";

    tokens.push({ text: match[0], kind });
    cursor = start + match[0].length;
  }

  if (cursor < line.length) {
    tokens.push({ text: line.slice(cursor), kind: "plain" });
  }

  return tokens;
}

export function CopyButton({ text, label = "复制" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1800);
  };

  return (
    <button type="button" className="copy" data-done={done} onClick={copy} aria-live="polite">
      {done ? "已复制" : label}
    </button>
  );
}

/** 轻量的 JSX 着色器：只为让代码面板读起来清楚，不追求完整的语法解析 */
export function Code({ code, title }: { code: string; title?: string }) {
  const lines = code.replace(/\n+$/, "").split("\n");
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const node = bodyRef.current;
    if (!node) return;

    const measure = () => {
      // 右边还藏着未显示的行时才保留渐隐，滚到底或刚好放得下就撤掉
      setFade(node.scrollWidth - node.scrollLeft - node.clientWidth > 8);
    };

    node.scrollLeft = 0;
    const frame = window.requestAnimationFrame(measure);
    node.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(node);

    return () => {
      window.cancelAnimationFrame(frame);
      node.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, [code]);

  return (
    <div className="code" data-fade={fade}>
      <div className="code__head">
        <span className="code__file">{title ?? "Chart.tsx"}</span>
        <CopyButton text={code} />
      </div>
      <div className="code__body" ref={bodyRef}>
        <pre>
          {lines.map((line, index) => (
            <div className="code__line" key={index}>
              <span className="ln" aria-hidden="true">
                {index + 1}
              </span>
              <span>
                {tokenizeLine(line).map((token, tokenIndex) =>
                  token.kind === "plain" ? (
                    <span key={tokenIndex} className="tok-ident">
                      {token.text}
                    </span>
                  ) : (
                    <span key={tokenIndex} className={`tok-${token.kind}`}>
                      {token.text}
                    </span>
                  ),
                )}
              </span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}
