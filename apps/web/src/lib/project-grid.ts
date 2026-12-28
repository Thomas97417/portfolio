export interface Cell {
  column: number;
  row: number;
}

export function stagger(column: number) {
  return Math.abs(column % 2) / 2;
}

export function projectIndex({ column, row }: Cell, count: number) {
  // Two consecutive rows in each of three adjacent columns cover all six projects.
  const index = 2 * column + row;
  return ((index % count) + count) % count;
}

export function closestCell(x: number, y: number): Cell {
  const column = Math.round(x);
  return { column, row: Math.round(y - stagger(column)) };
}

// Expose one copy of each project to screen readers, following the stagger.
export function isPrimaryCell(cell: Cell, center: Cell) {
  const topRow = stagger(center.column) ? center.row : center.row - 1;
  return (
    Math.abs(cell.column - center.column) <= 1 &&
    (cell.row === topRow || cell.row === topRow + 1)
  );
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
