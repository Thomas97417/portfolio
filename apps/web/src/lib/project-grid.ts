export interface Cell {
  column: number;
  row: number;
}

export function stagger(column: number) {
  return Math.abs(column % 2) / 2;
}

export function projectIndex({ column, row }: Cell, count: number) {
  // Alternate steps of three and two so a tile and its six neighbors are distinct.
  const index = Math.ceil(2.5 * column) + row;
  return ((index % count) + count) % count;
}

export function closestCell(x: number, y: number): Cell {
  const column = Math.round(x);
  return { column, row: Math.round(y - stagger(column)) };
}

// Only expose the nearest copy of each project to screen readers.
export function primaryCells(cells: Cell[], center: Cell, count: number) {
  const nearest = new Map<number, Cell>();
  const y = center.row + stagger(center.column);
  const distance = ({ column, row }: Cell) =>
    Math.hypot(column - center.column, row + stagger(column) - y);

  for (const cell of cells) {
    const index = projectIndex(cell, count);
    const previous = nearest.get(index);
    if (!previous || distance(cell) < distance(previous)) {
      nearest.set(index, cell);
    }
  }
  return new Set(nearest.values());
}

// Include an extra row and column outside each edge for the next frame.
export function gridCells(center: Cell, columns: number, rows: number) {
  const cells: Cell[] = [];
  for (let x = -columns; x <= columns; x++) {
    for (let y = -rows; y <= rows; y++) {
      cells.push({ column: center.column + x, row: center.row + y });
    }
  }
  return cells;
}
