import { Maximize2 } from "lucide-react";
import { useRef, type Touch, type TouchEvent } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";
import { FeatureList } from "./feature-list";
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
            className="project-preview grid aspect-8/5 w-full touch-pan-y touch-pinch-zoom cursor-zoom-in overflow-hidden bg-muted -outline-offset-4 select-none"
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
                fetchPriority={i === index ? "high" : "low"}
                className="col-start-1 row-start-1 aspect-8/5 w-full object-contain transition-opacity duration-200 aria-hidden:opacity-0"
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
              className="col-start-1 row-start-1 transition-none *:transition-none aria-hidden:invisible"
            >
              <h3 className="text-lg leading-tight font-semibold tracking-tight max-[60rem]:pr-21 sm:text-xl">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">
                {feature.description}
              </p>
            </div>
          ))}
        </figcaption>
      </figure>
      <FeatureList features={features} index={index} onSelect={onSelect} />
    </>
  );
}
