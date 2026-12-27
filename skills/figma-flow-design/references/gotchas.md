# Figma gotchas

True for any file. What is special about one library (its slots, properties, fonts) belongs in the project
gotchas file named in the setup.

## The bridge

- **A timed-out script keeps running** in Figma. Wait and read the state before running it again, or you get everything twice. Write scripts so a second run is harmless.
- **A failed script keeps what it did before the error.** Look for strays, also on the page the designer has open. The error may come from the last line only: returning `figma.mixed` (a mixed font, for example) fails with *Cannot unwrap symbol* after all the work is done.
- Split long work into calls of under a minute. Building or changing component sets may need `timeout: 120000` or more.
- **Never** `loadAllPagesAsync()` or a `findAll` over a whole big file: it hangs the bridge. Use known ids, `page.loadAsync()`, one section at a time.
- `getNodeByIdAsync` on an instance sublayer (`I…;…`) can hang. Reach it from the parent frame.
- `import…ByKeyAsync` can hang when the library link is down. Then take the main component from an instance already in the file, and variables through `getVariableCollectionByIdAsync(...)`.
- `figma_capture_screenshot` sees only the active file: `figma_navigate` first. For part of a big section, capture a temporary slice and delete it.
- The plugin may only reach `localhost` ports 9223–9232 (write `localhost`, not 127.0.0.1), and every open Claude session takes one. `scripts/serve.py` of this set finds a free one.
- `globalThis` survives between calls, so helpers can be installed once. There is no `Intl`: format thousands by hand.

## New nodes

- `createFrame`, `createComponent`, `createInstance`, `clone` land on **the page the designer has open**. Append them to your own section in the same line. Never switch their page.
- After `resize()` an auto-layout frame becomes FIXED: set the sizing mode again. An empty auto-layout frame stays 100 px wide.
- A clone may arrive with vertical FILL and collapse: set `layoutSizingVertical = 'HUG'`. Clones from other screens may be absolutely positioned: set `layoutPositioning = 'AUTO'`.
- A clone of a node that sits in another frame's slot lands in that slot. Move it at once.

## Slots and instances

- **Clone into a slot, never move** an original sublayer inside it: moved layers become ghosts that crash later scans.
- `setProperties` replaces sublayers. Find them again after every change.
- `resetOverrides()` on a nested instance also drops its size, modes and swap binding. Record and restore them.
- Switching a variant may reset text overrides, or keep texts that belonged to the old variant. Check the texts after every switch.
- Size and position of a layer inside an instance can't be changed, and `resize` fails silently. Use HUG, padding or a property.
- After a library update, nested instances may lose their layer name and size override. Check both.

## Component sets

- A cloned variant loses its text bindings: set `componentPropertyReferences` again and test one instance.
- Reparenting a nested instance resets `isExposedInstance`.
- `componentPropertyDefinitions` throws while variant names mix schemes. Rename all variants first.
- Cloning a whole documentation frame gives a new set with every binding kept. This is the best start for a similar set.
- `combineAsVariants` fails when parts are on another page.
- Icons: give the vector layer the same name in every icon, so a swap keeps the colour.
- Text style ids end with a comma. Without it nothing happens and no error appears.
- With dynamic page loading, style ids can't be assigned: use `setTextStyleIdAsync`, `setEffectStyleIdAsync` and so on.
- A paint bound to a variable may look black until you copy the fill from a resolved layer.
- An inside stroke on a FILL child widens it. Boolean operations have no `constraints`: wrap them in a frame.

## Flow shapes and arrows

- Shapes and arrows can't be created or cloned one by one. Clone the Flow kit section, take what you need, delete the clone in the same script.
- Take **both** shapes and arrows out before removing the clone, and re-point arrows first: an arrow dies with its end.
- Borrowed shapes bring their old arrows along. List the arrows on the new shapes and delete strays. A box far wider than its two ends means a stored bad route: use another arrow.
- A cloned *Go to* card keeps the old link. Always set the hyperlink.
- Load the label's font before changing text. An empty label writes in Figma's default connector font, so take an arrow that already has a label.
- Keep the placeholder frame when drawing a screen: arrows are attached to the frame itself.
