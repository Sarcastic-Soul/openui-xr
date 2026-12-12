// Library build: one ES module (plus lazy chunks for icon paths and the font), with the
// runtime dependencies left to the app.
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "openui-xr" },
    rollupOptions: { external: [/^three($|\/)/, /^@pmndrs\/uikit($|\/)/, /^@openuidev\/lang-core($|\/)/, /^zod($|\/)/] },
  },
});
