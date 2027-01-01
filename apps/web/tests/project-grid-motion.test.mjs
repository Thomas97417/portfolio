import { afterEach, expect, test } from "bun:test";
import { createGridMotion } from "../src/lib/grid-motion";
import { cellPosition, moveGridWindow } from "../src/lib/project-grid";

const originalMatchMedia = globalThis.matchMedia;
const size = { width: 320.5, height: 280.25 };
afterEach(() => {
  if (originalMatchMedia) globalThis.matchMedia = originalMatchMedia;
  else delete globalThis.matchMedia;
});

function grid() {
  globalThis.matchMedia = () => ({ matches: true });
  const plane = { style: {} };
  const start = { column: 0, row: 0 };
  let state = { center: start, origin: start };
  const motion = createGridMotion(plane, (center) => {
    state = moveGridWindow(state, center);
  });
  motion.resize(size);
  return { motion, plane, read: () => state };
}

test("panning moves only the plane and keeps overlapping cards in place", () => {
  const { motion, plane, read } = grid();
  const initial = read();
  const card = { column: -1, row: 1 };
  motion.pan(0.25, 0.25);
  expect(read()).toBe(initial);
  expect(plane.style.transform).toBe("translate3d(-80.125px, -70.0625px, 0)");
  motion.pan(-1.25, 1.25);
  expect(read().center).toEqual(card);
  expect(read().origin).toBe(initial.origin);
  expect(cellPosition(card, read().origin)).toEqual({
    left: "-100%",
    top: "150%",
  });
  expect(plane.style.transform).toBe("translate3d(320.5px, -420.375px, 0)");
  motion.resize({ width: 400, height: 360 });
  expect(plane.style.transform).toBe("translate3d(400px, -540px, 0)");
});

test("a distant origin change keeps the latest sub-cell offset at commit", () => {
  const { motion, plane, read } = grid();
  const card = { column: 100001, row: -200000 };
  motion.recenter(card);
  expect(read().origin).toEqual(card);
  expect(plane.style.transform).toBe(
    `translate3d(${-100001 * size.width}px, ${199999.5 * size.height}px, 0)`,
  );
  motion.pan(0.25, -0.25);
  motion.setOrigin(read().origin);
  expect(plane.style.transform).toBe("translate3d(-80.125px, -70.0625px, 0)");
  expect(cellPosition(card, read().origin)).toEqual({ left: "0%", top: "50%" });
  motion.step(1, 0);
  expect(read().center).toEqual({ column: 100002, row: -200000 });
  expect(plane.style.transform).toBe("translate3d(-320.5px, 0px, 0)");
});
