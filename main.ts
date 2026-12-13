import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Deterministic one-liner: the game character reviews the player.
const LINE =
  "★☆☆☆☆ — Died 14 times to the tutorial slime, hoards 99 potions 'for later,' skips my backstory, and dresses me like a traffic cone. Send help.";

function writeEntry(): void {
  const primary = "/output/entry.txt";
  try {
    mkdirSync(dirname(primary), { recursive: true });
    writeFileSync(primary, LINE + "\n", "utf8");
    return;
  } catch {
    const fallback = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, LINE + "\n", "utf8");
  }
}

writeEntry();
