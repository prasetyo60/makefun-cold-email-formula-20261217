// Cold Email Formula Any Sales Team Can Send
// Deterministic, no network: writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `COLD EMAIL FORMULA - fill the blanks, send

SUBJECT (pick one):
1. {{firstName}}, quick idea for {{company}}
2. {{result}} without {{pain}}?
3. Saw {{trigger}} - worth a look?
4. {{company}} + {{yourProduct}} in 15 min?

EMAIL:
Hi {{firstName}},

Saw {{trigger: hired 3 reps / launched X}} at {{company}} - congrats. Most {{role}}s then hit {{pain: pipeline stalls / reporting eats Fridays}}.

{{yourProduct}} helps {{peerType: 40-person teams}} get {{result: 2x qualified meetings}} by {{mechanism: auto-enriching CRM leads}} - live in a day.

Open to 15 min Thursday? I will show how it fits {{company}}; if not, I will say so.

- {{yourName}}, {{yourTitle}}
P.S. Not relevant? Reply "no" and I will close the loop.

FOLLOW-UP (3 days later, same thread):
{{firstName}} - floating this up. Want the 2-min teardown of how {{peerCompany}} fixed {{pain}}? A yes/no works.

SWAPS: trigger = proof you looked; pain = their words, not features; result = number + timeframe; one ask only.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
