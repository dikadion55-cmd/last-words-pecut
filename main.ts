import fsL1 from "node:fs";
import pathL1 from "node:path";

const textL1 = "Tell my charger I loved it, tell my apps I never liked them, and tell the group chat I died doing what I loved: leaving all of you on read.";
const dirL1 = process.env["MAKEFUN_OUTPUT_DIR"] || "/output";
fsL1.mkdirSync(dirL1, { recursive: true });
const outL1 = pathL1.join(dirL1, "entry.txt");
fsL1.writeFileSync(outL1, textL1, "utf8");
