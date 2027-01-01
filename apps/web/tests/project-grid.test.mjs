import { expect, test } from "bun:test";
import {
  closestCell,
  gridCells,
  gridLayout,
  primaryCells,
  projectIndex,
  stagger,
} from "../src/lib/project-grid";

const projects = [0, 1, 2, 3, 4, 5, 6];

test("the project pattern keeps neighboring tiles distinct", () => {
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
    const indices = neighbors.map((cell) =>
      projectIndex(cell, projects.length),
    );
    expect(indices.sort()).toEqual(projects);
  }
});

test("the controls start in the center, leaving all seven projects accessible", () => {
  const center = { column: 0, row: 0 };
  const { controls, tiles, primary } = gridLayout(
    center,
    4,
    3,
    projects.length,
  );
  expect(controls).toEqual(center);
  expect(tiles).toHaveLength(62);
  expect(tiles).not.toContainEqual(controls);
  expect(projectIndex({ column: 0, row: 1 }, projects.length)).toBe(0);
  const indices = Array.from(primary, (cell) =>
    projectIndex(cell, projects.length),
  );
  expect(indices.sort()).toEqual(projects);
});

test("the controls wrap offscreen without hiding a project on vertical scroll", () => {
  for (const rows of [2, 3, 4, 5]) {
    const indices = new Set();
    let last;
    for (let row = 0; row <= 24; row++) {
      const center = { column: 0, row };
      const { controls, tiles, primary } = gridLayout(
        center,
        3,
        rows,
        projects.length,
      );
      expect(tiles).not.toContainEqual(controls);
      expect(primary.size).toBe(projects.length);
      if (last && last.row !== controls.row) {
        expect(Math.abs(last.row - (row - 1))).toBeGreaterThanOrEqual(rows);
        expect(Math.abs(controls.row - row)).toBeGreaterThanOrEqual(rows);
      }
      if (controls.row === row) {
        if (last) expect([...indices].sort()).toEqual(projects);
        indices.clear();
      } else {
        indices.add(projectIndex(center, projects.length));
      }
      last = controls;
    }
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
