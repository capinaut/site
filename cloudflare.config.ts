import { defineConfig } from "cf/config";

// Assets-only Worker serving ./public (deploy with `cf deploy ./public`).
export default defineConfig({
  worker: {
    name: "capinaut-site",
    compatibilityDate: "2026-12-01",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    domains: ["capinaut.com", "www.capinaut.com", "capinaut.dev", "www.capinaut.dev"],
  },
});
