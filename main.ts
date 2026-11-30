import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I brought you a mouse and you screamed like I handed you a grenade.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
