export interface Cell {
  column: number;
  row: number;
}

interface GridWindow {
  center: Cell;
  origin: Cell;
}

// Keep CSS coordinates small on long trips, but leave the positions of
// overlapping cells untouched during ordinary navigation.
export function moveGridWindow(
  { origin }: GridWindow,
  center: Cell,
): GridWindow {
  const rebase =
    Math.abs(center.column - origin.column) >= 128 ||
    Math.abs(center.row - origin.row) >= 128;
  return { center, origin: rebase ? center : origin };
}

export function cellPosition({ column, row }: Cell, origin: Cell) {
  return {
    left: `${(column - origin.column) * 100}%`,
    top: `${(row - origin.row + stagger(column)) * 100}%`,
  };
}

export function stagger(column: number) {
  return Math.abs(column % 2) / 2;
}

function modulo(value: number, period: number) {
  return ((value % period) + period) % period;
}

export function projectIndex({ column, row }: Cell, count: number) {
  // Alternate steps of three and two so a tile and its six neighbors are distinct.
  // The first project sits just below the controls at the origin.
  const index = Math.ceil(2.5 * column) + row - 1;
  return modulo(index, count);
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

// Controls occupy every other column and repeat every four rows. Reserve
// one slot per possible copy so scrolling never remounts the whole card.
function controlSlots(
  controls: Cell[],
  nearest: Cell,
  columns: number,
  rows: number,
) {
  const across = columns + 1;
  const down = Math.ceil((2 * rows + 1) / 4);
  const slots = Array<Cell | null>(across * down).fill(null);
  for (const cell of controls) {
    const x = modulo(cell.column / 2, across);
    const y = modulo(Math.floor(cell.row / 4), down);
    slots[x * down + y] = cell;
  }
  // Keep the focusable controls mounted at the same key, even when zoom
  // changes the number of copies rendered on either side.
  const primary = slots.indexOf(nearest);
  slots[primary] = slots[0];
  slots[0] = nearest;
  return slots;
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
    slots: controlSlots(controls, nearestControl, columns, rows),
    nearestControl,
    tiles,
    primary: primaryCells(tiles, center, count),
  };
}
