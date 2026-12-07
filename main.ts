// AI animation formula for Milo and the Rain Lantern. Writes one text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  "TOOLS ComfyUI: Flux dev, Flux Kontext, Wan2.2 TI2V-5B; ElevenLabs, Suno, CapCut",
  "CHARACTER LOCK Flux seed 4242: Milo front/side/back sheet. MILO=small orange tabby cat, big green eyes, blue knitted scarf. STYLE=Pixar-style 3D, soft warm light. Per scene, Kontext (sheet as reference, seed 4242) makes a 9:16 keyframe",
  "VIDEO keyframe→Wan I2V, 704x1280, 24fps, 121 frames, seed 4242, 20 steps, cfg 5, uni_pc, shift 8",
  "PROMPT MILO, STYLE, [action], [light], slow dolly-in, smooth gentle motion",
  "S1 walks alone, gentle rain, unlit paper lantern; cool blue",
  "S2 same lantern lights gold, rain turns to sparkles, eyes widen",
  "S3 under one big umbrella shares the glow with a white rabbit and brown puppy; same lantern",
  "SOUND 3 layers: one ElevenLabs meow file, reused in S1-S3; one rain loop at -18dB; one Suno piano track, 70bpm, C major, no vocals, -14dB; chime in S2",
  "CARRY never edit MILO/STYLE/seed; reference the sheet, not the last clip; redo if scarf or eyes drift; one LUT; upscale all to 1080x1920",
].join("\n");

// The gate: UTF-8 text of 1 to 1000 characters, not only white space.
const chars = [...text].length;
if (chars < 1 || chars > 1000 || text.trim() === "") {
  throw new Error(`entry must be 1-1000 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${chars} chars`);
