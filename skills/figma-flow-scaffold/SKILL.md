---
name: figma-flow-scaffold
description: Lay out a user flow in a Figma Design file as a section of empty placeholder screens, each with a checklist of what it must show, connected by flow boxes, decisions and arrows. Built from the project's requirements (an epic, a brief, a document or the designer's answers). Use whenever the designer asks to structure, scaffold, map out or "create the file structure" for a flow or epic in Figma, asks for a wireframe or wireflow of a flow, "сделай wireframe", "собери вайрфрейм", "сделай каркас", "разложи флоу", shares requirements plus a Figma page and wants empty frames to design into later, or asks to update an existing flow section (add a branch, move items, rename boxes), even if they don't say "skill" or "scaffold".
---

# Figma flow scaffold

The designer plans a flow before designing it and wants the whole picture on one Figma page: which
screens exist, which states, where each action leads. Each screen is an empty, correctly named frame to
design into later. Designers call the result a wireframe: use that word with them, not a translation. This
skill turns requirements into that layout, always in the same visual language, so
every flow in the file reads the same.

`references/example-spec.js` holds a full spec of an invented flow: layout, naming, wording and how much
goes on a screen. Skim it before planning. It's the best answer to "how should this look?".

**First:** read `docs/design/project-setup.md`. If it's missing, follow `../../references/project-setup.md`.
Below, *setup* means that file. Read `docs/design/principles.md` too if it exists: it may have rules about
flows, sizes and names, and they win over the defaults here.

## What you need

1. **The requirements** for the flow, from the place named in the setup.
2. **The target page** in the design file. If it doesn't exist, ask before creating it, and follow the
   page naming from the setup.
3. **The Flow kit** section in that file. If it isn't there, ask the designer to paste it (README of the
   set) before planning anything else: without it nothing can be built.

## Workflow

### 1. Read the requirements

- Read the source from the setup, as fresh as the setup asks. Never edit it.
- Read the decisions and the Figma map where they touch this flow. Where they disagree with the
  requirements or with finished screens, list the differences for the designer and offer to log them.
  Don't resolve them silently.
- Read neighbouring flows only as deep as needed to label the ends ("Payment flow · pay by card").
- No written requirements? Ask for the goal, the start, the end, what can go wrong and who may do it.
  Write the answers down as the setup says, and have them confirmed.

### 2. Ask before building

Use `AskUserQuestion` with a recommended default for each. If the setup, the principles or an earlier flow
already answer it, skip the question and say what you assumed.

| Question | Default |
|---|---|
| Scope | This flow plus the windows that open straight from it. Neighbouring flows become *Go to* cards. Navigation that every page shares gets its own flow. |
| Sizes | The first size from the setup. The other one later. |
| Account states, roles, plans | The main flow for the usual user, plus branch rows for the others. A separate screen only where the flow differs a lot; a different banner or menu item is a checklist line. |

### 3. Track it

Create and move the task as the setup says. If the project tracks nothing, start
`docs/design/<flow>-progress.md`: section id, what was assumed, open questions, what's next.
Don't paste internal requirements into a tracker outside the project.

### 4. Plan the layout as a SPEC

Write the flow as data first, in the format at the top of `scripts/build-flow.js`. Thinking in rows and
columns now prevents overlapping boxes and arrows that cross later.

**Vocabulary:**

| Element | Means | In SPEC | Size |
|---|---|---|---|
| Entry point (green pill) | where the user comes from | `entries` | 250 × 76 |
| Grey placeholder frame | a screen or state to design | `screens` | from the setup |
| White box | a part of the screen (Header, Form, Menu) | `white` | 200 × 64 |
| Dark box | what the user does (click, type) | `dark` | 200 × 64 (88–130 tall for long text) |
| Orange diamond | a decision (yes/no question) | `diamond` | 184 × 190 |
| Pink cylinder | what the system does, **only when nothing on screen changes** | `pink` | 196 × 144 (240–280 wide for long text) |
| Window card | leads to another flow, or to a screen elsewhere in this one; its text links there | `cards` | 200 × 200 |
| Blue note | a rule that can't be seen, a proposal, an open question | `notes` | 763 wide |

**Chain pattern:** screen → white (part of the screen) → dark (action) → next screen, diamond, pink or
card. Arrows go RIGHT → LEFT. A diamond's ✅ Yes goes right, its ❌ No goes from the BOTTOM to the LEFT of
the target below. Two actions from one screen: each gets its own white box in the same column. An arrow
bends halfway between its ends, so a skipped white box makes it bend along the edge of a neighbour.

**Grid** (section coordinates, W × H is the screen size):
- Title bar at (300, 300). Entry at (300, 760). Starting decisions in a row at y 1096, 400 apart
  (x 333, 733, 1133), so the centre line is y 1191.
- Main screen at x 1600 (further right after three decisions), y = 1191 − H/2.
- After a screen: white label 400 to the right, action +400, the next screen or decision +500.
- Stack branches downward in bands. A band with a screen is H + about 220 tall, a row of small boxes 300.
  Everything in a row shares one centre line: a card's y is 68 above a 64-tall box, a cylinder's 40 above.
- Branches of the starting decisions go to the **bottom**, and in every group the nearest decision's
  branch goes lowest, so long arrows don't cross.
- Section size: about 600 past the furthest box.
- **Frame height:** a default state, or a state that changes several blocks, is as tall as the page. A
  window, a message or a one-block change is one screenful. No "scrolled down" screens.

**Naming:**
- Screens: `<Area> / <Screen> - <State> - Desktop`.
- Boxes are named after their text. Cards: `Go to / <Flow>`. Card text: `<Flow> flow\n<what for>`, or
  `<Screen>\n(above)`.

**Checklist content.** It's what gets designed, so it has to be right:
- Take every item from the acceptance criteria. Quote UI copy exactly, in single quotes.
- One fact per bullet, plain language, roughly 2–9 bullets. Name the buttons: `Buttons: Save · Cancel`.
- Put open questions on the screen they affect: `Open question (client): …`.
- Name the source, so it can be checked later.
- **A visible result is a screen, not a pink box.** A field highlighted, a tab opened, a message, a button
  loading: developers build from the screens, so a sentence in a cylinder isn't enough.
- **A reference is a linked card, never "as above".** Back where the user came from is a card too.
- **No dead ends.** Every screen has a way out, and every button and close icon on it has an arrow.
- Don't invent features. If you add a path the requirements don't spell out (Cancel, an error state),
  mark its source as a proposal and mention it in the summary, so it can be dropped.

### 5. Build

1. `figma_list_open_files`. Pass `fileKey` on every `figma_execute` instead of switching the active file:
   the designer may be working in another one.
2. Look at the target page: is there a section with the same name, and where is free space? Set `SPEC.at`
   clear of the neighbours.
3. Write `FILE` and `SPEC` to a file of their own, like the example, and run the builder twice, `STEP` 1
   then 2 (`references/helpers.md` → *Run a script*), with `timeout: 300000`. The builder checks the plan
   first: overlaps, unknown keys, boxes outside the section, cards without a target.
4. After a timeout, wait and look at the page: the script keeps running in Figma. If step 1 fails, it
   removes what it made; fix the SPEC and run it again. If step 2 fails or returns `missing`, run it again.

Don't fall back to drawing lookalike frames and vector arrows: such arrows don't follow when boxes move.

### 6. Check it visually

Look at the whole section and at a zoomed slice of the busiest area (`references/helpers.md`):
- arrows don't cross screens or each other without need
- text fits in the boxes
- every screen has its checklist
- the Flow kit has as many children as before
- nothing is left on the page the designer has open

Then run `../figma-flow-design/scripts/check-flow.js` on the section. At this stage *placeholder: not
designed yet*, *dashed stroke* and *value without a token* are expected. Loose arrows, dead ends, overlaps
and cards without a link are not. Fix by moving nodes, not by rebuilding.

### 7. Report

Short and plain, in the reply language from the setup: the link to the section, what's where, how many
screens, what you added beyond the requirements, the differences you found, open questions.

After the scaffold is accepted, the next step is `figma-flow-design`.

## Updating an existing flow

Edit in place, don't rebuild: the designer may have edited texts by hand, and a rebuild would wipe that.
**Ask by name before removing a drawn screen or branch.** `references/helpers.md` → *Edit an existing flow*
covers finding nodes, borrowing shapes and arrows, making room and removing boxes. Look at the result after
each change and note it where the project tracks tasks.

## Files

- `scripts/build-flow.js`: the builder.
- `references/example-spec.js`: a complete spec to copy from.
- `references/helpers.md`: running scripts, exporting pictures, editing a flow.
- `../figma-flow-design/references/gotchas.md`: what breaks in the Figma plugin API. Shared by both skills.
