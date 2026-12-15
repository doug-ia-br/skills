const { chromium } = require('playwright'); const fs = require('fs');
const [,, cena, modo, outdir, fps = '15', dur = '6', S = '1.5'] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1400, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(`http://localhost:8765/index.html?scene=${cena}&s=${S}`); await p.waitForFunction('window.pronto', null, { timeout: 15000 }).catch(() => {}); if (errs.length) { console.log('ERR', errs.join('\n')); await b.close(); return; }
  if (errs.length) console.log('ERR', errs.join('\n'));
  fs.mkdirSync(outdir, { recursive: true });
  const ts = modo === 'amostra' ? [.1, .3, .5, .7] : Array.from({ length: +fps * +dur }, (_, i) => i / (+fps * +dur));
  let i = 0;
  for (const t of ts) {
    const d = await p.evaluate((t) => window.quadro(t), t);
    fs.writeFileSync(`${outdir}/${String(i++).padStart(4, '0')}.png`, Buffer.from(d.split(',')[1], 'base64'));
  }
  await b.close();
})();
