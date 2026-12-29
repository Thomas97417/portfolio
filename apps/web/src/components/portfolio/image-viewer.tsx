import { X, ZoomIn, ZoomOut } from "lucide-react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { m } from "@/paraglide/messages.js";

interface ViewerProps {
  src: string;
  title: string;
  children: ReactNode;
}

export function ImageViewer(props: ViewerProps) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop
        forceRender
        className="portfolio-backdrop fixed inset-0 z-50 bg-black/65 backdrop-blur-md"
      />
      <ViewerContent {...props} />
    </Dialog.Portal>
  );
}

function ViewerContent({ src, title, children }: ViewerProps) {
  const [zoomed, setZoomed] = useState(
    () => window.matchMedia("(width < 40rem)").matches,
  );
  const viewport = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0.5, y: 0.5 });
  const toggle = () => setZoomed(!zoomed);
  const action = zoomed ? m.portfolio_zoom_out() : m.portfolio_zoom_in();

  useLayoutEffect(() => {
    const pane = viewport.current!;
    pane.scrollLeft =
      pane.scrollWidth * target.current.x - pane.clientWidth / 2;
    pane.scrollTop =
      pane.scrollHeight * target.current.y - pane.clientHeight / 2;
    target.current = { x: 0.5, y: 0.5 };
  }, [src, zoomed]);

  return (
    <Dialog.Popup className="portfolio image-viewer fixed top-1/2 left-1/2 z-50 grid -translate-1/2 items-center gap-3 overflow-hidden rounded-3xl bg-card p-3 text-card-foreground shadow-2xl outline-none">
      <Dialog.Title
        aria-live="polite"
        className="pl-1 text-sm leading-tight font-semibold tracking-tight sm:text-lg"
      >
        {title}
      </Dialog.Title>
      <div className="col-span-full row-start-3 justify-self-center sm:col-span-1 sm:col-start-2 sm:row-start-1">
        {children}
      </div>
      <div className="flex items-center gap-1">
        <Button
          size="icon"
          variant="ghost"
          aria-label={action}
          onClick={toggle}
        >
          {zoomed ? (
            <ZoomOut className="size-5" />
          ) : (
            <ZoomIn className="size-5" />
          )}
        </Button>
        <Dialog.Close
          aria-label={m.close()}
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <X className="size-5" />
        </Dialog.Close>
      </div>
      <div
        ref={viewport}
        data-zoomed={zoomed}
        role="region"
        aria-label={title}
        tabIndex={zoomed ? 0 : undefined}
        className="col-span-full min-h-0 self-stretch overflow-auto overscroll-contain rounded-xl"
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label={`${action} — ${title}`}
          className={
            zoomed
              ? "block w-[max(64rem,160%)] cursor-zoom-out"
              : "block w-full cursor-zoom-in"
          }
          onClick={(event) => {
            if (!zoomed && event.detail) {
              const rect = event.currentTarget.getBoundingClientRect();
              target.current = {
                x: (event.clientX - rect.left) / rect.width,
                y: (event.clientY - rect.top) / rect.height,
              };
            }
            toggle();
          }}
        >
          <img
            src={src}
            alt={title}
            draggable={false}
            className={
              zoomed
                ? "w-full"
                : "max-h-[calc(100dvh-7rem)] w-full object-contain"
            }
          />
        </button>
      </div>
    </Dialog.Popup>
  );
}
