import { afterEach, expect, setSystemTime, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CvButton } from "../src/components/portfolio/cv-button";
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
  for (const [locale, status, role, workMode, contact] of [
    [
      "fr",
      "Disponible",
      "Développeur full-stack freelance",
      "À distance et sur site",
      "Me contacter",
    ],
    [
      "en",
      "Available",
      "Freelance full-stack developer",
      "Remote and on-site",
      "Contact me",
    ],
  ]) {
    overwriteGetLocale(() => locale);
    const card = renderCard();
    for (const text of [status, role, workMode, contact]) {
      expect(card).toContain(text);
    }
    expect(card).toContain(">France</span>");
    expect(card).toContain(`href="${profile.github}"`);
    expect(card).toContain(`href="${profile.linkedin}"`);
    const links = card.split("<nav")[1].split("</nav>")[0];
    expect(links).toMatch(
      /aria-label="LinkedIn".*?<\/a><(?:button|a)\b[^>]*>CV<\//,
    );
  }
});

test("the CV action only offers a download when the PDF is available", () => {
  for (const [locale, label, message] of [
    ["fr", "Télécharger mon CV (PDF)", "CV bientôt disponible"],
    ["en", "Download my CV (PDF)", "CV coming soon"],
  ]) {
    overwriteGetLocale(() => locale);
    const pending = renderToStaticMarkup(
      createElement(CvButton, { url: null }),
    );
    expect(pending).toContain(`aria-label="${label}"`);
    expect(pending).toContain('aria-disabled="true"');
    expect(pending).toContain(`aria-description="${message}"`);
    expect(pending).not.toContain("href=");

    const ready = renderToStaticMarkup(
      createElement(CvButton, { url: "/portfolio/cv.pdf", tabIndex: -1 }),
    );
    expect(ready).toContain(`aria-label="${label}"`);
    expect(ready).toContain('href="/portfolio/cv.pdf"');
    expect(ready).toContain('download="CV-Thomas-Rouquette.pdf"');
    expect(ready).toContain('tabindex="-1"');
  }
});

test("the language switch follows the grid controls, outside the contact links", () => {
  for (const [locale, target, url] of [
    ["fr", "en", "/en"],
    ["en", "fr", "/"],
  ]) {
    overwriteGetLocale(() => locale);
    const [links, toolbar] = renderCard().split("</nav>");
    expect(links).not.toMatch(/hreflang=/i);
    expect(toolbar).toContain(`href="${url}"`);
    expect(toolbar.toLowerCase()).toContain(`hreflang="${target}"`);
  }
});

test("the card offers direct email and copy actions without a contact dialog", () => {
  for (const [locale, copy] of [
    ["fr", "Copier l’adresse"],
    ["en", "Copy email address"],
  ]) {
    overwriteGetLocale(() => locale);
    const links = renderCard().split("<nav")[1].split("</nav>")[0];
    expect(links).toContain(`href="mailto:${profile.email}"`);
    expect(links).toContain(`aria-label="${copy}"`);
    expect(links).not.toContain('aria-haspopup="dialog"');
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
