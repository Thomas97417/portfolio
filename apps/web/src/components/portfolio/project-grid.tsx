import { ArrowUpRight } from "lucide-react";
import {
  type CSSProperties,
  type Ref,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { createGridMotion, type GridMotion } from "@/lib/grid-motion";
import {
  gridCells,
  primaryCells,
  projectIndex,
  stagger,
} from "@/lib/project-grid";
import { m } from "@/paraglide/messages.js";
import { minZoom } from "./controls";
import { bindGridInput } from "./grid-input";
import { projects, type OpenItem } from "./projects";
import "./project-grid.css";

export interface GridControls {
  recenter: () => void;
}

interface GridProps {
  ref: Ref<GridControls>;
  visible: boolean;
  paused: boolean;
  zoom: number;
  onOpen: OpenItem;
}

export function ProjectGrid({ ref, visible, paused, zoom, onOpen }: GridProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const motion = useRef<GridMotion | null>(null);
  const [center, setCenter] = useState({ column: 0, row: 0 });
  const [range, setRange] = useState({ columns: 2, rows: 2 });
  const cells = gridCells(center, range.columns, range.rows);
  const primary = primaryCells(cells, center, projects.length);

  useImperativeHandle(
    ref,
    () => ({
      recenter: () => motion.current?.recenter(projects.length),
    }),
    [],
  );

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
    return bindGridInput(viewport.current!, plane.current!, motion.current!);
  }, [visible, paused]);

  useLayoutEffect(() => {
    const grid = plane.current!;
    if (
      grid.contains(document.activeElement) &&
      document.activeElement?.matches(":focus-visible")
    ) {
      grid
        .querySelector<HTMLButtonElement>("button[tabindex='0']")
        ?.focus({ preventScroll: true });
    }
  }, [center]);

  return (
    <div
      ref={viewport}
      role="region"
      aria-label={m.projects()}
      aria-describedby="grid-help"
      className="project-grid absolute inset-0 cursor-grab overflow-clip select-none"
      inert={!visible}
      data-visible={visible}
    >
      <p className="sr-only" id="grid-help">
        {m.portfolio_help()}
      </p>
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
          {cells.map((cell) => {
            const { column, row } = cell;
            const project = projects[projectIndex(cell, projects.length)];
            const current = column === center.column && row === center.row;
            return (
              <button
                key={`${column}:${row}`}
                type="button"
                aria-haspopup="dialog"
                aria-hidden={!primary.has(cell)}
                tabIndex={current ? 0 : -1}
                className="project-tile absolute flex flex-col text-left outline-offset-6"
                style={{
                  left: `${(column - center.column) * 100}%`,
                  top: `${(row - center.row + stagger(column)) * 100}%`,
                }}
                onClick={(event) => onOpen(project, event.currentTarget)}
              >
                <img
                  src={`/portfolio/${project.slug}.webp`}
                  alt=""
                  draggable={false}
                  className="project-art pointer-events-none aspect-4/3 w-full"
                />
                <span className="pointer-events-none flex items-center gap-1.5 px-0.5 pt-3 font-semibold tracking-[-0.035em]">
                  {project.title}
                  <ArrowUpRight
                    className="size-4 text-muted-foreground"
                    strokeWidth={2}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
