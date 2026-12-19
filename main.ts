import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = [
  "Black Opium-Inspired Perfume, 30 g Beginner Batch",
  "Inspired by the publicly listed notes only. You need a 0.01 g scale, glass beaker, funnel and spray bottle. Weigh into the beaker:",
  "- black coffee accord 1.20 g",
  "- vanilla absolute 1.10 g",
  "- jasmine absolute 0.45 g",
  "- orange blossom absolute 0.35 g",
  "- pear accord 0.95 g",
  "- pink pepper essential oil 0.30 g",
  "- patchouli essential oil 0.45 g",
  "- cedarwood essential oil 0.60 g",
  "- high-proof perfumer's alcohol (not rubbing alcohol) 24.60 g",
  "Total 30.00 g. Stir gently 2 minutes, funnel into the bottle, cap and label with the date. Macerate 2 weeks in a cool, dark drawer, turning gently daily for the first 3 days, then cure 4 more weeks: 6 weeks before first wear.",
  "Safety: use skin-safe perfume-grade materials. Patch-test the finished perfume on your inner forearm for 24 hours; if skin reddens or itches, stop and rinse. Avoid eyes, broken skin and flames. Ask a doctor if pregnant, nursing or on medication.",
].join("\n");

const MAX_LENGTH = 1000;

if (ENTRY_TEXT.length === 0) {
  throw new Error("Entry text must not be empty.");
}

if (ENTRY_TEXT.length > MAX_LENGTH) {
  throw new Error(
    `Entry text is too long: ${ENTRY_TEXT.length} characters (maximum ${MAX_LENGTH}).`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
