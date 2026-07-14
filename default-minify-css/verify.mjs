import { readFileSync, readdirSync } from "node:fs";
import { TraceMap, originalPositionFor } from "@jridgewell/trace-mapping";

const assets = "dist/assets";
const js = readdirSync(assets).find((file) => file.endsWith(".js"));
const code = readFileSync(`${assets}/${js}`, "utf8");
const map = new TraceMap(JSON.parse(readFileSync(`${assets}/${js}.map`, "utf8")));

for (let offset = code.indexOf("return"); offset !== -1; offset = code.indexOf("return", offset + 1)) {
  const before = code.slice(0, offset);
  const generated = {
    line: before.split("\n").length,
    column: offset - before.lastIndexOf("\n") - 1,
  };
  const original = originalPositionFor(map, generated);
  if (original.source?.endsWith("/src/App.tsx")) {
    if (original.line !== 11 || original.column !== 2) throw new Error(JSON.stringify(original));
    console.log(`return maps to ${original.source}:${original.line}:${original.column}`);
    process.exit(0);
  }
}

throw new Error("No generated return maps to src/App.tsx");
