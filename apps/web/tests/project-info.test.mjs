import { afterEach, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { freelanceMissions } from "../src/components/portfolio/freelance-missions";
import { ItemDetails } from "../src/components/portfolio/item-details";
import { ProjectFacts } from "../src/components/portfolio/project-info";
import { kscan, profile, projects } from "../src/components/portfolio/projects";
import { Dialog } from "../src/components/ui/dialog";
import { getLocale, overwriteGetLocale } from "../src/paraglide/runtime.js";

const originalGetLocale = getLocale;
afterEach(() => overwriteGetLocale(originalGetLocale));

function renderCard(item) {
  return renderToStaticMarkup(
    createElement(Dialog.Root, null, createElement(ItemDetails, { item })),
  );
}

for (const [locale, details, status, role, period, challenge, results] of [
  [
    "fr",
    "Détails du projet",
    "Statut",
    "Mon rôle",
    "Période",
    "Défi technique",
    "Résultats",
  ],
  [
    "en",
    "Project details",
    "Status",
    "My role",
    "Period",
    "Technical challenge",
    "Results",
  ],
]) {
  test(`all projects have a localised details menu in ${locale}`, () => {
    overwriteGetLocale(() => locale);
    expect(renderCard(profile)).not.toContain(details);
    const challenges = new Set();
    for (const project of projects) {
      const card = renderCard(project);
      expect(card).toContain('aria-expanded="false"');
      expect(card).toContain(`aria-label="${details}"`);
      expect(card).not.toContain(status);
      expect(card).not.toContain(project.challenge());

      const facts = renderToStaticMarkup(
        createElement(ProjectFacts, { project }),
      );
      for (const label of [role, period, status, challenge]) {
        expect(facts).toContain(label);
      }
      expect(facts).toContain(project.role());
      expect(facts).toContain(project.period());
      expect(project.period()).toMatch(/20\d\d/);
      expect(project.period()).toMatch(
        locale === "fr" ? /\d+ (semaines|mois)$/ : /\d+ (weeks|months)$/,
      );
      expect(facts).toContain(project.challenge());
      challenges.add(project.challenge());
      if (project.results) {
        expect(facts).toContain(results);
        expect(facts).toContain(project.results());
      } else {
        expect(facts).not.toContain(results);
      }
    }
    expect(challenges.size).toBe(projects.length);
  });
}

test("KSCAN uses the confirmed freelance period on the project and profile", () => {
  const mission = freelanceMissions.find(({ title }) => title === kscan.title);
  expect(mission.start).toBe("2025-04");
  expect(mission.end).toBe("2025-11");
  expect(mission.sample).toBeFalsy();
  for (const [locale, duration] of [
    ["fr", "8 mois"],
    ["en", "8 months"],
  ]) {
    overwriteGetLocale(() => locale);
    expect(kscan.period()).toContain("2025");
    expect(kscan.period()).toContain(duration);
    expect(kscan.challenge()).toContain("Python");
  }
});
