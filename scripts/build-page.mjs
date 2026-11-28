// Starts dist-page/ (the Milestone 3 test page) from scratch and copies ONLY the page and its font into it.
// It runs first in `pnpm build:page`; tsc (dist-page/js/) and Tailwind (dist-page/page.css) write after it, so the
// delete here never removes their output. Only dist-page/ is served (port 8081), never the repo root (SEC-1).
import { cpSync, mkdirSync, rmSync } from "node:fs";

const OUT = "dist-page";
const FILES = [
  ["src/index.html", `${OUT}/index.html`],
  // page.css asks for ./assets/fonts/instrument-sans-latin.woff2 (the url() of the root tailwind.css).
  ["assets/fonts/instrument-sans-latin.woff2", `${OUT}/assets/fonts/instrument-sans-latin.woff2`],
];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/assets/fonts`, { recursive: true });
for (const [from, to] of FILES) cpSync(from, to);
console.log(`build-page: copied ${FILES.map(([from]) => from).join(", ")} into ${OUT}/`);
