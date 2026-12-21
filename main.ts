import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const verdict = "Bitcoin will beat AI stocks over the next 12 months";
const reason =
  "AI must climb a mountain of capex to earn its price, while Bitcoin's fixed supply rises on scarcity alone";
const call = `${verdict}: ${reason}.`;

const limit = 180;
if (call.length === 0 || call.length > limit) {
  throw new Error(`entry must be 1-${limit} characters, got ${call.length}`);
}
if (!call.includes("Bitcoin") || !call.includes("AI stocks")) {
  throw new Error("entry must name both sides of the call");
}

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, call, "utf8");
console.log(`${call.length} characters written to ${destination}`);
