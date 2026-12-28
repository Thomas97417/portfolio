import { closestCell, stagger, type Cell } from "./project-grid";

// Work in cell units so resizing or zooming keeps the same project in view.
export function createGridMotion(
  plane: HTMLElement,
  onCenter: (cell: Cell) => void,
) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  let center = closestCell(0, 0);
  let frame = 0;
  let lastTime = 0;
  let easing = 0;

  function draw() {
    // React only moves the window of tiles when we enter a different cell.
    // Subtracting the same origin here keeps existing tiles perfectly still.
    plane.style.transform = `translate3d(calc(var(--origin-x) - ${x * 100}%), calc(var(--origin-y) - ${y * 100}%), 0)`;
    const next = closestCell(x, y);
    if (next.column !== center.column || next.row !== center.row) {
      center = next;
      onCenter(next);
    }
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    targetX = x;
    targetY = y;
    delete plane.dataset.moving;
  }

  function tick(time: number) {
    const elapsed = Math.max(0, time - lastTime);
    lastTime = time;
    const alpha = 1 - Math.exp(-elapsed / easing);
    x += (targetX - x) * alpha;
    y += (targetY - y) * alpha;
    if (Math.hypot(targetX - x, targetY - y) < 0.0004) {
      x = targetX;
      y = targetY;
      stop();
    } else {
      frame = requestAnimationFrame(tick);
    }
    draw();
  }

  function moveTo(nextX: number, nextY: number, decay: number) {
    targetX = nextX;
    targetY = nextY;
    easing = decay;
    if (reducedMotion.matches || !decay) {
      x = targetX;
      y = targetY;
      stop();
      draw();
    } else if (!frame) {
      plane.dataset.moving = "";
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  return {
    stop,
    pan(dx: number, dy: number, decay = 0) {
      moveTo(targetX + dx, targetY + dy, decay);
    },
    throwBy(dx: number, dy: number) {
      if (!reducedMotion.matches) moveTo(x + dx, y + dy, 165);
    },
    step(dx: number, dy: number) {
      const current = closestCell(targetX, targetY);
      const column = current.column + dx;
      moveTo(column, current.row + dy + stagger(column), 80);
    },
    recenter(count: number) {
      // The arrangement repeats every two columns per project and every
      // five rows. Use the closest equivalent origin after a long trip.
      const period = 2 * count;
      moveTo(
        Math.round(x / period) * period,
        Math.round(y / count) * count,
        100,
      );
    },
    isGliding() {
      return Math.hypot(targetX - x, targetY - y) > 0.08;
    },
  };
}

export type GridMotion = ReturnType<typeof createGridMotion>;
