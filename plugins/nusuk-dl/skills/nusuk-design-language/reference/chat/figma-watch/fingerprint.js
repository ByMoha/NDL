// Figma watch · fingerprint (read-only). Paste into use_figma as `code`. Set PART on the first line:
//   'components' → every component set and variant/component;  'frames' → every top-level frame (and frames directly in top-level sections).
// Large files (💬 Chat UI) need two calls, one per PART. Returns { file, at, part, pages, items: { "<id>": "<hash> <name>" }, logTail }.
// A hash changes when anything that renders changes: size, auto layout, padding, gap, radius, fills/strokes (variable name or hex),
// effects, opacity, visibility, text and its style, the component an instance uses, its property values and the texts inside it.
const PART = 'components';
const H = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const vars = new Map(), styles = new Map();
const vname = async id => { if (!vars.has(id)) { const v = await figma.variables.getVariableByIdAsync(id); vars.set(id, v ? v.name : id); } return vars.get(id); };
const sname = async id => { if (!styles.has(id)) { const s = await figma.getStyleByIdAsync(id); styles.set(id, s ? s.name : id); } return styles.get(id); };
const paint = async p => {
  if (!p || p.visible === false) return '-';
  if (p.type === 'SOLID') { const b = p.boundVariables && p.boundVariables.color; return b ? 'v:' + await vname(b.id) : '#' + [p.color.r, p.color.g, p.color.b].map(x => Math.round(x * 255)).join('.') + '@' + (p.opacity == null ? 1 : +p.opacity.toFixed(2)); }
  if (p.gradientStops) { const s = []; for (const g of p.gradientStops) s.push((g.boundVariables && g.boundVariables.color ? await vname(g.boundVariables.color.id) : [g.color.r, g.color.g, g.color.b, g.color.a].map(x => Math.round(x * 255)).join('.')) + '/' + g.position.toFixed(2)); return p.type + '(' + s.join(',') + ')'; }
  return p.type + (p.imageHash ? ':' + p.imageHash : '');
};
const num = v => (typeof v === 'symbol' ? 'mixed' : (typeof v === 'number' ? Math.round(v * 100) / 100 : v));
const sig = async n => {
  const a = [n.type, n.name, n.visible === false ? 'hidden' : '', num(n.width), num(n.height), num(n.opacity)];
  if ('layoutMode' in n && n.layoutMode && n.layoutMode !== 'NONE') a.push(n.layoutMode, num(n.itemSpacing), n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft, n.primaryAxisAlignItems, n.counterAxisAlignItems);
  if ('cornerRadius' in n) a.push(n.cornerRadius === figma.mixed ? [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius].join('/') : num(n.cornerRadius));
  if ('fills' in n && n.fills !== figma.mixed && n.type !== 'TEXT') for (const p of n.fills) a.push(await paint(p));
  if ('strokes' in n) { for (const p of n.strokes) a.push('s' + await paint(p)); if (n.strokes.length) a.push(num(n.strokeWeight)); }
  if ('effects' in n && n.effects.length) a.push(n.effects.filter(e => e.visible !== false).map(e => e.type + num(e.radius)).join(','));
  if (n.type === 'TEXT') { a.push(n.characters, typeof n.textStyleId === 'string' && n.textStyleId ? await sname(n.textStyleId) : num(n.fontSize)); if (n.fills !== figma.mixed && n.fills.length) a.push(await paint(n.fills[0])); }
  if (n.type === 'INSTANCE') {
    const m = n.mainComponent; a.push(m ? (m.parent && m.parent.type === 'COMPONENT_SET' ? m.parent.name + '›' : '') + m.name + (m.remote ? '@lib' : '') : '?');
    try { a.push(JSON.stringify(Object.fromEntries(Object.entries(n.componentProperties).map(([k, v]) => [k.split('#')[0], v.value])))); } catch (e) {}
    a.push(n.findAllWithCriteria({ types: ['TEXT'] }).filter(t => t.visible).map(t => t.characters).join('¦'));
  }
  return a.join('|');
};
// Instances are described by their component, properties and texts (not walked), which keeps big boards inside the time limit.
const walk = async n => { let s = await sig(n); if ('children' in n && n.type !== 'INSTANCE') for (const c of n.children) s += '{' + await walk(c) + '}'; return s; };
figma.skipInvisibleInstanceChildren = false;
const out = { file: figma.root.name, at: new Date().toISOString(), part: PART, pages: [], items: {}, logTail: '' };
for (const pg of figma.root.children) {
  await pg.loadAsync();
  out.pages.push(pg.id + ' ' + pg.name + ' [' + pg.children.map(c => c.name).join(' | ') + ']');
  if (PART === 'components') {
    for (const c of pg.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })) {
      if (c.id.startsWith('I')) continue;
      if (c.type === 'COMPONENT_SET') { out.items[c.id] = H(c.name + Object.keys(c.componentPropertyDefinitions || {}).join()) + ' ' + c.name + ' (set of ' + c.children.length + ')'; continue; }
      out.items[c.id] = H(await walk(c)) + ' ' + (c.parent && c.parent.type === 'COMPONENT_SET' ? c.parent.name + ' › ' : '') + c.name;
    }
  } else {
    const tops = [];
    for (const t of pg.children) { if (t.type === 'SECTION') { for (const k of t.children) if (k.type !== 'COMPONENT' && k.type !== 'COMPONENT_SET') tops.push(k); } else if (t.type !== 'COMPONENT' && t.type !== 'COMPONENT_SET') tops.push(t); }
    for (const t of tops) out.items[t.id] = H(await walk(t)) + ' ' + t.name;
    for (const l of pg.findAll(n => n.type === 'SECTION' && /change ?log/i.test(n.name))) out.logTail += l.findAllWithCriteria({ types: ['TEXT'] }).map(t => t.characters).join('\n').slice(-400);
  }
}
return out;
