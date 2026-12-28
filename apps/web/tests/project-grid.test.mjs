import { expect, test } from "bun:test";
import {
  closestCell,
  gridCells,
  isPrimaryCell,
  projectIndex,
  stagger,
} from "../src/lib/project-grid";

const projects = [0, 1, 2, 3, 4, 5];

test("the six pinned projects appear once around every center", () => {
  for (const center of gridCells({ column: 0, row: 0 }, 5, 5)) {
    const visible = gridCells(center, 3, 3)
      .filter((cell) => isPrimaryCell(cell, center))
      .map((cell) => projectIndex(cell, projects.length));
    expect(visible.sort()).toEqual(projects);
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
      const column = cell.column + direction * 1_000_000;
      const row = cell.row - direction * 500_000;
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
