#!/usr/bin/env node
// Builds the application into vercel/ (rapt build), keeps the Vercel files (api/, vercel.json) and
// adds what the functions import directly. Run it after a change of the sources, then commit
// vercel/: Vercel installs its dependencies and deploys it as is (Root Directory: vercel).
//
//   node scripts/build-vercel.mjs                 # rapt on the PATH
//   RAPT="node ../rap-transpiler/packages/compiler/dist/cli.js" node scripts/build-vercel.mjs
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "vercel");
const rapt = process.env.RAPT ?? "rapt";

execSync(`${rapt} build "${root}" --out "${out}"`, { stdio: "inherit" });

// the functions import kysely (reset) next to the runtime: same version as the runtime
const pkgFile = path.join(out, "package.json");
const pkg = JSON.parse(readFileSync(pkgFile, "utf8"));
const runtime = JSON.parse(readFileSync(path.join(out, "vendor", "open-rap-runtime", "package.json"), "utf8"));
pkg.dependencies.kysely = runtime.dependencies.kysely;
// no embedded database on Vercel: PostgreSQL (Neon) through DATABASE_URL
delete pkg.optionalDependencies;
pkg.engines = { node: "22.x" };
writeFileSync(pkgFile, `${JSON.stringify(pkg, null, 2)}\n`);

// Vercel serves the static files of public/ only: everything else goes to the function
mkdirSync(path.join(out, "public"), { recursive: true });
writeFileSync(path.join(out, "public", ".gitkeep"), "");
console.log(`vercel/ ready: commit it, then deploy with Root Directory "vercel"`);
