import {
  type CSSProperties,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { createGridMotion, type GridMotion } from "@/lib/grid-motion";
import { gridLayout, stagger, type Cell } from "@/lib/project-grid";
import { m } from "@/paraglide/messages.js";
import { GridControls, minZoom } from "./grid-controls";
import { bindGridInput, focusCurrentCell } from "./grid-input";
import { GridIntro } from "./intro/grid-intro";
import { ProjectTile } from "./project-tile";
import { projects, type OpenItem } from "./projects";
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
  const motion = useRef<GridMotion | null>(null);
  const [zoom, setZoom] = useState(100);
  const [center, setCenter] = useState({ column: 0, row: 0 });
  const [range, setRange] = useState({ columns: 2, rows: 2 });
  const { controls, nearestControl, tiles, primary } = gridLayout(
    center,
    range.columns,
    range.rows,
    projects.length,
  );

  function isCurrent({ column, row }: Cell) {
    return column === center.column && row === center.row;
  }

  function position({ column, row }: Cell) {
    return {
      left: `${(column - center.column) * 100}%`,
      top: `${(row - center.row + stagger(column)) * 100}%`,
    };
  }

  function reset(cell: Cell) {
    setZoom(100);
    motion.current?.recenter(cell);
  }
  const onHome = useEffectEvent(() => reset(nearestControl));

  useLayoutEffect(() => {
    const grid = plane.current!;
    const container = viewport.current!;
    motion.current = createGridMotion(grid, setCenter);
    const observer = new ResizeObserver(() => {
      if (!grid.offsetWidth || !grid.offsetHeight) return;
      const scale = minZoom / 100;
      setRange({
        columns: Math.ceil(
          container.clientWidth / (2 * grid.offsetWidth * scale) + 1,
        ),
        rows: Math.ceil(
          container.clientHeight / (2 * grid.offsetHeight * scale) + 1,
        ),
      });
    });
    observer.observe(container);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!visible || paused) return;
    return bindGridInput(
      viewport.current!,
      plane.current!,
      motion.current!,
      onHome,
    );
  }, [visible, paused]);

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
      <div className="grid-zoom" style={{ scale: zoom / 100 }}>
        <div
          ref={plane}
          className="grid-plane"
          style={
            {
              "--origin-x": `${center.column * 100}%`,
              "--origin-y": `${center.row * 100}%`,
            } as CSSProperties
          }
        >
          {controls.map((cell) => (
            <div
              key={`${cell.column}:${cell.row}`}
              className="grid-cell grid-controls @container/tile"
              style={position(cell)}
              aria-hidden={cell !== nearestControl}
              onFocus={(event) => {
                if (
                  !isCurrent(cell) &&
                  event.target.matches(":focus-visible")
                ) {
                  motion.current?.recenter(cell, 0);
                }
              }}
            >
              <GridControls
                primary={cell === nearestControl}
                onOpen={onOpen}
                onViewChange={onViewChange}
                zoom={zoom}
                onZoom={setZoom}
                onReset={() => reset(cell)}
              />
            </div>
          ))}
          {tiles.map((cell) => (
            <ProjectTile
              key={`${cell.column}:${cell.row}`}
              cell={cell}
              style={position(cell)}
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
