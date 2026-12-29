import { Maximize2 } from "lucide-react";
import { useRef, type Touch, type TouchEvent } from "react";

import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { GalleryControls } from "./gallery-controls";
import { ImageViewer } from "./image-viewer";
import { ItemSummary } from "./item-details";
import { projectFeatures } from "./project-features";
import type { Project } from "./projects";
import "./project-gallery.css";

export function ProjectGallery({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (index: number) => void;
}) {
  const features = projectFeatures[project.slug];
  const current = features[index];
  const touch = useRef<Touch | null>(null);
  const folder = `/portfolio/${project.slug}`;

  function move(step: number) {
    onSelect(index + step);
  }

  function onTouchEnd(event: TouchEvent) {
    const start = touch.current;
    touch.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const x = end.clientX - start.clientX;
    const y = end.clientY - start.clientY;
    if (Math.abs(x) > Math.max(48, Math.abs(y) * 1.5)) move(x < 0 ? 1 : -1);
  }

  const controls = (
    <GalleryControls index={index} count={features.length} onMove={move} />
  );

  return (
    <div className="project-gallery">
      <div className="project-stage relative isolate flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-2xl bg-muted">
        <img
          src={`${folder}.webp`}
          className="absolute inset-0 -z-10 size-full scale-125 object-cover opacity-80 blur-3xl"
          alt=""
        />
        <Dialog.Root>
          <Dialog.Trigger
            aria-label={m.portfolio_enlarge({ title: current.title() })}
            className="group relative aspect-8/5 w-full touch-pan-y touch-pinch-zoom cursor-zoom-in rounded-xl select-none"
            onTouchStart={(event) => {
              touch.current =
                event.touches.length === 1 ? event.touches[0] : null;
            }}
            onTouchEnd={onTouchEnd}
          >
            {features.map((feature, i) => (
              <img
                key={feature.image}
                src={`${folder}/${feature.image}.webp`}
                alt={feature.title()}
                aria-hidden={i !== index}
                draggable={false}
                className="absolute inset-0 m-auto max-h-full rounded-lg shadow-xl ring-1 ring-black/10 transition-opacity duration-200 aria-hidden:opacity-0 sm:rounded-xl"
              />
            ))}
            <span className="portfolio-panel absolute top-[calc(100%+var(--stage-gap))] right-0 grid size-11.5 place-items-center transition-transform group-hover:scale-105">
              <Maximize2 className="size-4" />
            </span>
          </Dialog.Trigger>
          <ImageViewer
            title={current.title()}
            src={`${folder}/${current.image}.webp`}
          >
            {controls}
          </ImageViewer>
        </Dialog.Root>
        {controls}
      </div>
      <div className="flex flex-col-reverse justify-center gap-5 lg:flex-col lg:gap-6">
        <ItemSummary item={project} />
        <div
          role="group"
          aria-label={m.portfolio_features()}
          className="hidden space-y-1 lg:block"
        >
          {features.map((feature, i) => (
            <button
              type="button"
              key={feature.image}
              aria-pressed={i === index}
              onClick={() => onSelect(i)}
              className="feature-option group flex w-full cursor-pointer gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-muted/60 aria-pressed:bg-muted"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 font-mono text-sm text-muted-foreground group-aria-pressed:text-foreground"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block font-semibold tracking-tight">
                  {feature.title()}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-foreground/75">
                  {feature.description()}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="border-b border-input pb-4 lg:sr-only"
        >
          <h3 className="text-lg font-semibold">{current.title()}</h3>
          <p className="mt-1 text-sm leading-relaxed text-foreground/75">
            {current.description()}
          </p>
        </div>
      </div>
    </div>
  );
}
