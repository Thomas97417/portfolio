export interface Cell {
  column: number;
  row: number;
}

export function stagger(column: number) {
  return Math.abs(column % 2) / 2;
}

export function projectIndex({ column, row }: Cell, count: number) {
  // Alternate steps of three and two so a tile and its six neighbors are distinct.
  // The first project sits just below the controls at the origin.
  const index = Math.ceil(2.5 * column) + row - 1;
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

export function gridLayout(
  center: Cell,
  columns: number,
  rows: number,
  count: number,
) {
  // Wrap a single controls tile beyond the visible edges. Leave at least one
  // complete run of projects between appearances, even on small screens.
  function nearestSlot(position: number, radius: number) {
    const period = Math.max(2 * radius + 1, count + 1);
    return Math.round(position / period) * period;
  }

  const controls = {
    column: nearestSlot(center.column, columns),
    row: nearestSlot(center.row, rows),
  };
  const tiles = gridCells(center, columns, rows).filter(
    ({ column, row }) => column !== controls.column || row !== controls.row,
  );
  return { controls, tiles, primary: primaryCells(tiles, center, count) };
}
