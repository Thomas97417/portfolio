import {
  type RefObject,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
} from "react";

import {
  createGridMotion,
  type GridMotion,
  type GridSize,
} from "@/lib/grid-motion";
import { moveGridWindow } from "@/lib/project-grid";

export function useGridMotion(
  viewport: RefObject<HTMLElement | null>,
  plane: RefObject<HTMLElement | null>,
  zoom: number,
) {
  const motion = useRef<GridMotion | null>(null);
  const [{ center, origin }, setCenter] = useReducer(moveGridWindow, {
    center: { column: 0, row: 0 },
    origin: { column: 0, row: 0 },
  });
  const [size, setSize] = useState<{
    viewport: GridSize;
    cell: GridSize;
  } | null>(null);

  useLayoutEffect(() => {
    const container = viewport.current!;
    const grid = plane.current!;
    const controller = createGridMotion(grid, setCenter);
    motion.current = controller;
    let bounds: GridSize | undefined;
    let cell: GridSize | undefined;
    // ResizeObserver reports fractional dimensions before the zoom transform.
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === grid) {
          cell = entry.contentRect;
          // Correct the translation before the resized grid is painted.
          controller.resize(cell);
        } else {
          bounds = entry.contentRect;
        }
      }
      if (bounds?.width && bounds.height && cell?.width && cell.height) {
        setSize({ viewport: bounds, cell });
      }
    });
    observer.observe(container);
    observer.observe(grid);
    return () => {
      observer.disconnect();
      controller.stop();
    };
  }, [viewport, plane]);

  useLayoutEffect(() => {
    motion.current!.setOrigin(origin);
  }, [origin]);

  const width = size ? size.cell.width * (zoom / 100) : 0;
  const height = size ? size.cell.height * (zoom / 100) : 0;
  return {
    motion,
    center,
    origin,
    width,
    height,
    columns: size ? Math.ceil(size.viewport.width / (2 * width)) + 1 : 2,
    rows: size ? Math.ceil(size.viewport.height / (2 * height)) + 1 : 2,
  };
}
