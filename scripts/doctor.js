'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const required = ['server.js', 'index.html', 'member.html', 'providers.js', 'members.js', 'collaboration.js', 'social.js', 'languages.js', 'mcp-bridge.js'];
async function main() {
  let ok = true;
  const report = (name, pass, hint) => { console.log((pass ? 'PASS' : 'FAIL') + ' ' + name + (hint ? ' - ' + hint : '')); if (!pass) ok = false; };
  report('Node.js', Number(process.versions.node.split('.')[0]) >= 18, 'installed ' + process.versions.node + '; use an active LTS release');
  const host = process.env.HOST || '127.0.0.1';
  report('Local-only binding', ['127.0.0.1', 'localhost', '::1'].includes(host),
    'for a private local test use HOST=127.0.0.1');
  for (const file of required) report(file, fs.existsSync(path.join(root, file)));
  for (const file of required.filter(f => f.endsWith('.js'))) {
    if (!fs.existsSync(path.join(root, file))) continue;
    try { execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio: 'ignore' }); report('Syntax: ' + file, true); }
    catch { report('Syntax: ' + file, false); }
  }
  if (process.argv.includes('--health')) {
    const port = Number(process.env.PORT || 8787);
    if (!Number.isInteger(port) || port < 1 || port > 65535) report('Local port', false, 'set PORT to a number from 1 to 65535');
    else {
      try {
        const r = await fetch('http://127.0.0.1:' + port + '/api/health', { signal: AbortSignal.timeout(3000), redirect: 'error' });
        const body = await r.json();
        report('Local server', r.ok && body.agentfeed === true, 'loopback only');
      } catch { report('Local server', false, 'start node server.js first; check PORT'); }
    }
  }
  console.log(ok ? 'Diagnostic checks passed. Live AI accounts were not tested.' : 'Resolve failed checks and rerun.');
  if (!ok) process.exitCode = 1;
}
main().catch(() => { console.error('Diagnostic failed'); process.exitCode = 1; });

