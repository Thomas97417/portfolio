import { expect, test } from "bun:test";
import {
  closestCell,
  gridCells,
  primaryCells,
  projectIndex,
  stagger,
} from "../src/lib/project-grid";

const projects = [0, 1, 2, 3, 4, 5, 6];

test("the seven pinned projects occupy the center and its six neighbors", () => {
  for (const center of gridCells({ column: 0, row: 0 }, 5, 5)) {
    const cells = gridCells(center, 3, 3);
    const primary = primaryCells(cells, center, projects.length);
    const centerY = center.row + stagger(center.column);
    const neighbors = cells.filter(
      ({ column, row }) =>
        Math.abs(column - center.column) <= 1 &&
        Math.abs(row + stagger(column) - centerY) <= 1,
    );
    expect(primary).toEqual(new Set(neighbors));
    const indices = neighbors.map((cell) => projectIndex(cell, projects.length));
    expect(indices.sort()).toEqual(projects);
  }
});

test("screen readers get one copy per project as the collection changes", () => {
  const center = { column: -1, row: 2 };
  const cells = gridCells(center, 3, 3);
  for (const count of [5, 6, 7, 8, 9]) {
    const primary = primaryCells(cells, center, count);
    expect(primary.size).toBe(count);
    const indices = Array.from(primary, (cell) => projectIndex(cell, count));
    expect(new Set(indices).size).toBe(count);
    expect([...primary]).toContainEqual(center);
  }
});

test("vertical scrolling reaches every project in a single column", () => {
  for (const column of [-1, 0, 1]) {
    const indices = projects.map((row) =>
      projectIndex({ column, row }, projects.length),
    );
    expect(indices.sort()).toEqual(projects);
  }
});

test("distant positive and negative cells preserve the same stagger and project", () => {
  for (const cell of gridCells({ column: 0, row: 0 }, 5, 5)) {
    for (const direction of [-1, 1]) {
      const offset = direction * projects.length * 100_000;
      const column = cell.column + 2 * offset;
      const row = cell.row - offset;
      expect(stagger(column)).toBe(stagger(cell.column));
      expect(closestCell(column, row + stagger(column))).toEqual({
        column,
        row,
      });
      expect(projectIndex({ column, row }, projects.length)).toBe(
        projectIndex(cell, projects.length),
      );
    }
  }
});

test("the grid only replaces the outside strip when moving one cell", () => {
  const keys = (x, y) =>
    gridCells(closestCell(x, y), 4, 3).map(
      ({ column, row }) => `${column}:${row}`,
    );
  for (const x of [-1000, 0, 1000]) {
    const origin = new Set(keys(x, 0));
    expect(origin.size).toBe(63);
    expect(keys(x + 1, 0.5).filter((key) => origin.has(key))).toHaveLength(56);
    expect(keys(x, -1).filter((key) => origin.has(key))).toHaveLength(54);
  }
});
