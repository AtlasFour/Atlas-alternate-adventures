// Cuoce tutte le ricette e scrive ritratti-volti.js. Serve Playwright: node tattica/strumenti/volti.js
const { chromium } = require('playwright'), fs = require('fs'), T = require('path').join(__dirname, '..') + '/';
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
  await p.addScriptTag({ content: 'const VOLTI = {};' }); for (const f of ['ritratti-basi', 'ritratti-ricette', 'ritratti', 'ritratti-forno']) await p.addScriptTag({ content: fs.readFileSync(T + f + '.js', 'utf8') });
  const v = await p.evaluate(async () => { const o = {}; for (const k in RICETTE) { const r = await Forno.cuoci(RICETTE[k]); delete r.orig; o[k] = r; } return o; });
  const s = '// Volti pronti per il gioco, fatti da strumenti/volti.js a partire da ritratti-ricette.js: non si modificano a mano.\nconst VOLTI = {\n' + Object.entries(v).map(([k, r]) => `  ${k}: ${JSON.stringify(r)},`).join('\n') + '\n};\n';
  fs.writeFileSync(T + 'ritratti-volti.js', s); console.log(Object.keys(v).length, 'volti,', s.length >> 10, 'KB'); await b.close();
})();
