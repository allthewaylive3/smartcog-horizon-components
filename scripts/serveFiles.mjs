// scripts/serveFiles.mjs
// Serves dist/ the way cards.smartcogai.com does, on this computer only: for `pnpm dev` and the tests.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";

const TYPES = { js: "text/javascript", html: "text/html", json: "application/json", txt: "text/plain" };

export function serveFiles(port) {
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    // Only names the build makes, so no path can climb out of dist/
    const file = /^\/(?:runtime\/)?[a-z-]+[\w.@-]*$/.test(pathname) ? pathname : pathname === "/" ? "/gallery.html" : null;
    try {
      const body = readFileSync(new URL(`../dist${file}`, import.meta.url));
      response.writeHead(200, { "Content-Type": TYPES[file.split(".").pop()], "Access-Control-Allow-Origin": "*" }).end(body);
    } catch {
      // Not one of ours
      response.writeHead(404).end();
    }
  });
  return new Promise((done) => server.listen(port, "127.0.0.1", () => done(server)));
}
