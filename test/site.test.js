const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const menu = vm.runInNewContext(fs.readFileSync('menu.js', 'utf8') + '\nmenu');

test('every menu entry has a unique ID, a positive price and a local photo', () => {
  assert.ok(menu.length > 0);
  assert.equal(new Set(menu.map(item => item.id)).size, menu.length);
  for (const item of menu) {
    assert.ok(item.name && item.group && item.note);
    assert.ok(Number.isFinite(item.price) && item.price > 0);
    assert.ok(fs.existsSync('images/menu/menu-item-' + item.id + '.webp'), item.name);
  }
});

test('navigation and static assets resolve from a subdirectory', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    if (ref.startsWith('#')) assert.ok(ids.includes(ref.slice(1)), ref);
    else assert.ok(!ref.startsWith('/') && fs.statSync(ref).isFile(), ref);
  }
  const script = fs.readFileSync('site.js', 'utf8');
  for (const [, id] of script.matchAll(/byId\('([^']+)'\)/g)) {
    assert.ok(ids.includes(id), id);
  }
});

test('all eight gallery photos are available', () => {
  for (let i = 1; i <= 8; i++) {
    assert.ok(fs.existsSync('images/gallery/gallery-' + i + '.webp'));
  }
});
