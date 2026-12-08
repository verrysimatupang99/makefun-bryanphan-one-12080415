import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence = "Slowly render 20 g of chicken thigh skin until amber and crisp, stir its schmaltz into hot broth, then crown the bowl with shards: roast-chicken aroma, silken strands, loud crunch.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
