import { mkdirSync, writeFileSync } from "node:fs";

const noodleUpgrade =
  "One pack of instant noodles got a genius upgrade when I added an egg — now it's not dinner, it's a comeback story.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", noodleUpgrade + "\n", "utf8");
console.log(noodleUpgrade);
