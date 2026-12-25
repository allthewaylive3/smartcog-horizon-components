// scripts/keepPrints.mjs
// Run after a deploy: writes down the print of every file that went out, so the build refuses to change one that
// customers' pages already load. Commit published.json with it.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const at = (path) => new URL(`../${path}`, import.meta.url);
const files = [...readdirSync(at("dist/")).filter((name) => name.includes("@")), ...readdirSync(at("dist/runtime/")).map((name) => `runtime/${name}`)];
const prints = JSON.parse(readFileSync(at("published.json"), "utf8"));
for (const file of files) prints[file] ??= createHash("sha256").update(readFileSync(at(`dist/${file}`))).digest("hex");
writeFileSync(at("published.json"), `${JSON.stringify(prints, null, 2)}\n`);
console.log(`${Object.keys(prints).length} files are published and stay as they are`);
