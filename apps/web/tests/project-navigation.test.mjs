import { afterEach, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { ProjectDock } from "../src/components/portfolio/project-dock";
import { projects } from "../src/components/portfolio/projects";
import { getLocale, overwriteGetLocale } from "../src/paraglide/runtime.js";

const originalGetLocale = getLocale;
afterEach(() => overwriteGetLocale(originalGetLocale));

test("the project dock follows the list and wraps in both directions", () => {
  for (const [locale, previous, next] of [
    ["fr", "Projet précédent", "Projet suivant"],
    ["en", "Previous project", "Next project"],
  ]) {
    overwriteGetLocale(() => locale);
    for (const [index, project] of projects.entries()) {
      const dock = renderToStaticMarkup(
        createElement(ProjectDock, { project }),
      );
      const [back, forward] = dock.split("</button>");
      expect(back).toContain(previous);
      expect(back).toContain((projects[index - 1] ?? projects.at(-1)).title);
      expect(forward).toContain(next);
      expect(forward).toContain((projects[index + 1] ?? projects[0]).title);
    }
  }
});
