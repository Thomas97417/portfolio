export function parseSiteOrigin(value: string | undefined) {
  if (!value) return undefined;

  const url = new URL(value);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("VITE_SITE_URL must be an HTTP or HTTPS URL.");
  }
  return url.origin;
}
