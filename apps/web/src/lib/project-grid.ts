export interface Cell {
  column: number;
  row: number;
}

export function stagger(column: number) {
  return Math.abs(column % 2) / 2;
}

export function projectIndex({ column, row }: Cell, count: number) {
  // Diagonal bands keep the five nearest covers distinct, including left of zero.
  const index = 3 * column + 2 * (row + stagger(column));
  return ((index % count) + count) % count;
}

export function closestCell(x: number, y: number): Cell {
  const column = Math.round(x);
  return { column, row: Math.round(y - stagger(column)) };
}

// Only the center and its four neighbors are needed for screen readers.
export function isPrimaryCell(cell: Cell, center: Cell) {
  const dy =
    cell.row - center.row + stagger(cell.column) - stagger(center.column);
  return Math.abs(cell.column - center.column) <= 1 && Math.abs(dy) < 1;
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
