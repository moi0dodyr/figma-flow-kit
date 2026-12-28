---
name: figma-flow-design
description: Design the real UI of a flow in Figma once its scaffold (grey placeholder screens) exists. Works in stages with the designer's approval - study references and principles, pick a layout, update the component library, draw key screens, draw all states, check the flow. Use whenever the designer asks to design, draw or start the UI of a flow or epic, replace placeholders with real screens, "начать дизайн", "нарисовать экраны", "сделать UI" for a scaffolded flow, continue the next stage of such a task, or check a finished flow for tokens, arrows and dead ends, even if they don't say "skill". For the scaffold itself use figma-flow-scaffold.
---

# Figma flow design

`figma-flow-scaffold` leaves a section of grey placeholders, each with a *Must show* checklist. This skill
turns them into finished screens built from the component library.

The order matters. When the layout is first seen after the library is done and it's wrong, both the
components and the screens are redone. So **the designer picks the layout before any library work**.

| Stage | Result | Stop |
|---|---|---|
| 1. Research | References, checklists, what the library has | — |
| 2. Layout | Draft of the main screen plus the component list | **The designer picks** |
| 3. Library | New and extended components, documented | **The designer publishes and accepts** |
| 4. Key screens | 1–3 main screens in place of placeholders | **The designer accepts** |
| 5. All states | Every remaining placeholder | — |
| 6. QA and docs | Clean check, documents updated | **The designer accepts** |

Use these stage names with the designer in any language, don't translate them.

Only these four stops. Between them keep going: extra reviews cost the designer time and find little.

## Before you start

- **Setup:** read `docs/design/project-setup.md` (*setup* below). If it's missing, follow
  `../../references/project-setup.md`.
- **Principles:** read `docs/design/principles.md`, always. If it's missing, run `design-principles` first:
  without rules every screen is a guess.
- **Gotchas:** read `references/gotchas.md` and the project gotchas from the setup before the first script
  that changes Figma.
- **Connection:** the figma-console Desktop Bridge, not the official Figma connector. Run `figma_list_open_files`. If a file is missing, ask
  the designer to run the plugin in it, and meanwhile do what doesn't need Figma. Pass `fileKey` on every
  `figma_execute`.
- **Memory between sessions:** the brief or the progress file from the setup holds node ids, answers and
  what's next. Add the designer's corrections and rejections as they come, in their own words: the rules are
  collected from them at the end. When continuing, read it and do only the next stage.
- **No scaffold yet?** Offer `figma-flow-scaffold` first. Its checklists are the requirements here.

## 1. Research

Read only. Gather, and write short results into the progress file:

1. **Requirements:** the checklists of all placeholders and their source. Log the differences as the setup says.
2. **Our own references:** pick the closest pages from *Reference screens* in the principles and look at
   pictures of them, not only at layer names. Note what repeats: header row, block titles, where the action
   sits, spacing. On a new product with no screens, skip this.
3. **Outside references:** 3–5 real products for this page type, through a reference library if one is
   connected (Mobbin, for example) or the web. The products named in the setup come first. Write what to
   take from each, with links.
4. **Library:** what exists for each need. Look at the closest flow's components and the base ones.

## 2. Layout — the designer picks

Draw the main screen before touching the library.

- **How many:** a similar page already exists → one layout that follows it. A new kind of page → 2–3 that
  differ in structure, not in colour or spacing.
- **Where:** the design file, on the flow's page, right of its section, in a section named
  `Drafts / <Flow>`. Frames: `Draft / <Screen> - A`, `- B`. The scaffold stays untouched.
- **From what:** instances of existing components. Draw a missing part as a plain frame with the library's
  variables, and name it `New / <Part>`. No library at all yet → plain frames, and say so.
- **Real content:** realistic texts and values, the same sample account as in neighbouring flows, including
  one long value.

Look at a screenshot and ask yourself:
- Does every block have a title, and an explanation where the meaning isn't obvious?
- Is it clear in two seconds what the page is for and what the main action is?
- Do values look like values (a box, a label), not loose text?
- Next to a sibling page, does it look like the same product?
- Does it break a rule from the principles, or repeat something under *Rejected*?

Fix what fails before showing it.

**Show** in one message: links to the drafts, one line per option on how it differs, your pick and why, and
the component list:

| Need | Decision | Component |
|---|---|---|
| Page header | As is | … |
| Key block | Extend | new state in … |
| Value with *Copy* | New | why nothing existing fits |

Also ask here, once, everything else that needs the designer: states the requirements don't describe, texts
that differ from them, choices the principles don't cover.

Each question must stand alone: what is asked, how it is now, the options, what each one changes, your
recommendation. Nobody can decode bare node or task ids.

After the pick, record it. If it sets a rule, use `design-principles` → *Add a rule*. Delete the other
drafts only when the designer says so.

## 3. Library — the designer publishes

Only what the chosen layout needs.

- Extend an existing set (a variant, a nested component) before making a new one. No wrapper sets around
  finished components.
- Put a part used by one flow where the library keeps such parts, next to the previous flow's.
- Bind every colour, spacing, radius and text style. Include the states the screens will need, *Loading*
  too, with the same height as *Default*.
- Expose nested buttons and fields so states can be set on the instance.
- Document it the way its neighbours are documented; cloning a neighbour's page is quickest.
- Check that old instances didn't change where a shared set was edited.

Then stop. List what changed and ask for what the setup says: publishing and accepting the update in the
design file, or, when components live in the same file, just a look at them. Before stage 4 confirm that a
published update has really arrived: import a new set by key, or look for the new property.

If a missing component turns up in stages 4–5, come back here instead of drawing a lookalike.

## 4. Key screens — the designer accepts

Draw the 1–3 screens the others will be copied from (usually *Default*, the empty state, the main window).

- Keep the placeholder frame: its name, position and arrows stay. Remove the *Placeholder* child, the grey
  fill and the **dashed stroke**.
- Start from a copy of a sibling page's frame parts (navigation, main area) where there is one.
- Height follows the principles. When a frame grows, move what is below it down and enlarge the section.
- Match the draft that was picked. If something had to change, say so.

## 5. All states

- Copy a key screen and change only what differs. States are properties of nested instances, not redrawn
  layers.
- Tick off the checklist of every placeholder. An item that can't be seen in a picture (a time limit, a
  background rule) becomes a note.
- Every visible result is a screen, messages included.
- Notes under frames are blue and say the rule and its source: `Proposal: …`, `Waiting for an answer: …`,
  or a link to the decision.
- Finish the whole stage before reporting. Stop earlier only for a question that blocks the rest.

## 6. QA and docs — the designer accepts

1. Run `scripts/check-flow.js` on the section with `CONFIG` filled from the setup. It is read only. If it
   returns `next`, run it again with `from: next`.
2. Fix the findings, or explain the ones that are intended.
3. Look at every screen, plus the whole section. The script can't see bad hierarchy, clipped text or a
   wrong value.
4. Put long values into copies outside the section (long name, long email, big number), then delete the copies.
5. Compare the result with the checklists and with the principles.
6. Update the Figma map, the open questions and the progress file. A new page type gets a line in *Reference
   screens*. Something new about how Figma behaves goes into the project gotchas.

**Report:** the link to the section, how many screens, what goes beyond the requirements, what's open.
Short and plain.

**After the designer accepts the flow,** collect the rules nobody recorded: `design-principles` → *Add a
rule* → *Several at once*. This is what the next flow learns from this one.

## Files

- `references/gotchas.md`: what breaks in the Figma plugin API and what works instead.
- `scripts/check-flow.js`: read-only check of a flow section. How to run it:
  `../figma-flow-scaffold/references/helpers.md` → *Run a script*.
