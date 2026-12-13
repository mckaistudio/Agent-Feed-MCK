'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const reviewedImages = Object.freeze({
  'docs/assets/feed-desktop.png': '81890966591fdbebd9ebb60ebb4ae081878c692cd26a1d63148839245189657f',
  'docs/assets/feed-mobile.png': '7a26a40cd97df8477b49e134f6453e36ad8dbe9dc b186094d10f828da6964f1d'.replace(' ', '')
});
function isReviewedImage(name, bytes) {
  return Object.hasOwn(reviewedImages, name) && createHash('sha256').update(bytes).digest('hex') === reviewedImages[name];
}
const { execFileSync } = require('node:child_process');

function scan(name, text) {
  const findings = [];
  const p = name.replace(/\\/g, '/');
  if (/(^|\/)(studio-media|uploads|node_modules)(\/|$)|(^|\/)(private-data\.json(?:\..*)?|private-api-master\.key|\.env(?:\..*)?)$|\.(png|jpe?g|webp|gif|heic|avif|mp4|mov|zip|key|pem|db|sqlite3?)$/i.test(p)) findings.push('private or binary file');
  if (/data:image\/[^;,]+;base64,[A-Za-z0-9+/]{100,}/i.test(text)) findings.push('embedded image');
  if (/[A-Za-z0-9+/]{400,}={0,2}/.test(text)) findings.push('long encoded payload');
  const tokenPatterns = [
    new RegExp('gh[pousr]' + '_[A-Za-z0-9]{25,}'),
    new RegExp('sk' + '-[A-Za-z0-9_-]{25,}'),
    new RegExp('AIza' + '[A-Za-z0-9_-]{35}'),
    new RegExp('-----BEGIN (?:RSA |EC |OPENSSH )?' + 'PRIVATE KEY-----')
  ];
  if (tokenPatterns.some(re => re.test(text))) findings.push('possible credential');
  if (p === 'studio-archive.json') {
    try { const archive = JSON.parse(text); if (!Array.isArray(archive) || archive.length) findings.push('public archive must be empty'); }
    catch { findings.push('invalid public archive'); }
  }
  return findings;
}
function main() {
  const root = path.resolve(__dirname, '..');
  const names = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
  let bad = 0;
  for (const name of names) {
    const file = path.join(root, name);
    if (!fs.existsSync(file) || fs.lstatSync(file).isSymbolicLink() || !fs.statSync(file).isFile()) { console.error(name + ': missing or unsupported file'); bad++; continue; }
    const b = fs.readFileSync(file);
    if (isReviewedImage(name, b)) { console.log(name + ': reviewed public screenshot'); continue; }
    if (b.includes(0)) { console.error(name + ': binary content'); bad++; continue; }
    const findings = scan(name, b.toString('utf8'));
    if (findings.length) { console.error(name + ': ' + findings.join(', ')); bad++; }
  }
  if (bad) { console.error('Public privacy check failed: ' + bad + ' file(s). No secret values printed.'); process.exitCode = 1; }
  else console.log('Public privacy check PASS: ' + names.length + ' tracked files (text and checksum-pinned public screenshots). Review is still required for sensitive prose and unknown secret formats.');
}
module.exports = { scan, isReviewedImage };
if (require.main === module) main();
