// Loads the app in a simulated browser WITHOUT the Claude runtime (self-hosted mode)
// and checks that it starts, the demo login works and every settings page renders.
const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');
const file = process.argv[2] || 'public/index.html';
const errs = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errs.push('jsdomError: ' + (e.detail && e.detail.stack || e.message).split('\n').slice(0, 3).join(' | ')));
const dom = new JSDOM(fs.readFileSync(file, 'utf8'), {
  runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, url: 'https://example.com/',
  beforeParse(w) { w.matchMedia = w.matchMedia || (() => ({ matches: false, addListener() {}, addEventListener() {} })); }
});
const w = dom.window, d = w.document;
w.addEventListener('error', e => errs.push('window.error: ' + e.message));
setTimeout(() => {
  const loadErrors = errs.length;
  d.getElementById('le').value = 'demo@murmur.app';
  d.getElementById('lp').value = 'murmur123';
  d.getElementById('lf').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
  setTimeout(() => {
    const authed = d.getElementById('app').classList.contains('authed');
    const sections = ['sub', 'dev', 'app', 'not', 'pri', 'help'].map(k => {
      try { w.openSec(k); return d.getElementById('subb').innerHTML.length > 50; } catch (e) { errs.push('section ' + k + ': ' + e.message); return false; }
    });
    ['status', 'chan', 'calls', 'chats'].forEach(t => { try { w.tab(t); } catch (e) { errs.push('tab ' + t + ': ' + e.message); } });
    try { w.openFeed('n'); w.openFeed('a'); } catch (e) { errs.push('feed: ' + e.message); }
    const checks = [
      ['page loads without errors', loadErrors === 0],
      ['demo login works', authed],
      ['all settings pages render', sections.every(Boolean)],
      ['no runtime errors while navigating', errs.length === 0]
    ];
    checks.forEach(([n, ok]) => console.log((ok ? 'PASS  ' : 'FAIL  ') + n));
    if (errs.length) console.log(errs.join('\n'));
    process.exit(checks.every(c => c[1]) ? 0 : 1);
  }, 400);
}, 800);
