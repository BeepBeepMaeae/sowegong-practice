import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const progress = new Map([['swegong-practice-v1', '{"p30-q02":{"response":"false","correct":true}}'],
  ['gongjakbal-practice-v1', '{"gb-01":{"response":[0],"correct":true}}']]);
const original = progress.get('swegong-practice-v1');
const otherSubject = progress.get('gongjakbal-practice-v1');
const storage = {
  getItem: (key) => progress.get(key) ?? null,
  setItem: (key, value) => progress.set(key, String(value)),
  removeItem: (key) => progress.delete(key)
};

function boot(page) {
  const html = fs.readFileSync(page, 'utf8');
  const nodes = new Map();
  let document;
  class Node {
    constructor(tag = 'div') {
      this.tagName = tag.toUpperCase();
      this.children = [];
      this.listeners = {};
      this.dataset = {};
      this.style = {};
      this.value = '';
      this.textContent = '';
      this.className = '';
      this.checked = this.disabled = this.hidden = this.open = false;
      this.classList = { toggle: (name, enabled) => {
        const classes = new Set(this.className.split(/\s+/).filter(Boolean));
        if (enabled) classes.add(name); else classes.delete(name);
        this.className = [...classes].join(' ');
      } };
    }
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.children = [...children]; }
    addEventListener(type, callback) { (this.listeners[type] ||= []).push(callback); }
    dispatch(type, event = {}) { for (const callback of this.listeners[type] || []) callback({ target: this, preventDefault() {}, ...event }); }
    setAttribute(name, value) { this[name] = value; }
    descendants() { return this.children.flatMap((child) => child instanceof Node ? [child, ...child.descendants()] : []); }
    querySelectorAll(selector) {
      if (selector === 'input[name="answer"]') return this.descendants().filter((node) => node.tagName === 'INPUT' && node.name === 'answer');
      if (selector === 'input[name="answer"]:checked') return this.querySelectorAll('input[name="answer"]').filter((node) => node.checked);
      return [];
    }
    querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
    scrollIntoView() {}
    focus() { document.activeElement = this; }
    showModal() { this.open = true; }
    close() { this.open = false; }
    click() {
      if (this.tagName === 'INPUT' && this.type === 'radio') {
        for (const input of nodes.get('question-card').querySelectorAll('input[name="answer"]')) input.checked = false;
        this.checked = true;
      }
      this.dispatch('click');
    }
    closest() { return null; }
  }
  const modes = ['all', 'wrong', 'unanswered'].map((mode) => {
    const button = new Node('button');
    button.dataset.mode = mode;
    return button;
  });
  for (const match of html.matchAll(/id="([^"]+)"/g)) nodes.set(match[1], new Node());
  const listeners = {};
  document = {
    baseURI: `file:///C:/Users/student/Desktop/족보/소웨공/${page}`,
    activeElement: null,
    createElement: (tag) => new Node(tag),
    createTextNode: (value) => { const node = new Node('#text'); node.textContent = value; return node; },
    getElementById: (id) => nodes.get(id) || [...nodes.values()].flatMap((node) => node.descendants()).find((node) => node.id === id) || null,
    querySelectorAll: (selector) => selector === '.mode-button' ? modes : [],
    querySelector: (selector) => nodes.get('question-card').querySelector(selector),
    addEventListener: (type, callback) => (listeners[type] ||= []).push(callback),
    key: (key) => { for (const callback of listeners.keydown || []) callback({ key, preventDefault() {}, altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, target: null }); }
  };
  const context = { globalThis: {}, document, localStorage: storage, URL, Element: Node, HTMLInputElement: Node, console };
  vm.createContext(context);
  for (const file of [...html.matchAll(/<script src="([^"]+)"/g)].map((match) => match[1])) {
    vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  }
  return { document, nodes, modes, context };
}

let ui = boot('swegong-created.html');
assert.equal(ui.nodes.get('hero-total').textContent, '전체 60문제');
assert.equal(ui.nodes.get('filter-count').textContent, '60문제');
const first = ['A', 'B', 'C'].flatMap((part) => ui.context.globalThis[`SWEGONG_CREATED_QUESTIONS_${part}`])
  .sort((a, b) => a.unit - b.unit || a.pdfPage - b.pdfPage || a.id.localeCompare(b.id))[0];
assert.equal(first.type, 'choice');
const wrong = [0, 1, 2, 3].find((index) => index !== first.answer);
ui.document.key(String(wrong + 1));
assert.equal(ui.nodes.get('question-card').querySelectorAll('input[name="answer"]:checked').length, 1);
ui.document.key('Enter');
let saved = JSON.parse(progress.get('swegong-created-practice-v1'));
assert.equal(saved[first.id].correct, false);
assert.equal(progress.get('swegong-practice-v1'), original, '기존 소웨공 답안 보존');
assert.equal(progress.get('gongjakbal-practice-v1'), otherSubject, '공작발 답안 보존');
assert.ok(ui.nodes.get('question-card').descendants().some((node) => node.href?.includes('_removed.pdf#page=')), '채점 뒤 PDF 링크');

ui.modes[1].dispatch('click');
assert.equal(ui.nodes.get('filter-count').textContent, '1문제');
ui.nodes.get('retry-wrong-button').dispatch('click');
assert.equal(ui.nodes.get('question-card').querySelectorAll('input[name="answer"]:checked').length, 0, '이전 답 숨김');
assert.equal(ui.nodes.get('question-card').descendants().some((node) => node.href?.includes('_removed.pdf#page=')), false, '이전 해설 숨김');
ui.document.key(String(first.answer + 1));
ui.document.key('Enter');
saved = JSON.parse(progress.get('swegong-created-practice-v1'));
assert.equal(saved[first.id].correct, true, '오답 재채점');
ui = boot('swegong-created.html');
assert.equal(ui.nodes.get('hero-done').textContent, '1문제 풀이', '새로고침 후 진도 복원');
assert.match(ui.nodes.get('session-progress').textContent, /복습 1 \/ 1/, '복습 위치 복원');
ui.modes[1].dispatch('click');
assert.equal(ui.nodes.get('filter-count').textContent, '0문제', '복습 완료 문항은 오답에서 제외');
ui.modes[0].dispatch('click');
ui.document.key('ArrowRight');
assert.equal(ui.nodes.get('position-label').textContent, '문제 2 / 60', '오른쪽 방향키');
ui.document.key('ArrowLeft');
assert.equal(ui.nodes.get('position-label').textContent, '문제 1 / 60', '왼쪽 방향키');
ui.nodes.get('shuffle-button').dispatch('click');
assert.equal(ui.nodes.get('shuffle-button').textContent, '다시 섞기');
ui.nodes.get('retry-all-button').dispatch('click');
assert.equal(ui.nodes.get('question-card').querySelectorAll('input[name="answer"]:checked').length, 0, '전체 복습 이전 답 숨김');

progress.delete('swegong-created-practice-retry-v1');
ui = boot('swegong-created.html');
ui.nodes.get('reset-order-button').dispatch('click');
const ordered = ['A', 'B', 'C'].flatMap((part) => ui.context.globalThis[`SWEGONG_CREATED_QUESTIONS_${part}`])
  .sort((a, b) => a.unit - b.unit || a.pdfPage - b.pdfPage || a.id.localeCompare(b.id));
const booleanIndex = ordered.findIndex((question) => question.type === 'boolean');
ui.nodes.get('question-list').children[booleanIndex].dispatch('click');
const bool = ordered[booleanIndex];
ui.document.key(bool.answer ? '1' : '2');
ui.document.key('Enter');
saved = JSON.parse(progress.get('swegong-created-practice-v1'));
assert.equal(saved[bool.id].correct, true, 'T/F 숫자 선택과 채점');
const blankIndex = ordered.findIndex((question) => question.type === 'blank');
ui.nodes.get('question-list').children[blankIndex].dispatch('click');
const blank = ordered[blankIndex];
const blankInput = ui.document.getElementById('answer-input');
assert.equal(ui.document.activeElement, blankInput, '빈칸 입력 자동 초점');
blankInput.value = blank.aliases[0];
ui.document.key('Enter');
saved = JSON.parse(progress.get('swegong-created-practice-v1'));
assert.equal(saved[blank.id].correct, true, '빈칸 허용 표현 채점');

const old = boot('index.html');
assert.equal(old.nodes.get('hero-total').textContent, '전체 61문제', '시험 범위 필터와 미분류 유지');
assert.equal(progress.get('swegong-practice-v1'), original);
const historicalOrder = [1, 2, 3].flatMap((part) => old.context.globalThis[`QUESTIONS_PART_${part}`])
  .concat(old.context.globalThis.QUESTIONS_REPORTED).map((question) => question.id).reverse();
progress.set('swegong-practice-order-v1', JSON.stringify(historicalOrder));
const restoredOld = boot('index.html');
assert.equal(restoredOld.nodes.get('shuffle-button').textContent, '다시 섞기', '기존 94문항 섞기 순서에서 남은 문항 복원');
assert.equal(restoredOld.nodes.get('filter-count').textContent, '61문제');
console.log('소웨공 창작 UI: 객관식·T/F·빈칸, 단축키, 근거 PDF, 오답·전체 복습, 진도 분리·복원, 시험 범위 61문항 정상');
