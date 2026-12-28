// Usage: node daily/check.js <day 1-100> [screenshot-folder]
// Opens one Day at phone and desktop widths, checks the layout and answers every drill question.
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const day = +process.argv[2], shots = process.argv[3];
  if (!(day >= 1 && day <= 100)) throw new Error('give a day from 1 to 100');
  const file = path.resolve(__dirname, '..', `wsop-phase${Math.ceil(day / 20)}-study.html`);
  const bad = [], b = await chromium.launch();
  for (const width of [320, 1200]) {
    const p = await b.newPage({ viewport: { width, height: 800 } });
    p.on('pageerror', e => bad.push(`${width}px script error: ${e.message}`));
    await p.goto(`file://${file}#d${day}`, { waitUntil: 'domcontentloaded' });
    const head = await p.textContent('.dnum');
    if (head.trim() !== 'D' + String(day).padStart(3, '0')) bad.push(`${width}px opened ${head}`);
    const text = await p.textContent('#content');
    if (/undefined|NaN|\$\{/.test(text)) bad.push(`${width}px broken text in lesson`);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) bad.push(`${width}px page scrolls sideways by ${over}px`);
    if (shots) await p.screenshot({ path: path.join(shots, `day${day}-${width}.png`), fullPage: true });
    const data = await p.evaluate(d => {
      const x = L.find(l => l.d === d);
      return (x.quiz || []).map(q => ({ q: q.q, ok: q.a >= 0 && q.a < q.o.length && new Set(q.o).size === q.o.length && !!q.e }));
    }, day);
    data.filter(q => !q.ok).forEach(q => bad.push('bad question: ' + q.q));
    if (await p.$('#qgo')) {
      await p.click('#qgo');
      let n = 0;
      while (await p.$('.qopt')) {
        const i = await p.evaluate(() => qState.qs[qState.i].a);
        await p.click(`.qopt[data-i="${i}"]`); await p.click('#qnext');
        if (++n > 60) { bad.push('drill never ends'); break; }
      }
      const score = await p.textContent('.scoreline').catch(() => '');
      if (!score.includes('100%')) bad.push(`${width}px drill did not score 100%: ${score}`);
      console.log(`${width}px: ${n} questions answered`);
    } else console.log(`${width}px: no drill on this day`);
    await p.close();
  }
  await b.close();
  if (bad.length) { console.error('FAILED\n' + bad.join('\n')); process.exit(1); }
  console.log(`Day ${day} passed`);
})().catch(e => { console.error(e); process.exit(1); });
