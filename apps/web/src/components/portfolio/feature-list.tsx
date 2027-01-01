import { useLayoutEffect, useRef } from "react";

import { m } from "@/paraglide/messages.js";

interface FeatureListProps {
  features: { src: string; title: string }[];
  index: number;
  onSelect: (index: number) => void;
}

export function FeatureList({ features, index, onSelect }: FeatureListProps) {
  const selected = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const option = selected.current!;
    const list = option.parentElement!;
    if (list.contains(document.activeElement))
      option.focus({ preventScroll: true });

    // Keep arrow and swipe navigation inside the strip, without moving the dialog.
    function reveal() {
      list.scrollLeft =
        option.offsetLeft + (option.offsetWidth - list.clientWidth) / 2;
      const padding = parseFloat(getComputedStyle(list).paddingTop);
      const top = option.offsetTop - padding;
      const bottom = option.offsetTop + option.offsetHeight + padding;
      if (top < list.scrollTop) list.scrollTop = top;
      else if (bottom > list.scrollTop + list.clientHeight)
        list.scrollTop = bottom - list.clientHeight;
    }

    const observer = new ResizeObserver(reveal);
    observer.observe(list);
    reveal();
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      role="group"
      aria-label={m.portfolio_features()}
      className="feature-list"
    >
      {features.map((feature, i) => (
        <button
          type="button"
          key={feature.src}
          ref={i === index ? selected : null}
          aria-pressed={i === index}
          onClick={() => onSelect(i)}
          className="feature-option group flex min-w-0 cursor-pointer items-center gap-3 rounded-lg text-left text-[0.9375rem] leading-tight font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:font-semibold aria-pressed:text-foreground"
        >
          <img
            src={feature.src}
            alt=""
            draggable={false}
            fetchPriority="low"
            className="aspect-8/5 w-full shrink-0 rounded-md bg-muted object-contain ring-1 ring-foreground/10 transition-shadow group-hover:ring-foreground/40 group-aria-pressed:ring-2 group-aria-pressed:ring-ring group-aria-pressed:ring-offset-2 group-aria-pressed:ring-offset-card"
          />
          <span className="max-[60rem]:sr-only">{feature.title}</span>
        </button>
      ))}
    </div>
  );
}
