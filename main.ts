import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// AI Shorts formula (max 280 chars): hook template, caption system, retention
// beat map and tool chain, applied beat by beat to "I Let My AI Farm a
// Testnet While I Slept" (30s faceless Short).
// Revised: spell out "tomorrow's question" so the open loop is explicit,
// and tighten "yellow on numbers" to "yellow numbers" to pay for it.
const entry =
  "HOOK 0-2s: alarm 06:00, balance moved: 'My AI farmed while I slept.' CAPTIONS: word-by-word, yellow numbers. BEATS: 2-12 log 02:00/03:30/05:00; 12-22 the one failure; 22-30 balance now + tomorrow's question. TOOLS: gen+TTS+captions+cut. Same hook/caption/beats lock every Short.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
