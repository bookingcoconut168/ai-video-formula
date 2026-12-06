import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `AI VIDEO FORMULA: LOCK CHARACTER, SOUND & QUALITY
TEMPLATE: [STYLE]+[SHEET]+[SEED 4177]+[ACTION]+[LIGHT]+[MOTION]
WORKFLOW: 1) Sheet. 2) Ref frame. 3) Lock seed. 4) Prompt per scene. 5) Generate. 6) Sound. 7) QC 0/2/4s.
TOOLS: Midjourney v6, Kling 2.1, ElevenLabs, DaVinci Resolve.
CHARACTER: Milo, small orange tabby, big green eyes, blue knitted scarf. Seed 4177 every call, never re-roll. milo_ref.png + --cref --cw 100 each scene.
SOUND: Milo = one ElevenLabs clone "Warm Cat". Rain -18dB, piano 72BPM C major, same stem; meow -12dB.
QUALITY: 9:16 720x1280, 24fps, Pixar 3D, soft warm light, motion 3/10, slow push-in, no cuts. Negative: no extra limbs, no text.
S1: Milo walks alone, gentle rain, lantern unlit. S2: lantern glows warm gold, rain turns to sparkles. S3: Milo shares light with friends under one big umbrella.
CARRY-OVER: next scene starts from prior scene's last frame, same sheet, seed, ref, voice, music; drift = regenerate that scene only.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt".replace(/\/entry\.txt$/, "");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
