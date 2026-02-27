import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  // Keep "use client" directives intact for Next.js App Router consumers
  banner: {},
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    };
  },
  external: [
    "react",
    "react-dom",
    "next",
    // Radix primitives are peer deps — let consumers resolve their own version
    "@radix-ui/react-dialog",
    "@radix-ui/react-tooltip",
    "@radix-ui/react-label",
    "@radix-ui/react-slot",
  ],
  // Inline small helpers (cn, cva) into the bundle
  noExternal: ["clsx", "tailwind-merge", "class-variance-authority"],
  treeshake: true,
  splitting: false,
});
