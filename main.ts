import { mkdirSync, writeFileSync } from "node:fs";

// One Word Monday — entry: "Buffering"
// Monday-morning brain, still loading: the video is stuck at 0%,
// the meeting has started, and nothing has finished buffering yet.
// It is fresh where "Tired" or "Coffee" are the first obvious words
// anyone reaches for — nobody's first Monday word is a loading state.
// The wit is in the metaphor (a person as a stalled stream), and it
// works alone with no explanation: everyone has stared at a spinning
// wheel on a Monday morning. 9 characters, inside the 1–16 gate.
const word = "Buffering";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
