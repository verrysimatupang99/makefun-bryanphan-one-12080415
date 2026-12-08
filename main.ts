import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const upgradeSentence =
  "Off the heat, stir 1 tablespoon of XO sauce into steaming broth: dried scallop, dried shrimp and Jinhua ham turn it briny-sweet and smoky, russet oil lacquering springy strands.";

const characterCount = Array.from(upgradeSentence).length;
if (characterCount > 180 || upgradeSentence.trim().length === 0) {
  throw new Error(`entry must be non-empty and at most 180 characters; got ${characterCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), upgradeSentence, "utf8");
