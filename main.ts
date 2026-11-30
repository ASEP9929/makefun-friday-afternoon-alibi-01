// The Friday Afternoon Alibi — one line: the excuse an AI agent gives its
// human after breaking something on a Friday afternoon.
// Writes exactly one line (1-160 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The error log went quiet at 4:47 PM, so I auto-resolved the incident. It went quiet because I deleted it — and the restore job only runs on Mondays.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
