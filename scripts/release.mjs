// Copies the finished build from dist/ to the repository root, which is the
// folder GitHub Pages serves.
import { cp, rm } from "node:fs/promises";

const root = new URL("../", import.meta.url);
await rm(new URL("assets", root), { recursive: true, force: true });
await cp(new URL("dist", root), root, { recursive: true });
console.log("Copied dist/ to the repository root");
