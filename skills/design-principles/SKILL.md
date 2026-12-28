---
name: design-principles
description: Write and maintain docs/design/principles.md, the short list of a product's UI rules, reference screens and rejected ideas that is read before any UI work. Four modes - collect the rules from existing screens and decisions, start from zero on a new product, add one rule after a decision, tidy the file up. Use when the designer asks for design principles, design rules, "собери принципы", "запиши правило", "какие у нас правила в дизайне", "наведи порядок в принципах", when they settle or reject something in a review that will matter again, and before the first UI work on a project that has no principles file, even if they don't say "skill".
---

# Design principles

One short file with the rules this product's screens follow. It exists so that the next screen starts
from what was already decided, and the designer doesn't have to reject the same thing twice.

**First:** read `docs/design/project-setup.md`. This skill needs only a few of its rows: where decisions
live, who accepts, the languages, the design and library files. If the file is missing, find or ask just
those; the full setup (`../../references/project-setup.md`) can wait until there is a flow to build.

## What a good rule looks like

- **It decides something.** "Clean and simple" decides nothing. "One main button per screen" does.
- **It can be checked** without asking its author: on a picture of a screen or by clicking through it.
- **It has an example or a source:** a reference frame, a decision, the client's words. Without one it's an opinion.
- **It will be needed again**, on another flow.

Not in the file: colour codes and full token tables (they live in the library), one flow's requirements,
process steps that `figma-flow-design` already has, generic advice that is true for every product, and
rules carried over from another project. A rule from elsewhere is a
suggestion for the designer, never a default: otherwise all products end up looking the same. A size
belongs here only when someone drawing a screen would otherwise pick a different one (page padding, window
width).

**Length: 40 rules at most, one line each**, plus reference screens and up to ten rejected ideas. A file
nobody reads to the end doesn't work. Over the limit, cut in this order: rules needed on one page type
only, rules a library component already enforces by itself, rules nobody has ever broken.

## Which mode

| Situation | Mode |
|---|---|
| No file yet, but there are finished screens | 1. Collect |
| No file and no screens (written decisions, if any, are a source) | 2. From zero |
| The designer decided or rejected something | 3. Add a rule |
| They ask, or the file is over the limit or contradicts itself | 4. Tidy up |

## 1. Collect

1. **Read the sources, newest first.** On a big project don't read everything: start from the index of
   decisions, open those about how things look, read or behave, and check each one's status and later
   additions. Then client feedback. Search the briefs for the designer's corrections ("no", "not like
   this", "redo", "rejected"). Note every candidate with its source.
2. **Rejected ideas** are worth more than what was accepted silently. Keep those someone could suggest
   again, with the reason. Skip unpicked variants with no reason, and things that were simply replaced later.
3. **Look at 5–8 finished screens** of different types (a page, a form, a window, a list, an empty state,
   an error), found through the Figma map in the setup. Look at pictures, then measure what repeats.
   If Figma isn't available, say so at the top of the file: *not checked on screens*.
4. **Select.** A value on one screen is a fact about that screen. Seen on three screens or written in a
   decision, it's only a candidate, and must still pass the four tests above. Most decisions are about one
   flow and don't pass. Then go through `references/topics.md`: is a topic these screens meet missing?
5. **Find the contradictions:** decision against decision, decision against screens, screens against each
   other. A newer decision replaces an older one: that's settled, don't ask. What is left goes into one
   message: what differs, where, which one you'd keep and why. Ask in the same message which screens the
   designer considers good, if it isn't obvious.
6. **Write the file** from `references/principles-template.md`, with one reference screen per page type.
   Don't wait for the answers: write the version you recommend and mark the line *open*.
7. **Finish.** Show the file with the questions, put the answers in and remove the marks. Then make sure
   it gets read: a line in the project's `CLAUDE.md`, "before any UI work read `docs/design/principles.md`".
   Ask before adding it.

If a file already exists, don't collect again from scratch: use mode 4 and compare it with newer decisions.

## 2. From zero

1. Take what exists: the brief, what the client said and showed, a positioning document (a *design POV*,
   if someone wrote one), brand materials, competitors.
2. Go through `references/topics.md` and pick the topics this product will meet in its first flows.
3. Suggest **10–15 rules**, each with its reason. Mark those that are guesses: *check on the first screen*.
4. For choices of taste show the options side by side with references, and recommend one. Ask about at
   most four such choices; for the rest suggest and let the designer correct.
5. After the first accepted flow come back: replace the examples with real frames, drop the marks that
   held, change the rules that didn't.

Show the result and finish as in mode 1, step 7.

## 3. Add a rule

When the designer decides or rejects something, ask yourself: **will this be needed on the next flow?**

- **No** → it stays in this flow's brief or progress file.
- **Yes** → offer it as a ready line. After the designer's yes, record the decision where the project keeps
  decisions (what, why, what it replaces), then add **one line** here with a link to it. Say in one sentence
  what you wrote. When they asked for the rule themselves, that is the yes. Write what was agreed and nothing
  more: an exception or a detail the designer didn't mention is a question, not a part of the rule.
- **Not sure** → ask: "Is this for this screen only, or a rule from now on?"

The designer won't always say "record this": a hook of this set reminds you to notice it. Do what was asked
first, the offer goes at the end of the reply. One offer per rule: a "no" is final unless the designer brings
it up again. Note the no in the brief or progress file, so a later session doesn't ask again.

**Several at once** (after a flow is accepted): collect the designer's corrections from the conversation and
from the flow's brief or progress file, drop those already in the file or declined, and show the rest as one
numbered list, each with where it came from. Record the ones they pick. Nothing left → say nothing.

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
