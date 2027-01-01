import { projectFlight } from "@/lib/project-flight";

export function launchProjects(intro: HTMLElement, avatar: HTMLElement) {
  const grid = intro.parentElement!;
  const profile = grid.querySelector<HTMLElement>(
    ".grid-controls[aria-hidden='false'] .profile-avatar",
  )!;
  const bounds = intro.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const y = bounds.top + bounds.height / 2;
  const destination = profile.getBoundingClientRect();
  const dx = destination.left + destination.width / 2 - x;
  const dy = destination.top + destination.height / 2 - y;
  const scale = destination.width / avatar.offsetWidth;
  const style = getComputedStyle(avatar);
  const impact = style.transform;
  const ease = style.getPropertyValue("--ease-out").trim();

  // Measure before writing. Leave the offscreen buffer of the infinite grid alone.
  const cards = Array.from(
    grid.querySelectorAll(".grid-cell:not([hidden])"),
    (cell) => ({ cell, rect: cell.getBoundingClientRect() }),
  );

  const flights: Animation[] = [];
  function animate(
    element: Element,
    frames: Keyframe[],
    duration: number,
    delay = 0,
    easing = "linear",
  ) {
    flights.push(
      element.animate(frames, { duration, delay, easing, fill: "both" }),
    );
  }

  intro.dataset.launched = "";
  for (const { cell, rect } of cards) {
    if (
      rect.left > bounds.right ||
      rect.right < bounds.left ||
      rect.top > bounds.bottom ||
      rect.bottom < bounds.top
    ) {
      continue;
    }

    let reveal = 510;
    if (cell.contains(profile)) {
      animate(
        cell.querySelector(".project-art")!,
        [
          { opacity: 0, transform: "translateY(18px) scale(.42)" },
          { opacity: 1, offset: 0.42 },
          { transform: "translateY(0) scale(1)" },
        ],
        550,
        290,
        "cubic-bezier(.2,.85,.23,1.08)",
      );
    } else {
      const flight = projectFlight(
        rect.left + rect.width / 2 - x,
        rect.top + rect.height / 2 - y,
        rect.width,
      );
      animate(cell, flight.frames, flight.duration, flight.delay);
      reveal = flight.delay + 600;
    }

    for (const label of cell.querySelectorAll("[data-intro-reveal]")) {
      animate(
        label,
        [
          { opacity: 0, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        320,
        reveal,
        ease,
      );
      reveal += 75;
    }
  }

  // Hand the portrait back to the real button after both have come to rest.
  animate(profile, [{ opacity: 0 }, { opacity: 1 }], 60, 610);
  const landed = `translate(${dx}px,${dy}px) scale(${scale})`;
  animate(
    avatar,
    [
      { transform: impact, easing: ease },
      {
        transform: "translateY(-8%) scale(1.06)",
        offset: 0.18,
        easing: "cubic-bezier(.48,0,.2,1)",
      },
      { transform: landed, offset: 0.77 },
      { transform: landed, offset: 0.85, opacity: 1 },
      { transform: landed, opacity: 0 },
    ],
    800,
  );
  return flights;
}
