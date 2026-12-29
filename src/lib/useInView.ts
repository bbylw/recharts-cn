import { useEffect, useRef, useState } from "react";

/** 元素接近视口时返回 true 并保持，用来把首屏以下的图表推迟到需要时再挂载 */
export function useInView<T extends HTMLElement>(rootMargin = "300px 0px") {
  const ref = useRef<T | null>(null);
  // 没有 IntersectionObserver 时直接视为已进入视口
  const [inView, setInView] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window),
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setInView(true);
        observer.disconnect();
      },
      { rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, rootMargin]);

  return { ref, inView };
}
