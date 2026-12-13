'use strict';
const assert = require('node:assert/strict');
const { scan, isReviewedImage } = require('./check-public');
assert.deepEqual(scan('README.md', 'Normal source documentation'), []);
assert.ok(scan('studio-media/photo.jpg', '').length);
assert.ok(scan('.env.local', 'placeholder').length);
assert.ok(scan('studio-archive.json', '[{"title":"fictional"}]').length);
assert.deepEqual(scan('studio-archive.json', '[]'), []);
assert.ok(scan('index.html', 'data:image/png;base64,' + 'A'.repeat(120)).length);
assert.ok(scan('example.js', 'sk-' + 'x'.repeat(32)).length);
assert.ok(scan('example.js', '-----BEGIN ' + 'PRIVATE KEY-----').length);
const fs = require('node:fs');
const path = require('node:path');
assert.equal(isReviewedImage('docs/assets/feed-mobile.png', Buffer.from('wrong image')), false);
assert.equal(isReviewedImage('private/photo.png', Buffer.from('fake')), false);
for (const name of ['docs/assets/feed-desktop.png','docs/assets/feed-mobile.png']) {
  assert.equal(isReviewedImage(name, fs.readFileSync(path.join(__dirname,'..',name))), true);
}
console.log('PASS: public privacy checker synthetic cases and screenshot checksums');
