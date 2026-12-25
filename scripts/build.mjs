// scripts/build.mjs
// Builds dist/: the shared Svelte, one file for each card, the manifest and the gallery. Every card is built on
// its own, so changing one never changes another's file.
import { createHash } from "node:crypto";
import { appendFileSync, cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { build, runnerImport } from "vite";

const root = new URL("..", import.meta.url).pathname;
const dist = `${root}dist`;
const { version: svelteVersion } = JSON.parse(readFileSync(`${root}node_modules/svelte/package.json`, "utf8"));
const RUNTIME = `runtime/svelte-${svelteVersion}.js`;

const read = async (path) => (await runnerImport(`${root}${path}`, { configFile: false, logLevel: "error" })).module;
const { CARDS } = await read("src/manifest.ts");
const { SVELTE_VERSION } = await read("node_modules/@smartcog/shared/src/cardContract.ts");
if (SVELTE_VERSION !== svelteVersion) throw new Error(`Svelte ${svelteVersion} is installed, and Horizon runs on ${SVELTE_VERSION}`);

// One entry to one file, without a name of its own for anything it takes along.
async function bundle(entry, file, { isRuntime = false } = {}) {
  const isSvelte = (id) => /^svelte(\/|$)/.test(id);
  await build({
    root, configFile: false, logLevel: "error", publicDir: false,
    plugins: [svelte({ configFile: `${root}svelte.config.js` })],
    build: {
      outDir: dist, emptyOutDir: false, target: "es2022", minify: true, cssMinify: true, modulePreload: false,
      lib: { entry: `${root}${entry}`, formats: ["es"], fileName: () => file },
      rollupOptions: isRuntime ? {} : { external: isSvelte, output: { paths: (id) => (isSvelte(id) ? `./${RUNTIME}` : id) } },
    },
  });
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
await bundle("src/runtime.ts", RUNTIME, { isRuntime: true });
for (const [name, { version }] of Object.entries(CARDS)) await bundle(`src/cards/${name}/index.ts`, `${name}@${version}.js`);

const cards = Object.entries(CARDS).map(([name, card]) => ({ name, ...card }));
writeFileSync(`${dist}/manifest.json`, `${JSON.stringify({ svelte: svelteVersion, cards }, null, 2)}\n`);
await bundle("gallery/gallery.ts", "gallery.js");
cpSync(`${root}gallery/index.html`, `${dist}/gallery.html`);
cpSync(`${root}public`, dist, { recursive: true });
// A file with a version in its name may be kept for good. Cloudflare takes one star in a rule, so each has its own
const FOR_GOOD = "  Cache-Control: public, max-age=31536000, immutable\n";
appendFileSync(`${dist}/_headers`, [`/${RUNTIME}`, ...cards.map(({ name, version }) => `/${name}@${version}.js`)].map((path) => `${path}\n${FOR_GOOD}`).join(""));

// What was published stays as it was: published.json keeps the print of every file that went out
const published = JSON.parse(readFileSync(`${root}published.json`, "utf8"));
const changed = Object.entries(published).filter(([file, print]) => existsSync(`${dist}/${file}`) && createHash("sha256").update(readFileSync(`${dist}/${file}`)).digest("hex") !== print);
if (changed.length > 0) throw new Error(`Already published, so it needs a new version in src/manifest.ts: ${changed.map(([file]) => file).join(", ")}`);
console.log(`dist/: ${cards.length} cards on Svelte ${svelteVersion}`);
