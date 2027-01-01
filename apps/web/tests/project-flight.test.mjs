import { expect, test } from "bun:test";
import { projectFlight } from "../src/lib/project-flight";
import { gridLayout, stagger } from "../src/lib/project-grid";

const { tiles } = gridLayout({ column: 0, row: 0 }, 2, 2, 7);

for (const [layout, width, gap] of [
  ["mobile", 224, 24],
  ["desktop", 360, 72],
]) {
  test(`the six neighbors launch in opposite pairs before the edges on ${layout}`, () => {
    const launches = tiles.map(({ column, row }) => {
      const x = column * (width + gap);
      const y = (row + stagger(column)) * (width * 0.75 + gap + 36);
      const { delay } = projectFlight(x, y, width);
      return { x, y, delay };
    });
    launches.sort((a, b) => a.delay - b.delay);

    for (let i = 0; i < 6; i += 2) {
      const a = launches[i];
      const b = launches[i + 1];
      expect(Math.abs(a.x)).toBeLessThanOrEqual(width + gap);
      expect(Math.abs(a.y)).toBeLessThanOrEqual(width * 0.75 + gap + 36);
      expect(a.x + b.x).toBe(0);
      expect(a.y + b.y).toBe(0);
      expect(a.delay).toBeCloseTo(b.delay);
      expect(b.delay).toBeLessThan(launches[i + 2].delay);
    }
  });
}
