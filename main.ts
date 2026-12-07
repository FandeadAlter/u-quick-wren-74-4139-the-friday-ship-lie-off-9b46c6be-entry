import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Ship it Friday — Monday me is a total stranger with my password, but somehow he'll know what I meant.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
