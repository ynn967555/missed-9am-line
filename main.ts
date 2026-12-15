import { mkdirSync, writeFileSync } from "node:fs";
const entry = "Sorry, my building elevator held a tiny meeting between floors and refused to adjourn.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
