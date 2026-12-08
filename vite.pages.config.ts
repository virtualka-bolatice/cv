import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves only the prerendered HTML and browser assets, not a Worker.
export default defineConfig({
  nitro: false,
  tanstackStart: {
    server: { entry: "server" },
    pages: [{ path: "/" }],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
  vite: {
    environments: { client: { build: { outDir: "dist/client" } } },
  },
});
