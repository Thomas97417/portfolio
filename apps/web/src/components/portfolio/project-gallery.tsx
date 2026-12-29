import { Maximize2 } from "lucide-react";
import { useRef, type Touch, type TouchEvent } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { GalleryControls } from "./gallery-controls";
import { ImageViewer } from "./image-viewer";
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
  const features = projectFeatures[project.slug].map((feature) => ({
    src: `/portfolio/${project.slug}/${feature.image}.webp`,
    title: feature.title(),
    description: feature.description(),
  }));
  const current = features[index];
  const touch = useRef<Touch | null>(null);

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
    <>
      <figure className="project-stage">
        <Dialog.Root>
          <Dialog.Trigger
            aria-label={m.portfolio_enlarge({ title: current.title })}
            className="project-preview grid w-full touch-pan-y touch-pinch-zoom cursor-zoom-in items-center overflow-hidden bg-muted -outline-offset-4 select-none"
            onTouchStart={(event) => {
              touch.current =
                event.touches.length === 1 ? event.touches[0] : null;
            }}
            onTouchEnd={onTouchEnd}
          >
            {features.map((feature, i) => (
              <img
                key={feature.src}
                src={feature.src}
                alt={feature.title}
                aria-hidden={i !== index}
                draggable={false}
                className="col-start-1 row-start-1 aspect-[auto_8/5] w-full transition-opacity duration-200 aria-hidden:opacity-0"
              />
            ))}
          </Dialog.Trigger>
          {controls}
          <Dialog.Trigger
            aria-label={m.portfolio_zoom_in()}
            className={buttonVariants({
              variant: "ghost",
              size: "icon",
              className: "feature-zoom",
            })}
          >
            <Maximize2 className="size-[1.125rem]" />
          </Dialog.Trigger>
          <ImageViewer title={current.title} src={current.src}>
            {controls}
          </ImageViewer>
        </Dialog.Root>
        <figcaption
          className="project-caption grid items-start min-[60rem]:items-center"
          aria-live="polite"
          aria-atomic="true"
        >
          {/* Stack captions so changing slides never moves the controls. */}
          {features.map((feature, i) => (
            <div
              key={feature.src}
              aria-hidden={i !== index}
              className="col-start-1 row-start-1 transition-none aria-hidden:invisible"
            >
              <h3 className="text-lg leading-tight font-semibold tracking-tight max-[60rem]:pr-10 sm:text-xl">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">
                {feature.description}
              </p>
            </div>
          ))}
        </figcaption>
      </figure>
      <div
        role="group"
        aria-label={m.portfolio_features()}
        className="feature-list"
      >
        {features.map((feature, i) => (
          <button
            type="button"
            key={feature.src}
            aria-pressed={i === index}
            onClick={() => onSelect(i)}
            className="feature-option group flex min-w-0 cursor-pointer items-center gap-4 rounded-lg text-left text-[clamp(0.875rem,1.05vw,1rem)] font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:font-semibold aria-pressed:text-foreground"
          >
            <img
              src={feature.src}
              alt=""
              draggable={false}
              className="aspect-8/5 w-full shrink-0 rounded-[0.6rem] object-cover ring-1 ring-foreground/10 transition-shadow group-hover:ring-foreground/40 group-aria-pressed:ring-2 group-aria-pressed:ring-ring group-aria-pressed:ring-offset-2 group-aria-pressed:ring-offset-card min-[60rem]:w-[clamp(4.5rem,7.5vw,7.5rem)]"
            />
            <span className="max-[60rem]:sr-only">{feature.title}</span>
          </button>
        ))}
      </div>
    </>
  );
}
