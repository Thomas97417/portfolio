import { expect, test } from "bun:test";
import { freelanceMissions } from "../src/components/portfolio/freelance-missions";
import { projectFeatures } from "../src/components/portfolio/project-features";
import { projects } from "../src/components/portfolio/projects";

test("freelance missions have chronological dates and bilingual descriptions", () => {
  let previousStart = -Infinity;
  for (const { start, end, description } of freelanceMissions) {
    const currentStart = Date.parse(start);
    expect(currentStart).toBeGreaterThanOrEqual(previousStart);
    expect(Date.parse(end)).toBeGreaterThanOrEqual(currentStart);
    previousStart = currentStart;

    const fr = description({}, { locale: "fr" });
    const en = description({}, { locale: "en" });
    expect(fr.trim()).not.toBe("");
    expect(en.trim()).not.toBe("");
    expect(fr).not.toBe(en);
  }
});

test("gallery lengths vary with the project", () => {
  const counts = projects.map(({ slug }) => projectFeatures[slug].length);
  expect(new Set(counts).size).toBeGreaterThan(1);
});

for (const project of projects) {
  test(`${project.title} has distinct visuals and bilingual feature captions`, async () => {
    const features = projectFeatures[project.slug];
    expect(features[0].image).toBe("hero");
    expect(features.length).toBeGreaterThan(3);
    expect(new Set(features.map((feature) => feature.image)).size).toBe(
      features.length,
    );

    for (const { image, title, description } of features) {
      const path = `../public/portfolio/${project.slug}/${image}.webp`;
      const file = Bun.file(new URL(path, import.meta.url));
      expect(await file.slice(8, 12).text()).toBe("WEBP");

      for (const message of [title, description]) {
        const fr = message({}, { locale: "fr" });
        const en = message({}, { locale: "en" });
        expect(fr.trim()).not.toBe("");
        expect(en.trim()).not.toBe("");
        expect(fr).not.toBe(en);
      }
    }
  });
}
