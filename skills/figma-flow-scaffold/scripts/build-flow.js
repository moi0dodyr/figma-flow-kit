// Builds a user-flow section of empty placeholder screens in a Figma Design file.
// Run through figma-console `figma_execute` with the fileKey of the target file and timeout 300000.
// Set FILE from docs/design/project-setup.md, replace SPEC, then run the whole file twice:
//   STEP = 1  boxes, cards, notes and screens
//   STEP = 2  arrows, then the spare shapes are removed
// After a timeout the script keeps running in Figma: wait, look at the page, and only then decide
// whether to run it again.
//
// Flow shapes (SHAPE_WITH_TEXT) and arrows (CONNECTOR) can't be created or cloned one by one in a
// Design file. Cloning a whole section works, so the script clones the "Flow kit" section as many
// times as it needs, takes the shapes and arrows out and throws the rest away. The kit is not changed.

const STEP = 1;
const FILE = {
  kit: '0:0',                 // id of the "Flow kit" section in THIS file
  screen: [1440, 900],        // default screen size of the project
  font: 'Inter',              // font of the placeholder texts
};
const SPEC = {
  pageId: '0:0',              // target page
  sectionName: 'Booking flow',
  heading: 'Booking flow',    // text in the title bar
  prefix: 'Booking / ',       // screen name prefix
  size: [13000, 6000],        // section width, height
  at: [0, 0],                 // section position on the page; leave ~600 to a neighbour section
  // One or more: { key, x, y, title, subtitle }
  entries: [],
  // [key, x, y, 'Screen - State - Desktop', ['must show', ...], 'where the requirement comes from', w?, h?]
  screens: [],
  // [kind, key, x, y, text, w?, h?]   kind: 'white' (part of the screen), 'dark' (user action),
  //                                         'diamond' (decision), 'pink' (background step)
  shapes: [],
  // [key, x, y, 'Short text\nsecond line', target]   window card = goes to a frame elsewhere.
  // target: a node id, a screen of this flow by its key ('@S3') or a URL. Always give one.
  cards: [],
  // [key, x, y, 'Name', 'Text', w?]   blue note
  notes: [],
  // [fromKey, toKey, label?, fromMagnet?, toMagnet?]   label '✅ Yes' / '❌ No' after diamonds
  edges: [],
};

// ---------------------------------------------------------------------------
const IDS = 'flow-ids';       // step 1 leaves key → node id here for step 2
const SIZE = { dark: [200, 64], white: [200, 64], diamond: [184, 190], pink: [196, 144] };
const spec = { entries: [], screens: [], shapes: [], cards: [], notes: [], edges: [], ...SPEC };

// Mistakes in the plan are cheaper to find before anything is drawn.
const plan = [];
for (const e of spec.entries) plan.push([e.key, e.x, e.y, 250, 76]);
for (const [k, x, y, , , , w, h] of spec.screens) plan.push([k, x, y, w || FILE.screen[0], h || FILE.screen[1]]);
for (const [kind, k, x, y, , w, h] of spec.shapes) {
  if (!SIZE[kind]) throw new Error('unknown kind of shape: ' + kind + ' (' + k + ')');
  plan.push([k, x, y, w || SIZE[kind][0], h || SIZE[kind][1]]);
}
for (const [k, x, y] of spec.cards) plan.push([k, x, y, 200, 200]);
for (const [k, x, y, , , w] of spec.notes) plan.push([k, x, y, w || 763, 40]);
const wrong = [], keys = new Set();
for (const [k, x, y, w, h] of plan) {
  if (keys.has(k)) wrong.push('key used twice: ' + k);
  keys.add(k);
  if (x < 0 || y < 0 || x + w > spec.size[0] || y + h > spec.size[1]) wrong.push('outside the section: ' + k);
}
for (let i = 0; i < plan.length; i++) for (let j = i + 1; j < plan.length; j++) {
  const [a, ax, ay, aw, ah] = plan[i], [b, bx, by, bw, bh] = plan[j];
  if (ax < bx + bw && bx < ax + aw && ay < by + bh && by < ay + ah) wrong.push('overlap: ' + a + ' and ' + b);
}
for (const [a, b] of spec.edges) for (const k of [a, b]) if (!keys.has(k)) wrong.push('arrow to an unknown key: ' + a + ' > ' + b);
const screenKeys = new Set(spec.screens.map(s => s[0]));
for (const [k, , , , target] of spec.cards) {
  if (!target) wrong.push('card without a target: ' + k);
  else if (target[0] === '@' && !screenKeys.has(target.slice(1))) wrong.push('card ' + k + ' points at an unknown screen ' + target);
}
if (wrong.length) throw new Error('fix the SPEC first:\n' + wrong.join('\n'));

const page = await figma.getNodeByIdAsync(spec.pageId);   // never loadAllPagesAsync: it hangs on big files
if (!page || page.type !== 'PAGE') throw new Error('target page not found: ' + spec.pageId);
await page.loadAsync();
const existing = page.children.find(n => n.name === spec.sectionName);
if (STEP === 1 && existing) return 'A section named "' + spec.sectionName + '" already exists on this page. Pick another name, or ask before deleting it.';
if (STEP === 2 && !(existing && existing.getPluginData(IDS))) return 'Step 2 needs the section from step 1, and it is either missing or already finished.';

const loaded = new Set();
async function load(font) {
  const key = JSON.stringify(font);
  if (!loaded.has(key)) { await figma.loadFontAsync(font); loaded.add(key); }
}
// Sets text after loading its fonts; names the node if Figma still refuses.
async function setText(t, chars, where) {
  try {
    if (t.characters.length) for (const f of [...t.getRangeAllFontNames(0, t.characters.length)]) await load(f);
    if (t.fontName !== figma.mixed) await load(t.fontName);
    t.characters = chars;
  } catch (e) { throw new Error(where + ' (' + t.id + '): ' + (e.message || e)); }
}
const kindOf = n => {
  if (n.type === 'CONNECTOR') return n.text.characters ? 'labelled' : 'plain';
  if (n.type !== 'SHAPE_WITH_TEXT') return null;
  if (n.shapeType === 'DIAMOND') return 'diamond';
  if (n.shapeType === 'ENG_DATABASE') return 'pink';
  if (n.shapeType !== 'SQUARE' || !n.fills[0] || !n.fills[0].color) return null;
  const { r, g, b } = n.fills[0].color;
  return (r + g + b) / 3 < 0.5 ? 'dark' : 'white';
};

if (STEP === 1) {
  const kit = await figma.getNodeByIdAsync(FILE.kit);
  if (!kit || kit.type !== 'SECTION') throw new Error('Flow kit section not found in this file: ' + FILE.kit);
  const part = (what, test) => { const n = kit.children.find(test); if (!n) throw new Error('the Flow kit has no ' + what); return n; };
  const bar = part('title bar', n => n.name === 'Flow indicator');
  const entryProto = spec.entries.length && part('entry point', n => /^Entry point/.test(n.name));
  const cardProto = spec.cards.length && part('window card', n => /^Go to \//.test(n.name));
  const noteProto = spec.notes.length && part('note', n => /^Note\b/.test(n.name));

  const need = { dark: 0, white: 0, diamond: 0, pink: 0, plain: 0, labelled: 0 };
  for (const s of spec.shapes) need[s[0]]++;
  for (const e of spec.edges) need[e[2] ? 'labelled' : 'plain']++;
  const perKit = { dark: 0, white: 0, diamond: 0, pink: 0, plain: 0, labelled: 0 };
  for (const n of kit.children) { const k = kindOf(n); if (k) perKit[k]++; }
  const lacking = Object.keys(need).filter(k => need[k] && !perKit[k]);
  if (lacking.length) throw new Error('the Flow kit has none of: ' + lacking.join(', '));
  const copies = Math.max(1, ...Object.keys(need).filter(k => need[k]).map(k => Math.ceil(need[k] / perKit[k])));

  const temp = [];
  const copy = n => { const c = n.clone(); temp.push(c); page.appendChild(c); return c; };   // a clone lands on the page the user has open
  try {   // a failed step 1 removes everything it made, so it can simply be run again
    const sec = copy(kit);
    sec.name = spec.sectionName; [sec.x, sec.y] = spec.at;
    const pools = { dark: [], white: [], diamond: [], pink: [], plain: [], labelled: [] };
    let park = null;          // spare arrows wait here: an arrow dies together with its end
    const take = from => {
      for (const n of [...from.children]) {
        const k = kindOf(n);
        if (!k) continue;
        if (from !== sec) sec.appendChild(n);
        pools[k].push(n);
        if (!park && n.type === 'SHAPE_WITH_TEXT') park = n;
      }
      for (const n of from.children.concat(from === sec ? [] : sec.children)) if (n.type === 'CONNECTOR') {
        n.connectorStart = { endpointNodeId: park.id, magnet: 'RIGHT' };
        n.connectorEnd = { endpointNodeId: park.id, magnet: 'LEFT' };
      }
    };
    take(sec);
    for (const n of [...sec.children]) if (!kindOf(n) && n.name !== bar.name) n.remove();
    for (let i = 1; i < copies; i++) { const extra = copy(kit); take(extra); extra.remove(); }

    sec.resizeWithoutConstraints(spec.size[0], spec.size[1]);
    const title = sec.children.find(n => n.name === bar.name);
    title.x = 300; title.y = 300; title.resize(spec.size[0] - 600, title.height);
    const heading = title.findOne(n => n.type === 'TEXT' && n.name === 'Heading') || title.findOne(n => n.type === 'TEXT');
    await setText(heading, spec.heading, 'title bar');

    const ids = {};
    for (const [kind, key, x, y, text, w, h] of spec.shapes) {
      const c = pools[kind].pop();
      await setText(c.text, text, kind + ' ' + key);
      c.resize(w || SIZE[kind][0], h || SIZE[kind][1]);
      c.x = x; c.y = y; c.name = text; ids[key] = c;
    }
    for (const en of spec.entries) {
      const e = entryProto.clone(); sec.appendChild(e);
      e.name = 'Entry point / ' + en.title; e.x = en.x; e.y = en.y;
      const et = e.findAll(n => n.type === 'TEXT');
      await setText(et[1], en.title, 'entry title'); await setText(et[2], en.subtitle, 'entry subtitle');
      ids[en.key] = e;
    }

    for (const style of ['Regular', 'Semi Bold', 'Bold']) await load({ family: FILE.font, style });
    const GREY = { r: 0.42, g: 0.45, b: 0.5 }, INK = { r: 0.06, g: 0.09, b: 0.16 };
    const txt = (name, chars, style, size, color, extra = {}) => {
      const t = figma.createText(); t.fontName = { family: FILE.font, style }; t.fontSize = size; t.characters = chars;
      t.fills = [{ type: 'SOLID', color }]; Object.assign(t, extra); t.name = name; return t;
    };
    const wide = { letterSpacing: { value: 8, unit: 'PERCENT' } };
    for (const [key, x, y, name, list, src, w = FILE.screen[0], h = FILE.screen[1]] of spec.screens) {
      const f = figma.createFrame(); sec.appendChild(f);
      f.name = spec.prefix + name; f.resize(w, h); f.x = x; f.y = y;
      f.fills = [{ type: 'SOLID', color: { r: 0.96, g: 0.96, b: 0.97 } }];
      f.strokes = [{ type: 'SOLID', color: { r: 0.78, g: 0.8, b: 0.83 } }]; f.strokeWeight = 2; f.dashPattern = [12, 8];
      const small = w < 800, pad = small ? 24 : 120;
      const box = figma.createFrame(); f.appendChild(box);
      box.name = 'Placeholder'; box.fills = []; box.layoutMode = 'VERTICAL'; box.itemSpacing = small ? 16 : 24;
      box.x = pad; box.y = pad; box.resize(w - pad * 2, 100); box.primaryAxisSizingMode = 'AUTO'; box.counterAxisSizingMode = 'FIXED';
      for (const p of [
        txt('Tag', 'PLACEHOLDER · TO DESIGN', 'Bold', small ? 12 : 16, GREY, wide),
        txt('Screen name', name.replace(/ - (Desktop|Tablet|Mobile)$/, ''), 'Semi Bold', small ? 24 : 48, INK),
        txt('Label', 'MUST SHOW', 'Bold', small ? 12 : 16, GREY, wide),
        txt('Checklist', list.map(s => '•  ' + s).join('\n'), 'Regular', small ? 16 : 26, INK, { lineHeight: { value: 150, unit: 'PERCENT' } }),
        txt('Source', 'Source: ' + src, 'Regular', small ? 13 : 20, GREY),
      ]) { box.appendChild(p); p.layoutAlign = 'STRETCH'; p.textAutoResize = 'HEIGHT'; }
      ids[key] = f;
    }

    for (const [key, x, y, name, text, w] of spec.notes) {
      const c = noteProto.clone(); sec.appendChild(c); c.name = 'Note / ' + name;
      await setText(c.findOne(n => n.type === 'TEXT'), text, 'note ' + key);
      if (w) c.resize(w, c.height);
      c.x = x; c.y = y; ids[key] = c;
    }
    // Cards come after the screens, so '@key' can point at one of them.
    for (const [key, x, y, text, target] of spec.cards) {
      const c = cardProto.clone(); sec.appendChild(c); c.name = 'Go to / ' + text.replace(/\n/g, ' · ');
      const t = c.findOne(n => n.type === 'TEXT');
      await setText(t, text, 'card ' + key);
      const value = target[0] === '@' ? ids[target.slice(1)].id : target;
      t.setRangeHyperlink(0, text.length, { type: /^https?:/.test(value) ? 'URL' : 'NODE', value });
      t.setRangeTextDecoration(0, text.length, 'UNDERLINE');
      c.x = x; c.y = y; ids[key] = c;
    }

    sec.setPluginData(IDS, JSON.stringify(Object.fromEntries(Object.entries(ids).map(([k, n]) => [k, n.id]))));
    return { step: 1, section: sec.id, screens: spec.screens.length, boxes: spec.shapes.length + spec.cards.length, kitCopies: copies, next: 'run again with STEP = 2' };
  } catch (err) { for (const n of temp) if (!n.removed) n.remove(); throw err; }
}

// STEP 2. Nothing is deleted until every arrow is in place, so a failed step 2 can be run again.
const sec = existing, ids = {};
for (const [k, id] of Object.entries(JSON.parse(sec.getPluginData(IDS)))) ids[k] = await figma.getNodeByIdAsync(id);
const pool = { labelled: [], plain: [] };
for (const n of sec.children) if (n.type === 'CONNECTOR') pool[kindOf(n)].push(n);
const missing = [];
for (const [a, b, label = '', from = 'RIGHT', to = 'LEFT'] of spec.edges) {
  const c = ids[a] && ids[b] && pool[label ? 'labelled' : 'plain'].pop();
  if (!c) { missing.push(a + ' > ' + b); continue; }
  c.connectorStart = { endpointNodeId: ids[a].id, magnet: from };
  c.connectorEnd = { endpointNodeId: ids[b].id, magnet: to };
  if (label && c.text.characters !== label) await setText(c.text, label, 'arrow ' + a + ' > ' + b);
  c.name = label || 'Arrow';
}
if (missing.length) return { step: 2, section: sec.id, missing, note: 'spare shapes are kept: find out why before running step 2 again' };
const used = new Set(Object.values(ids).map(n => n.id));
for (const n of [...pool.labelled, ...pool.plain]) n.remove();
for (const n of [...sec.children]) if (n.type === 'SHAPE_WITH_TEXT' && !used.has(n.id)) n.remove();
sec.setPluginData(IDS, '');
return { step: 2, section: sec.id, arrows: spec.edges.length };
