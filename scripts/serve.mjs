// scripts/serve.mjs
// The gallery on this computer.
import { serveFiles } from "./serveFiles.mjs";

const PORT = 4300;
await serveFiles(PORT);
console.log(`The cards: http://localhost:${PORT}`);
