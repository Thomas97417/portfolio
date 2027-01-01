import { closestCell, stagger, type Cell } from "./project-grid";

export type GridSize = Pick<DOMRectReadOnly, "width" | "height">;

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
  let origin = center;
  let size: GridSize = { width: 0, height: 0 };
  let frame = 0;
  let lastTime = 0;
  let easing = 0;

  function translate() {
    // WebKit can round the reference box for percentage transforms. Using
    // the measured cell size avoids accumulating that error across many cells.
    const dx = (origin.column - x) * size.width;
    const dy = (origin.row - y) * size.height;
    plane.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  }

  function draw() {
    translate();
    const next = closestCell(x, y);
    if (next.column !== center.column || next.row !== center.row) {
      center = next;
      onCenter(next);
    }
  }

  function stop() {
    if (!frame) return;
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
    resize(dimensions: GridSize) {
      size = dimensions;
      translate();
    },
    // Apply the new offset only once React has committed the matching cells.
    setOrigin(cell: Cell) {
      origin = cell;
      translate();
    },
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
    recenter({ column, row }: Cell, decay = 100) {
      moveTo(column, row + stagger(column), decay);
    },
    isGliding() {
      return Math.hypot(targetX - x, targetY - y) > 0.08;
    },
  };
}

export type GridMotion = ReturnType<typeof createGridMotion>;
