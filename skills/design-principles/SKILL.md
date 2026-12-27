---
name: design-principles
description: Write and maintain docs/design/principles.md, the short list of a product's UI rules, reference screens and rejected ideas that is read before any UI work. Four modes - collect the rules from existing screens and decisions, start from zero on a new product, add one rule after a decision, tidy the file up. Use when the designer asks for design principles, design rules, "собери принципы", "запиши правило", "какие у нас правила в дизайне", "наведи порядок в принципах", when they settle or reject something in a review that will matter again, and before the first UI work on a project that has no principles file, even if they don't say "skill".
---

# Design principles

One short file with the rules this product's screens follow. It exists so that the next screen starts
from what was already decided, and the designer doesn't have to reject the same thing twice.

**First:** read `docs/design/project-setup.md`. If it's missing, follow `../../references/project-setup.md`.
It says where decisions live, who accepts and which language to write in.

## What a good rule looks like

- **It decides something.** "Clean and simple" decides nothing. "One main button per screen" does.
- **It can be checked** on a picture of a screen, without asking its author.
- **It has an example or a source:** a reference frame, a decision, the client's words. Without one it's an opinion.
- **It will be needed again**, on another flow.

Not in the file: token values (they live in the library), one flow's requirements, generic advice that
is true for every product, and rules carried over from another project. A rule from elsewhere is a
suggestion for the designer, never a default: otherwise all products end up looking the same.

**Length: two pages at most.** A file nobody reads to the end doesn't work. Over the limit, tidy up.

## Which mode

| Situation | Mode |
|---|---|
| No file, screens or decisions exist | 1. Collect |
| No file, no screens | 2. From zero |
| The designer decided or rejected something | 3. Add a rule |
| They ask, or the file is over two pages or contradicts itself | 4. Tidy up |

## 1. Collect

1. Read the decisions, client feedback and earlier briefs. Note every rule with its source, and everything
   the designer **rejected**: that is worth more than what was accepted silently.
2. Look at 5–8 finished screens of different types (a page, a form, a window, a list, an empty state, an
   error). Look at pictures, then measure: page padding, heading sizes, button place and size, window
   width, spacing. Ask the designer which screens they consider good if it isn't obvious.
3. A value seen once is a fact about one screen. Seen on three screens or written in a decision, it's a rule.
4. List the contradictions: screens that differ from each other or from a decision. **Ask only about
   these**, in one message: what differs, where, which one you'd keep and why.
5. Write the file from `references/principles-template.md`. Pick one reference screen per page type.

## 2. From zero

1. Take what exists: the brief, what the client said and showed, a positioning document (a *design POV*,
   if someone wrote one), brand materials, competitors.
2. Go through `references/topics.md` and pick the topics this product will meet in its first flows.
3. Suggest **10–15 rules**, each with its reason. Mark those that are guesses: *check on the first screen*.
4. For choices of taste show the options side by side with references, and recommend one. Ask about at
   most four such choices; for the rest suggest and let the designer correct.
5. After the first accepted flow come back: replace the examples with real frames, drop the marks that
   held, change the rules that didn't.

## 3. Add a rule

When the designer decides or rejects something, ask yourself: **will this be needed on the next flow?**

- **No** → it stays in this flow's brief or progress file.
- **Yes** → record the decision where the project keeps decisions (what, why, what it replaces), then add
  **one line** here with a link to it. Tell the designer in one sentence what you wrote.
- **Not sure** → ask: "Is this for this screen only, or a rule from now on?"

Check first whether a rule on the subject exists. Change it rather than adding a second one. If the new
rule makes finished screens wrong, say which, and ask whether to fix them or keep the rule for new
screens only. Don't fix them silently.

## 4. Tidy up

Read only, until the designer says yes. Look for:

- repeats, and rules that say the same thing in different words
- contradictions between rules, or between a rule and a newer decision
- rules that finished screens don't follow
- reference frames that no longer exist or have changed (`getNodeByIdAsync`, then a screenshot)
- marks *check on the first screen* that were settled long ago
- things that don't belong: token values, one flow's details

Report as a short table: *what is there → what I suggest → why*. Change only what was approved. A removed
rule keeps its decision record, so the history isn't lost.

## Related skills, not repeated here

A *design POV* skill writes the position before design and can feed mode 2. *DESIGN.md* generators describe
a finished system for developers or the client. *Foundations* pages document tokens inside Figma. This file
is for whoever draws the next screen.
