import { useLayoutEffect, useRef, useState } from "react";

import { launchProjects } from "./launch-projects";
import { ProfileAvatar } from "../profile-avatar";
import "./grid-intro.css";

// Decode one copy of each cover during the jumps. On a slow connection,
// allow one more pair of hops, never an indefinite loading screen.
async function waitForImpact(
  intro: HTMLElement,
  bounce: Animation,
  signal: AbortSignal,
) {
  if (bounce.playState === "finished") return;
  const covers = intro.parentElement!.querySelectorAll<HTMLImageElement>(
    ".project-tile[aria-hidden='false'] img",
  );
  const decoded = Promise.allSettled(
    Array.from(covers, (cover) => cover.decode()),
  );
  const first = await Promise.race([bounce.finished, decoded]);
  if (first === bounce && !signal.aborted) {
    for (const animation of intro.getAnimations({ subtree: true })) {
      if (animation.playState === "finished") animation.play();
    }
  }
  await bounce.finished;
}

export function GridIntro() {
  const stage = useRef<HTMLDivElement>(null);
  const [finished, setFinished] = useState(false);

  useLayoutEffect(() => {
    if (finished) return;
    const intro = stage.current!;
    const avatar = intro.querySelector<HTMLElement>(".intro-avatar")!;
    // The first jump starts with the server-rendered page, even before hydration.
    const [bounce] = avatar.getAnimations();
    if (!bounce || getComputedStyle(intro).visibility === "hidden") {
      setFinished(true);
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    let flights: Animation[] = [];
    function finish() {
      if (!signal.aborted) setFinished(true);
    }

    for (const event of [
      "pointerdown",
      "wheel",
      "keydown",
      "focusin",
      "resize",
    ]) {
      window.addEventListener(event, finish, { signal, capture: true });
    }
    matchMedia("(prefers-reduced-motion: reduce)").addEventListener(
      "change",
      finish,
      { signal },
    );

    async function play() {
      await waitForImpact(intro, bounce, signal);
      if (signal.aborted) return;
      flights = launchProjects(intro, avatar);
      await Promise.all(flights.map((flight) => flight.finished));
    }

    void play().then(finish, finish);
    return () => {
      controller.abort();
      for (const flight of flights) flight.cancel();
    };
  }, [finished]);

  if (finished) return null;
  return (
    <div
      ref={stage}
      className="grid-intro pointer-events-none absolute inset-0"
      aria-hidden
    >
      <svg className="intro-rays" viewBox="-100 -100 200 200" fill="none">
        {Array.from({ length: 8 }, (_, index) => (
          <path
            key={index}
            transform={`rotate(${index * 45})`}
            d="M0 -20V-96"
            pathLength="1"
          />
        ))}
      </svg>
      <ProfileAvatar className="intro-avatar" />
    </div>
  );
}
