import {
  useCallback,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { cellPosition, gridLayout, type Cell } from "@/lib/project-grid";
import { m } from "@/paraglide/messages.js";
import { GridControls } from "./grid-controls";
import { bindGridInput, focusCurrentCell } from "./grid-input";
import { GridIntro } from "./intro/grid-intro";
import { ProjectTile } from "./project-tile";
import { projects, type OpenItem } from "./projects";
import { useGridMotion } from "./use-grid-motion";
import "./project-grid.css";

interface GridProps {
  visible: boolean;
  paused: boolean;
  onOpen: OpenItem;
  onViewChange: (list: boolean) => void;
}

export function ProjectGrid({
  visible,
  paused,
  onOpen,
  onViewChange,
}: GridProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(100);
  // Keep the outside cards until the zoom-in transition has finished.
  const [settledZoom, setSettledZoom] = useState(zoom);
  const { motion, center, origin, columns, rows, width, height } =
    useGridMotion(viewport, plane, Math.min(zoom, settledZoom));
  const { slots, nearestControl, tiles, primary } = gridLayout(
    center,
    columns,
    rows,
    projects.length,
  );

  function isCurrent({ column, row }: Cell) {
    return column === center.column && row === center.row;
  }

  // Only the wrapper moves. Resolve the card's position when it is clicked.
  const controlCells = useRef(slots);
  useLayoutEffect(() => {
    controlCells.current = slots;
  }, [slots]);
  const reset = useCallback(
    (slot = 0) => {
      const cell = controlCells.current[slot];
      if (!cell) return;
      setZoom(100);
      motion.current?.recenter(cell);
    },
    [motion],
  );
  const getCellSize = useEffectEvent(() =>
    width && zoom === settledZoom
      ? { width, height }
      : plane.current!.getBoundingClientRect(),
  );

  useLayoutEffect(() => {
    if (!visible || paused) return;
    return bindGridInput(
      viewport.current!,
      plane.current!,
      motion.current!,
      reset,
      getCellSize,
    );
  }, [visible, paused, reset, motion]);

  useLayoutEffect(() => {
    const grid = plane.current!;
    if (
      grid.contains(document.activeElement) &&
      document.activeElement?.matches(":focus-visible")
    ) {
      focusCurrentCell(grid);
    }
  }, [center]);

  return (
    <div
      ref={viewport}
      role="region"
      aria-label={m.projects()}
      aria-describedby="grid-help"
      aria-hidden={!visible}
      className="project-grid absolute inset-0 cursor-grab overflow-clip select-none"
      inert={!visible}
      data-visible={visible}
    >
      <p className="sr-only" id="grid-help">
        {m.portfolio_help()}
      </p>
      <GridIntro />
      <div
        className="grid-zoom"
        style={{ scale: zoom / 100 }}
        onTransitionEnd={(event) => {
          if (
            event.target === event.currentTarget &&
            event.propertyName === "scale"
          )
            setSettledZoom(zoom);
        }}
      >
        <div ref={plane} className="grid-plane">
          {slots.map((cell, slot) => (
            <div
              key={slot}
              className="grid-cell grid-controls @container/tile"
              hidden={!cell}
              style={cell ? cellPosition(cell, origin) : undefined}
              aria-hidden={cell !== nearestControl}
              onFocus={(event) => {
                if (
                  cell &&
                  !isCurrent(cell) &&
                  event.target.matches(":focus-visible")
                ) {
                  motion.current?.recenter(cell, 0);
                }
              }}
            >
              <GridControls
                slot={slot}
                primary={cell === nearestControl}
                onOpen={onOpen}
                onViewChange={onViewChange}
                zoom={zoom}
                onZoom={setZoom}
                onReset={reset}
              />
            </div>
          ))}
          {tiles.map((cell) => (
            <ProjectTile
              key={`${cell.column}:${cell.row}`}
              column={cell.column}
              row={cell.row}
              origin={origin}
              primary={visible && primary.has(cell)}
              current={isCurrent(cell)}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
