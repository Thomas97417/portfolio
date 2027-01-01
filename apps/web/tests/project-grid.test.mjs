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

test("controls repeat every four cells with a two-cell offset between rows", () => {
  const center = { column: 0, row: 0 };
  const { controls, nearestControl } = gridLayout(
    center,
    4,
    4,
    projects.length,
  );
  expect(nearestControl).toEqual(center);
  expect(
    controls.filter((cell) => cell.column === 0).map((cell) => cell.row),
  ).toEqual([-4, 0, 4]);
  expect(
    controls.filter((cell) => cell.row === 0).map((cell) => cell.column),
  ).toEqual([-4, 0, 4]);
  expect(
    controls.filter((cell) => cell.row === 2).map((cell) => cell.column),
  ).toEqual([-2, 2]);
  expect(projectIndex({ column: 0, row: 1 }, projects.length)).toBe(0);
});

test("every position has one nearest control card and seven accessible projects", () => {
  for (const center of gridCells({ column: 0, row: 0 }, 4, 4)) {
    const { controls, nearestControl, tiles, primary } = gridLayout(
      center,
      2,
      2,
      projects.length,
    );
    const distance = ({ column, row }) =>
      Math.hypot(
        column - center.column,
        row + stagger(column) - center.row - stagger(center.column),
      );
    expect(controls).toContain(nearestControl);
    expect(distance(nearestControl)).toBe(Math.min(...controls.map(distance)));
    expect(distance(nearestControl)).toBeLessThanOrEqual(2);
    expect(new Set([...tiles, ...controls])).toEqual(
      new Set(gridCells(center, 2, 2)),
    );
    const indices = Array.from(primary, (cell) =>
      projectIndex(cell, projects.length),
    );
    expect(indices.sort()).toEqual(projects);
  }
});

test("reusing control slots preserves every copy and the primary tab stop", () => {
  for (const [columns, rows] of [
    [2, 2],
    [3, 3],
    [4, 3],
    [2, 5],
    [6, 4],
  ]) {
    let capacity;
    for (const center of gridCells({ column: 0, row: 0 }, 6, 6)) {
      const { controls, slots, nearestControl } = gridLayout(
        center,
        columns,
        rows,
        projects.length,
      );
      capacity ??= slots.length;
      expect(slots).toHaveLength(capacity);
      expect(slots[0]).toBe(nearestControl);
      expect(new Set(slots.filter(Boolean))).toEqual(new Set(controls));
    }
  }
});

test("equidistant cards favor the longer axis without moving any tiles", () => {
  const center = { column: 0, row: 2 };
  const portrait = gridLayout(center, 3, 4, projects.length);
  const landscape = gridLayout(center, 4, 3, projects.length);
  expect(portrait.nearestControl.column).toBe(center.column);
  expect(landscape.nearestControl.row).toBe(center.row);
  expect(landscape.controls).toContainEqual(portrait.nearestControl);
  expect(portrait.controls).toContainEqual(landscape.nearestControl);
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

test("vertical scrolling still reaches every project in every column", () => {
  for (const column of [-2, -1, 0, 1, 2]) {
    const { tiles } = gridLayout(
      { column, row: 0 },
      2,
      projects.length,
      projects.length,
    );
    const indices = tiles
      .filter((cell) => cell.column === column)
      .map((cell) => projectIndex(cell, projects.length));
    expect([...new Set(indices)].sort()).toEqual(projects);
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
