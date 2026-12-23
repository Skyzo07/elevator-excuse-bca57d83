// One-line excuse from an elevator that stopped between floors, written
// to the exact file the judge reads. First draft: the floor that renamed
// itself 13-to-14 and the machine refusing to serve a liar.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "Floor 13 renamed itself 14 and I refuse to deliver anyone to a liar, " +
  "so we are waiting here until it admits what it is.";

if (excuse.length < 1 || excuse.length > 160 || excuse.includes("\n")) {
  throw new Error(`entry must be one line of 1-160 chars, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
