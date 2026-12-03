import { readFileSync } from "node:fs";

/** A file of this repository, by its path from the root. */
export const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
/** JSON as the packages store it: two spaces, one newline at the end. */
export const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
/** The source every package is built from. */
export const source = () => JSON.parse(read("wizelens.json"));
