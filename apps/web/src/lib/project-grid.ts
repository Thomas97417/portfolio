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

function distance(cell: Cell, center: Cell) {
  return Math.hypot(
    cell.column - center.column,
    cell.row - center.row + stagger(cell.column) - stagger(center.column),
  );
}

// Only expose the nearest copy of each project to screen readers.
export function primaryCells(cells: Cell[], center: Cell, count: number) {
  const nearest = new Map<number, Cell>();

  for (const cell of cells) {
    const index = projectIndex(cell, count);
    const previous = nearest.get(index);
    if (!previous || distance(cell, center) < distance(previous, center)) {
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
  const controls: Cell[] = [];
  const tiles: Cell[] = [];
  for (const cell of gridCells(center, columns, rows)) {
    // Repeat every four cells, offsetting alternate bands by two.
    if (cell.column % 2 === 0 && (cell.row + cell.column) % 4 === 0) {
      controls.push(cell);
    } else {
      tiles.push(cell);
    }
  }

  const nearestControl = controls.reduce((nearest, cell) => {
    const delta = distance(cell, center) - distance(nearest, center);
    if (delta !== 0) return delta < 0 ? cell : nearest;

    // On ties, prefer the row on wide screens and the column on tall ones.
    const axis = columns > rows ? "row" : "column";
    return cell[axis] === center[axis] ? cell : nearest;
  });
  return {
    controls,
    nearestControl,
    tiles,
    primary: primaryCells(tiles, center, count),
  };
}
