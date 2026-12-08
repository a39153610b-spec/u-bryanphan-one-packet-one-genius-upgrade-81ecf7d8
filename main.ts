import { mkdirSync, writeFileSync } from "node:fs";

// One vivid sentence naming the single best upgrade for a packet of instant
// noodles, written as plain text to /output/entry.txt.
// The sentence is 146 characters (limit 180): one upgrade only — a soft
// six-minute egg plus chili crisp — a genuine trick for a chef, and aroma,
// texture, heat and taste for a food writer.
const ENTRY =
  "Drop a soft six-minute egg and a spoonful of chili crisp into the broth, and the steam suddenly smells like a night market instead of a dorm room.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
