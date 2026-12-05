import { mkdirSync, writeFileSync } from "node:fs";

const poem = `It still lives in my drafts,
between the grocery list and the unsent photo,
six words I polished like a stone in my pocket:

"I'm sorry. I should have stayed."

I typed it at 2 a.m. while the kettle ticked cold,
read it back until it sounded like someone braver,
then watched the cursor blink its small heartbeat
until the screen gave up and went dark.

You will never know how close it came —
one thumb's width from your name.
Some nights I open it just to feel the weight,
the way you press a bruise to check it still hurts.

It does. It does.
And still I let the draft keep what my mouth could not:
the apology, folded small,
waiting for a courage that keeps not arriving.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem + "\n", "utf8");
