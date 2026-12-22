import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const pkg = JSON.parse(readFileSync("./package.json", "utf8"));
await import(pathToFileURL(resolve(pkg.main)).href);
console.log("Check passed:", pkg.main);
