import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('./theme.js', import.meta.url), 'utf8');
const storage = new Map();

function openPage(url = 'file:///practice/index.html', saved = storage) {
  const handlers = {};
  const meta = { content: '#f6f4ee' };
  const root = { dataset: {} };
  const location = { href: url };
  const links = ['index.html', 'gongjakbal.html', 'swegong-created.html'].map((href) => ({ href: new URL(href, url).href }));
  const history = { state: null, replaceState(_state, _title, href) { location.href = href; } };
  let button;
  const document = {
    documentElement: root,
    querySelector: () => meta,
    querySelectorAll: () => links,
    getElementById: () => button,
    createElement: () => ({ setAttribute(name, value) { this[name] = value; }, addEventListener(name, callback) { this[name] = callback; } }),
    body: { append(element) { button = element; } },
    addEventListener(name, callback) { handlers[name] = callback; },
  };
  const window = { addEventListener(name, callback) { handlers[name] = callback; } };
  const localStorage = {
    getItem(key) { return saved.get(key) ?? null; },
    setItem(key, value) { saved.set(key, value); },
  };
  runInNewContext(script, { document, window, localStorage, URL, location, history });
  handlers.DOMContentLoaded();
  return { root, meta, button, handlers, links, location };
}

for (const page of ['index.html', 'gongjakbal.html', 'swegong-created.html']) {
  assert.match(readFileSync(new URL(`./${page}`, import.meta.url), 'utf8'), /<script src="theme\.js"><\/script>/);
}
const light = openPage();
assert.equal(light.root.dataset.theme, 'light');
assert.equal(light.button['aria-pressed'], 'false');
light.button.click();
assert.equal(light.root.dataset.theme, 'dark');
assert.equal(light.meta.content, '#111b18');
assert.equal(storage.get('study-theme-v1'), 'dark');
assert.match(light.links[1].href, /gongjakbal\.html\?theme=dark$/);

const separateFileStorage = new Map();
const anotherTab = openPage(light.links[1].href, separateFileStorage);
assert.equal(anotherTab.root.dataset.theme, 'dark');
assert.equal(separateFileStorage.get('study-theme-v1'), 'dark');
assert.equal(anotherTab.location.href, 'file:///practice/gongjakbal.html');
anotherTab.button.click();
assert.equal(anotherTab.root.dataset.theme, 'light');
assert.equal(separateFileStorage.get('study-theme-v1'), 'light');
assert.match(anotherTab.links[0].href, /index\.html\?theme=light$/);
light.handlers.storage({ key: 'study-theme-v1', newValue: 'light' });
assert.equal(light.root.dataset.theme, 'light');
assert.equal(light.button['aria-pressed'], 'false');
assert.match(light.links[1].href, /gongjakbal\.html\?theme=light$/);
console.log('verify-theme: 세 페이지 연결, 전환, 저장 복원, 탭 동기화 정상');
