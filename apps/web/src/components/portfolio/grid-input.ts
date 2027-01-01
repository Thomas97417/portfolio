import type { GridMotion, GridSize } from "@/lib/grid-motion";

interface Drag {
  id: number;
  width: number;
  height: number;
  x: number;
  y: number;
  time: number;
  vx: number;
  vy: number;
}

const directions: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

export function focusCurrentCell(plane: HTMLElement) {
  const project = plane.querySelector<HTMLButtonElement>(
    ".project-tile[tabindex='0']",
  );
  const controls = plane.querySelector(".grid-controls[aria-hidden='false']");
  if (!project && controls?.matches(":focus-within")) return;
  const current =
    project ?? controls?.querySelector<HTMLButtonElement>(".profile-button");
  current?.focus({ preventScroll: true });
}

export function bindGridInput(
  viewport: HTMLElement,
  plane: HTMLElement,
  motion: GridMotion,
  onHome: () => void,
  getCellSize: () => GridSize,
) {
  let drag: Drag | null = null;
  let skipClick = false;
  const controller = new AbortController();
  const { signal } = controller;

  viewport.addEventListener(
    "pointerdown",
    (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      skipClick = motion.isGliding();
      motion.stop();
      const target = event.target as HTMLElement;
      if (target.closest(".grid-cell[aria-hidden='true']"))
        event.preventDefault();
      if (target.closest(".grid-controls :is(button, a, input)")) {
        skipClick = false;
        return;
      }
      target.setPointerCapture(event.pointerId);
      const { width, height } = getCellSize();
      drag = {
        id: event.pointerId,
        width,
        height,
        x: event.clientX,
        y: event.clientY,
        time: event.timeStamp,
        vx: 0,
        vy: 0,
      };
    },
    { signal },
  );

  viewport.addEventListener(
    "pointermove",
    (event) => {
      if (
        !drag &&
        event.pointerType === "mouse" &&
        !plane.hasAttribute("data-moving")
      ) {
        const tile = event.target as HTMLElement;
        if (tile.classList.contains("project-tile")) {
          const x = (event.offsetX / tile.offsetWidth - 0.5) * 14;
          const y = (event.offsetY / tile.offsetHeight - 0.5) * 14;
          tile.style.setProperty("--pull", `${x}px, ${y}px`);
        }
      }
      if (!drag || drag.id !== event.pointerId) return;
      const dx = drag.x - event.clientX;
      const dy = drag.y - event.clientY;
      if (!viewport.hasAttribute("data-dragging")) {
        if (Math.hypot(dx, dy) < 5) return;
        skipClick = true;
        viewport.dataset.dragging = "";
        // The original button may be recycled before the pointer is released.
        viewport.setPointerCapture(drag.id);
      }
      const { width, height } = drag;
      const elapsed = Math.max(5, event.timeStamp - drag.time);
      const alpha = 1 - Math.exp(-elapsed / 30);
      drag.vx += (dx / width / elapsed - drag.vx) * alpha;
      drag.vy += (dy / height / elapsed - drag.vy) * alpha;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.time = event.timeStamp;
      motion.pan(dx / width, dy / height);
    },
    { signal },
  );

  function release(event: PointerEvent) {
    if (drag?.id !== event.pointerId) return;
    if (viewport.hasAttribute("data-dragging") && event.type === "pointerup") {
      const glide = 165 * Math.exp(-(event.timeStamp - drag.time) / 40);
      motion.throwBy(drag.vx * glide, drag.vy * glide);
    }
    delete viewport.dataset.dragging;
    drag = null;
  }
  viewport.addEventListener("pointerup", release, { signal });
  viewport.addEventListener("pointercancel", release, { signal });
  viewport.addEventListener(
    "click",
    (event) => {
      if (skipClick && event.detail) event.stopPropagation();
    },
    { signal, capture: true },
  );

  viewport.addEventListener(
    "wheel",
    (event) => {
      if (event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      if (drag) return;
      const { width, height } = getCellSize();
      const unit =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1;
      const horizontal = event.shiftKey && !event.deltaX;
      const dx = horizontal ? event.deltaY : event.deltaX;
      motion.pan(
        (dx * unit) / width,
        horizontal ? 0 : (event.deltaY * unit) / height,
        65,
      );
    },
    { signal, passive: false },
  );

  window.addEventListener(
    "keydown",
    (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || drag) return;
      if (event.target instanceof HTMLInputElement) return;
      if (
        event.target !== document.body &&
        !viewport.contains(event.target as Node)
      )
        return;
      const step = directions[event.key];
      if (!step && event.key !== "Home") return;
      event.preventDefault();
      if (step) motion.step(...step);
      else onHome();
      focusCurrentCell(plane);
    },
    { signal },
  );

  return () => {
    controller.abort();
    delete viewport.dataset.dragging;
    motion.stop();
  };
}
