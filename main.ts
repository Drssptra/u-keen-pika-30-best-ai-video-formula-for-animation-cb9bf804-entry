import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `1 FORMULA [STYLE]+[CHARACTER]+[ACTION]+[LIGHT]+[CAMERA]+[AUDIO];negative:redesign,extra limbs,drift,morphing.
2 TOOLS:Flux/Midjourney turnaround(front/side/expr.),--cref hero --cw 100,seed 4242->first+last frames->Kling/Runway i2v 5s,reference max,motion 4/10,never text-only->upscale 1080x1920,one LUT;regen drifting shots.
3 CHARACTER LOCK:verbatim+hero ref+seed 4242 every scene:'Milo,small orange tabby,big green eyes,blue knitted scarf.'
4 SOUND LOCK:one cloned voice/character,never recast(Milo:same warm meow);locked stems:rain,C-major piano,lantern chime;-14 LUFS,duck music under meows.
5 QUALITY:Pixar-style 3D,soft warm light,9:16,24fps,slow dolly/pan,no mid-motion cuts.
6 MILO S1:locks+Milo alone,gentle rain,unlit lantern,blue-grey,slow push-in.S2:same setup,lantern kindles gold,rain->sparkles,chime rises.S3:same+friends(own sheets/voices),big umbrella,shared gold light,piano resolves.
7 CARRY:end frame=next start ref;reuse seed/sheet/voice/LUT/stems;QC eyes/scarf/limbs or regen.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
