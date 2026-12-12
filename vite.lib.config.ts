// Library build: one ES module (plus lazy chunks for icon paths and the font), with the
// runtime dependencies left to the app.
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: true,
    // dist/ is committed (installs from GitHub's tarball need no build step): no source maps, and
    // chunk names without hashes so a rebuild only changes what changed.
    sourcemap: false,
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "openui-xr" },
    rollupOptions: {
      external: [/^three($|\/)/, /^@pmndrs\/uikit($|\/)/, /^@openuidev\/lang-core($|\/)/, /^zod($|\/)/],
      output: { chunkFileNames: "[name].js" },
    },
  },
});
