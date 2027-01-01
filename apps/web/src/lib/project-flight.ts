// The first six covers form a ring around the profile. The outer copies
// travel behind them, appearing only as they clear the inner ring.
export function projectFlight(x: number, y: number, width: number) {
  const radius = Math.hypot(x, y);
  const outer = radius > width * 1.65;
  const heading = Math.atan2(x, -y);
  // Launch opposite pairs together, starting with the vertical pair.
  const delay = outer ? 110 : ((heading + Math.PI) % Math.PI) * 36;
  const duration = outer ? 840 : 1020;
  const bank = Math.cos(heading * 3) * 28;

  // Rotate the travel vector independently of the cover, so the path
  // curves out of the portrait while the perspective settles flat.
  function pose(travel: number, arc: number, tilt: number, scale: number) {
    return [
      `translate(${-x}px, ${-y}px)`,
      `rotate(${arc}deg)`,
      `translate(${x * travel}px, ${y * travel}px)`,
      `rotate(${bank * tilt - arc}deg)`,
      `perspective(${width * 3}px)`,
      `rotate3d(${y}, ${-x}, 0, ${52 * tilt}deg)`,
      `scale(${scale})`,
    ].join(" ");
  }

  return {
    delay,
    duration,
    frames: [
      {
        transform: pose(0, -42, 1, 0.075),
        opacity: 0,
        easing: "cubic-bezier(.22,.55,.37,1)",
      },
      { opacity: 0, offset: outer ? 0.2 : 0.01 },
      { opacity: 1, offset: outer ? 0.46 : 0.06 },
      {
        transform: pose(1.027, 1, -0.04, 1.014),
        offset: 0.7,
        easing: "cubic-bezier(.35,0,.2,1)",
      },
      { transform: pose(1, 0, 0, 1), opacity: 1 },
    ],
  };
}
