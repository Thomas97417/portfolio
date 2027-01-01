// Shared by Vite and the browser. Only put public values here.
export const appConfig = {
  name: "Thomas",
  logo: "/portfolio/mark.svg",
  devPort: 3001,
  theme: {
    default: "system",
    storageKey: "vite-ui-theme",
  },
} as const;
