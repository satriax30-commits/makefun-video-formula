import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Milo's Lantern Formula \u2014 Seed 417, One Voice, One Look. " +
  "Template: [Milo sheet] + [action] + [light] + [rain]. " +
  "Workflow: 1. Lock Milo sheet. 2. Render Scene 1 still in Veo 3. " +
  "3. Check scarf and eyes. 4. Animate 8 seconds. 5. Repeat Scenes 2 and 3. " +
  "6. Mix sound in ElevenLabs. Chain: Veo 3, ElevenLabs, CapCut. " +
  "Settings: 1080x1920, 24fps, seed 417, 8 seconds, motion 3 of 10. " +
  "Character: Milo is a small orange tabby cat. Milo has big green eyes. " +
  "Milo wears a blue knitted scarf. Use Milo sheet image as reference in every scene. " +
  "Never change seed 417. " +
  "Sound: Milo meows in ElevenLabs voice MiloWarm417. Rain sits at -18 dB. " +
  "Piano plays 72 bpm in C major. " +
  "Quality: Pixar-style 3D, soft warm light, 9:16, 24fps. " +
  "Scene 1: Milo walks alone in gentle rain. Lantern stays unlit. " +
  "Scene 2: Lantern glows warm gold at 3200K. Rain turns to 60 sparkles. " +
  "Scene 3: Milo shares light under one big red umbrella. Three friends sit close. " +
  "Carryover: reuse Scene 1 last frame. Reuse seed 417. Reuse MiloWarm417.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
