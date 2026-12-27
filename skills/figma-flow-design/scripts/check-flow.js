// Read-only check of one flow section. Changes nothing in the file.
// Run through figma-console `figma_execute` with the fileKey of the design file and timeout 60000.
// Fill CONFIG from docs/design/project-setup.md. When the result has `next`, run it again with
// `from: <next>`: layers are read screen by screen within `budgetMs`, the flow itself only when from = 0.

const CONFIG = {
  section: '0:0',           // the flow section
  sizes: [[1440, 900], [375, 0]],   // allowed screen widths, each with its smallest height (0 = any)
  library: 'separate',      // 'separate': components must come from a published library
                            // 'same': components live in this file. 'none': no library yet
  tokens: true,             // false while the project has no variables and styles
  names: { card: '^Go to /', entry: '^Entry point', note: '^Note\\b' },
  from: 0,                  // first screen to read
  budgetMs: 40000,          // stop reading layers after this time and return `next`
  cap: 25,                  // findings listed per kind; `total` always has the full number
};

// ---------------------------------------------------------------------------
const t0 = Date.now();
const sec = await figma.getNodeByIdAsync(CONFIG.section);
if (!sec || sec.type !== 'SECTION') throw new Error('section not found: ' + CONFIG.section);

const found = {}, total = {};
const add = (kind, node, note) => {
  total[kind] = (total[kind] || 0) + 1;
  (found[kind] = found[kind] || []).length < CONFIG.cap && found[kind].push([node.id, node.name, note].filter(Boolean).join(' · '));
};

// Everything directly in the flow; nested sections are opened.
const top = [];
(function open(p) { for (const n of p.children) n.type === 'SECTION' ? open(n) : top.push(n); })(sec);
const named = Object.fromEntries(Object.entries(CONFIG.names).map(([k, v]) => [k, new RegExp(v)]));
const isCard = n => named.card.test(n.name);
const isEntry = n => named.entry.test(n.name);
const isNote = n => named.note.test(n.name);
const isScreen = n => n.type === 'FRAME' && !isCard(n) && !isEntry(n) && !isNote(n) && n.width >= 320 && n.height >= 600;
const screens = top.filter(isScreen);
const arrows = top.filter(n => n.type === 'CONNECTOR');
const boxes = top.filter(n => n.type === 'SHAPE_WITH_TEXT');

if (CONFIG.from === 0) {
  // Arrows: both ends attached, route close to its ends.
  const topIds = new Map(top.map(n => [n.id, n]));
  const out = new Set(), into = new Set();
  const resolve = async id => {
    if (topIds.has(id)) return topIds.get(id);
    let n = await figma.getNodeByIdAsync(id);
    while (n && !topIds.has(n.id)) n = n.parent;
    return n || null;
  };
  for (const a of arrows) {
    const ids = [a.connectorStart, a.connectorEnd].map(e => e && e.endpointNodeId);
    if (!ids[0] || !ids[1]) { add('arrow: loose end', a); continue; }
    const s = await resolve(ids[0]), e = await resolve(ids[1]);
    if (!s || !e) { add('arrow: end outside this flow', a); if (s) out.add(s.id); if (e) into.add(e.id); continue; }
    out.add(s.id); into.add(e.id);
    const A = a.absoluteBoundingBox, S = s.absoluteBoundingBox, E = e.absoluteBoundingBox, pad = 800;
    if (A && S && E && (A.x < Math.min(S.x, E.x) - pad || A.y < Math.min(S.y, E.y) - pad
      || A.x + A.width > Math.max(S.x + S.width, E.x + E.width) + pad || A.y + A.height > Math.max(S.y + S.height, E.y + E.height) + pad))
      add('arrow: route runs far away', a, s.name + ' > ' + e.name);
  }
  // No dead ends, nothing unreachable.
  for (const n of [...screens, ...boxes, ...top.filter(isEntry)]) if (!out.has(n.id)) add('dead end', n);
  for (const n of [...screens, ...boxes, ...top.filter(isCard)]) if (!into.has(n.id)) add('no arrow leads here', n);

  // Go to cards: linked to a frame that exists.
  for (const c of top.filter(isCard)) {
    const t = c.findOne(n => n.type === 'TEXT');
    const links = t ? t.getStyledTextSegments(['hyperlink']).map(s => s.hyperlink).filter(Boolean) : [];
    if (!links.length) add('card without a link', c);
    for (const l of links) if (l.type === 'NODE' && !(await figma.getNodeByIdAsync(l.value))) add('card links to a missing frame', c, l.value);
  }

  // Overlaps between everything except arrows.
  const solid = top.filter(n => n.type !== 'CONNECTOR' && n.visible && n.absoluteBoundingBox);
  for (let i = 0; i < solid.length; i++) for (let j = i + 1; j < solid.length; j++) {
    const a = solid[i].absoluteBoundingBox, b = solid[j].absoluteBoundingBox;
    if (Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x) > 1 && Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y) > 1)
      add('overlap', solid[i], 'with ' + solid[j].name);
  }
}

// Layers drawn in this file: the screen itself, its frames and texts, and what was put into slots.
// Sublayers that come from a component have ids starting with "I" and are the library's business.
const own = n => !n.id.startsWith('I');
const RADII = ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'];
const SPACE = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing', 'counterAxisSpacing'];
function tokens(n) {
  const bound = n.boundVariables || {}, bad = [];
  for (const [prop, style] of [['fills', 'fillStyleId'], ['strokes', 'strokeStyleId']]) {
    if (!Array.isArray(n[prop]) || (typeof n[style] === 'string' && n[style])) continue;
    if (n[prop].some(p => p.visible !== false && p.type === 'SOLID' && !(p.boundVariables && p.boundVariables.color))) bad.push(prop);
  }
  if (n.type === 'TEXT') { if (typeof n.textStyleId === 'string' && !n.textStyleId) bad.push('text style'); }
  else {
    if (n.layoutMode && n.layoutMode !== 'NONE') for (const p of SPACE) {
      if (p === 'itemSpacing' && n.primaryAxisAlignItems === 'SPACE_BETWEEN') continue;
      if (p === 'counterAxisSpacing' && n.layoutWrap !== 'WRAP') continue;
      if (n[p] && !bound[p]) bad.push(p);
    }
    if (RADII.some(p => n[p] && !bound[p])) bad.push('radius');
  }
  return bad;
}
const late = ms => new Promise(r => setTimeout(() => r('timeout'), ms));
const skip = figma.skipInvisibleInstanceChildren;
figma.skipInvisibleInstanceChildren = true;
let next = null, layers = 0, instances = 0, read = 0;
try {
  for (let i = CONFIG.from; i < screens.length; i++) {
    if (read && Date.now() - t0 > CONFIG.budgetMs) { next = i; break; }
    const scr = screens[i]; read++;
    if (scr.dashPattern && scr.dashPattern.length && scr.strokes.length) add('placeholder: dashed stroke left', scr);
    if (scr.children.some(c => c.name === 'Placeholder')) add('placeholder: not designed yet', scr);
    if (!CONFIG.sizes.some(([w, h]) => Math.round(scr.width) === w && Math.round(scr.height) >= h)) add('unusual size', scr, Math.round(scr.width) + ' × ' + Math.round(scr.height));
    const stack = [scr];
    while (stack.length) {
      const n = stack.pop();
      if (n.visible === false || n.name === 'Placeholder') continue;
      if (own(n)) {
        layers++;
        if (n.type === 'INSTANCE') {
          instances++;
          const main = await Promise.race([n.getMainComponentAsync(), late(5000)]);
          if (main === 'timeout') add('component not read in 5 s', n, scr.name);
          else if (!main) add('component is missing', n, scr.name);
          else if (!main.remote && CONFIG.library === 'separate') add('component is not from the library', n, scr.name);
        } else if (n.type !== 'SLOT') {
          const bad = CONFIG.tokens ? tokens(n) : [];
          if (bad.length) add('value without a token', n, bad.join(', ') + ' · ' + scr.name);
          if (n.detachedInfo) add('detached instance', n, scr.name);
          if (/^(Frame|Group|Rectangle|Ellipse|Line|Vector|Text) \d+$/.test(n.name)) add('default layer name', n, scr.name);
        }
      }
      if (n.children && n.type !== 'BOOLEAN_OPERATION') stack.push(...n.children);
    }
  }
} finally { figma.skipInvisibleInstanceChildren = skip; }

return {
  section: sec.name, screens: screens.length, read: [CONFIG.from, CONFIG.from + read - 1], next,
  arrows: arrows.length, layers, instances, seconds: Math.round((Date.now() - t0) / 1000),
  clean: Object.keys(total).length === 0, total, found,
};
