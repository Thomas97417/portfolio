import { afterEach, expect, setSystemTime, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GridControls } from "../src/components/portfolio/grid-controls";
import { profile } from "../src/components/portfolio/projects";
import { getLocale, overwriteGetLocale } from "../src/paraglide/runtime.js";

const originalGetLocale = getLocale;

afterEach(() => {
  overwriteGetLocale(originalGetLocale);
  setSystemTime();
});

function renderCard(primary = true) {
  return renderToStaticMarkup(
    createElement(GridControls, { primary, zoom: 100 }),
  );
}

test("the public card shows availability, work location and contact options in both languages", () => {
  for (const [locale, status, region, workMode, contact] of [
    [
      "fr",
      "Freelance disponible",
      "France métropolitaine",
      "À distance et sur site",
      "Me contacter",
    ],
    [
      "en",
      "Available for freelance work",
      "Mainland France",
      "Remote and on-site",
      "Contact me",
    ],
  ]) {
    overwriteGetLocale(() => locale);
    const card = renderCard();
    for (const text of [status, region, workMode, contact]) {
      expect(card).toContain(text);
    }
    expect(card).toContain(`href="${profile.github}"`);
    expect(card).toContain(`href="${profile.linkedin}"`);
  }
});

test("the card follows Paris daylight saving time", () => {
  setSystemTime(new Date("2027-01-15T12:00:00Z"));
  expect(renderCard()).toContain("UTC+1");
  setSystemTime(new Date("2027-07-15T12:00:00Z"));
  expect(renderCard()).toContain("UTC+2");
});

test("repeated cards keep their contact and navigation controls out of the tab order", () => {
  const controls = renderCard(false).match(/<(?:a|button)\b[^>]*>/g);
  for (const control of controls) {
    expect(control).toContain('tabindex="-1"');
  }
});
