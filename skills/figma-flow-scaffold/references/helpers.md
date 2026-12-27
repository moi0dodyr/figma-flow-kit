# Helper snippets

Paths are relative to the root of this skill set. `<scratch>` is any temporary folder.

## Run a script

Don't paste long scripts into the reply: serve them locally and let the plugin fetch them.

```bash
python3 scripts/serve.py skills/figma-flow-scaffold/scripts skills/figma-flow-design/scripts <scratch>
```

Run it in the background; it prints its address. Then, with the project's `FILE` and `SPEC` saved as
`<scratch>/spec.js`, call `figma_execute` (with `fileKey`, `timeout: 300000`) once per step:

```js
const base = 'http://localhost:<port>/', STEP = 1;            // then 2
const get = async f => { const r = await fetch(base + f); if (!r.ok) throw new Error('not served: ' + f); return r.text(); };
const spec = await get('spec.js'), src = await get('build-flow.js');
const Run = Object.getPrototypeOf(async function () {}).constructor;
return await new Run('figma', 'const STEP = ' + STEP + ';\n' + spec + src.slice(src.indexOf('// -----')))(figma);
```

The builder takes everything after its first dashed line, so the sample `FILE` and `SPEC` above it are not
used. `check-flow.js` works the same way with its `CONFIG`. Stop the server when the work is done.

## See the result

`figma_capture_screenshot` sees only the active file: `figma_navigate` to it first, with `lock: true` if
the designer is working in another one. For a zoomed part of a big section, capture a temporary slice:

```js
const sec = await figma.getNodeByIdAsync('<section id>');
const s = figma.createSlice(); sec.appendChild(s); s.name = 'tmp-slice';
s.x = 3400; s.y = 700; s.resize(3000, 1400); return s.id;      // capture this id, then remove the slice
```

## Edit an existing flow

- Find nodes by name: shapes are named after their text, screens `<Prefix> / …`, cards `Go to / …`.
- **Add shapes or arrows:** clone the Flow kit onto the page, move the shapes and arrows you need into the
  flow (`sec.appendChild(node)`), re-point the arrows, then delete the clone. Single shapes and arrows
  can't be cloned.
- Take shapes and arrows out **before** deleting anything they're attached to: an arrow dies with its end.
- **Make room:** move every non-CONNECTOR child below a y line, then `sec.resizeWithoutConstraints(w, h + dy)`.
  Arrows follow their ends.
- **Remove a box:** `node.remove()` also deletes the arrows attached to it.
- Load a text's own fonts before setting `characters` (see `setText` in the builder).
  `getRangeAllFontNames` returns a frozen list, copy it before changing.
- For an arrow with a label take one that already has a label. Writing into an empty label uses Figma's
  default connector font, whatever `fontName` says.
