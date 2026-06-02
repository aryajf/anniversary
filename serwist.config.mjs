import { spawnSync } from "node:child_process";
import { serwist } from "@serwist/next/config";

// A stable revision for the offline fallback (git SHA, else random).
const revision =
  spawnSync("git", ["rev-parse", "HEAD"], { encoding: "utf-8" }).stdout?.trim() ||
  crypto.randomUUID();

// Configurator mode: the SW is built by `serwist build` (Turbopack-friendly).
export default serwist({
  swSrc: "app/sw.ts",
  swDest: "public/sw.js",
  additionalPrecacheEntries: [{ url: "/~offline", revision }],
});
