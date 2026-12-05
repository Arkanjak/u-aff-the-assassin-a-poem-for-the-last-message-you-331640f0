import { mkdirSync, writeFileSync } from "node:fs";

const poem = `Drafts

I wrote it at 2 a.m., when honesty comes too easily,
when the kitchen light makes every shadow confess.
I typed your name, then deleted it,
typed it again, like knocking twice on a locked door.

I said the small things first, to be brave by inches:
the train was late, the rain found my collar,
I kept the ticket stub from the afternoon we laughed
until the waiter pretended not to hear us.

Then the sentence I had carried for months
sat up in my chest and asked to be let out.
It was not cruel. It was not even clever.
It only said: I miss the version of us
that never needed an excuse to stay.

My thumb hovered over Send
the way a hand hovers over a stove
it has already touched once.
I read the words until they lost their shine,
until they looked like something a stranger
might say to be forgiven too easily.

So I saved it where unsent things live,
between a grocery list and a half-finished apology,
and I made tea instead, and watched the steam
spell nothing at all against the window.

Some messages are not meant to arrive.
Some are only meant to prove
that we almost told the truth,
and that almost, some nights,
is the most honest thing we own.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem, "utf8");
