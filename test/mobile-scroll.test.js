const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('mobile uses one instant auto-scroll loop', () => {
  const bridge = read('public/bridge.js');
  const bundles = [
    read('public/nha-trai/assets/edf6fd590e0a2541.js'),
    read('public/nha-gai/assets/edf6fd590e0a2541.js'),
  ];

  assert.match(bridge, /__snapshotOwnsMobileAutoScroll\s*=\s*isCoarsePointer/);
  assert.match(
    bridge,
    /@media \(hover: none\) and \(pointer: coarse\)[\s\S]*?scroll-behavior:\s*auto\s*!important/,
  );
  for (const bundle of bundles) {
    assert.match(bundle, /enabled:!window\.__snapshotOwnsMobileAutoScroll&&!eh&&/);
  }
});

test('mobile preserves fractional progress while desktop keeps its current scroll call', () => {
  const bridge = read('public/bridge.js');

  assert.match(bridge, /mobileScrollPosition\s*\+=\s*60\s*\*\s*elapsed/);
  assert.match(bridge, /if \(isCoarsePointer\)[\s\S]*?window\.scrollTo\(0, next\)/);
  assert.match(bridge, /else \{[\s\S]*?window\.scrollTo\(\{ top: next, behavior: 'instant' \}\)/);
});
