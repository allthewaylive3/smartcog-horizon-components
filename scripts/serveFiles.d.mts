// scripts/serveFiles.d.mts
import type { Server } from "node:http";
export function serveFiles(port: number): Promise<Server>;
