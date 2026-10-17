import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('gongjakbal2.html', 'utf8');
const scripts = ['gongjakbal2-questions-a.js', 'gongjakbal2-questions-b.js', 'gongjakbal2-questions-c.js', 'gongjakbal-scoring.js', 'gongjakbal-app.js'];
const values = new Map();
values.set('swegong-practice-v1', JSON.stringify({ 'p01-q01': { response: 'true', correct: true } }));
const originalSwegongProgress = values.get('swegong-practice-v1');
values.set('gongjakbal-practice-v1', JSON.stringify({ 'gjb-1-01': { response: [0], correct: true } }));
const originalGongjakbalProgress = values.get('gongjakbal-practice-v1');
const storage = {
  getItem: (key) => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, String(value)),
  removeItem: (key) => values.delete(key)
};

class Node {
  constructor(tag = 'div') {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.listeners = {};
    this.dataset = {};
    this.style = {};
    this.value = '';
    this.checked = false;
    this.hidden = false;
    this.disabled = false;
    this.textContent = '';
    this.className = '';
    this.classList = { toggle: (name, enabled) => {
      const names = new Set(this.className.split(/\s+/).filter(Boolean));
      if (enabled) names.add(name); else names.delete(name);
      this.className = [...names].join(' ');
    } };
  }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children = [...children]; }
  addEventListener(type, callback) { (this.listeners[type] ||= []).push(callback); }
  dispatch(type, event = {}) { for (const callback of this.listeners[type] || []) callback({ target: this, preventDefault() {}, ...event }); }
  setAttribute(name, value) { this[name] = value; }
  scrollIntoView() {}
  matches(selector) { return this.tagName === 'INPUT' && selector.includes('input[type="search"]') && this.type === 'search'; }
  descendants() { return this.children.flatMap((child) => [child, ...child.descendants()]); }
  querySelectorAll(selector) {
    const inputs = this.descendants().filter((node) => node.tagName === 'INPUT' && node.name === 'option');
    if (selector === 'input[name="option"]:checked') return inputs.filter((input) => input.checked);
    return inputs;
  }
  querySelector(selector) {
    const match = selector.match(/value="(\d)"/);
    return this.querySelectorAll('input[name="option"]').find((node) => node.value === match?.[1]) || null;
  }
}

function boot() {
  const ids = [...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]);
  const nodes = new Map(ids.map((id) => [id, new Node()]));
  const modeNodes = ['all', 'wrong', 'unanswered'].map((mode) => {
    const node = new Node('button');
    node.dataset.mode = mode;
    return node;
  });
  const document = {
    activeElement: null,
    createElement: (tag) => new Node(tag),
    getElementById: (id) => nodes.get(id),
    querySelectorAll: (selector) => selector === '[data-mode]' ? modeNodes : [],
    listeners: {},
    addEventListener(type, callback) { (this.listeners[type] ||= []).push(callback); },
    key(key) { for (const callback of this.listeners.keydown || []) callback({ key, preventDefault() {}, altKey: false, ctrlKey: false, metaKey: false, isComposing: false }); }
  };
  const context = { globalThis: {}, document, localStorage: storage, console };
  vm.createContext(context);
  for (const file of scripts) vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  return { context, document, nodes, modes: modeNodes };
}

let ui = boot();
const questions = ['A', 'B', 'C'].flatMap((part) => ui.context.globalThis[`GONGJAKBAL2_QUESTIONS_${part}`]);
assert.equal(questions.length, 100);
assert.equal(ui.nodes.get('hero-total').textContent, '전체 100문제');
const first = questions[0];
assert.equal(first.reportedExample, 1);
assert.equal(ui.nodes.get('question-card').descendants().some((node) => node.textContent === '수강생 제보 기반 재구성'), true, '사진 제보 문항 구분');
assert.equal(ui.nodes.get('question-card').descendants().some((node) => node.href?.includes('07_REVIEW(A).pdf')), false, '채점 전 PDF 링크 숨김');
const firstInput = ui.nodes.get('question-card').querySelector(`input[name="option"][value="${first.correct[0]}"]`);
assert.equal(firstInput.checked, false);
ui.document.key(String(first.correct[0] + 1));
assert.equal(firstInput.checked, true, '숫자 단축키는 보기를 켠다');
ui.document.key(String(first.correct[0] + 1));
assert.equal(firstInput.checked, false, '숫자 단축키는 보기를 끈다');
const wrongIndex = [0, 1, 2, 3].find((index) => !first.correct.includes(index));
ui.document.key(String(wrongIndex + 1));
ui.document.key('Enter');
let saved = JSON.parse(values.get('gongjakbal2-practice-v1'));
assert.equal(saved[first.id].score, 0, '오답 보기만 선택하면 0점');
assert.equal(saved[first.id].correct, false);
assert.equal(values.get('swegong-practice-v1'), originalSwegongProgress, '소웨공 진도를 변경하지 않는다');
assert.equal(values.get('gongjakbal-practice-v1'), originalGongjakbalProgress, '기존 공작발 진도를 변경하지 않는다');
const source = ui.nodes.get('question-card').descendants().find((node) => node.href?.includes('07_REVIEW(A).pdf'));
assert.equal(source?.href, `../공작발/07_REVIEW(A).pdf#page=${first.page}`, '답 제출 뒤 근거 PDF 링크');

ui.modes[1].dispatch('click');
assert.equal(ui.nodes.get('filter-count').textContent, '1문제');
ui.nodes.get('retry-wrong-button').dispatch('click');
assert.equal(ui.nodes.get('question-card').querySelectorAll('input[name="option"]:checked').length, 0);
assert.equal(ui.nodes.get('question-card').descendants().some((node) => node.href?.includes('07_REVIEW(A).pdf')), false, '복습 제출 전 이전 해설 숨김');
for (const index of first.correct) ui.document.key(String(index + 1));
ui.document.key('Enter');
saved = JSON.parse(values.get('gongjakbal2-practice-v1'));
assert.equal(saved[first.id].score, 100, '오답 복습 뒤 완전 정답으로 갱신');
assert.equal(saved[first.id].correct, true);

ui = boot();
assert.equal(ui.nodes.get('hero-done').textContent, '1문제 풀이', '새로고침 뒤 진도 복원');
assert.match(ui.nodes.get('session-progress').textContent, /복습 1 \/ 1/, '복습 위치 복원');
ui.modes[1].dispatch('click');
assert.equal(ui.nodes.get('filter-count').textContent, '0문제', '정답으로 고친 문항은 오답 목록에서 제외');
ui.modes[0].dispatch('click');
ui.document.key('ArrowRight');
assert.equal(ui.nodes.get('position-label').textContent, '문제 2 / 100', '오른쪽 방향키로 이동');
ui.document.key('ArrowLeft');
assert.equal(ui.nodes.get('position-label').textContent, '문제 1 / 100', '왼쪽 방향키로 이동');
ui.nodes.get('shuffle-button').dispatch('click');
assert.equal(JSON.parse(values.get('gongjakbal2-practice-order-v1')).length, 100, '셔플 순서 저장');
ui.nodes.get('retry-all-button').dispatch('click');
assert.equal(JSON.parse(values.get('gongjakbal2-practice-retry-v1')).ids.length, 100, '전체 다시 풀기 100문항');
ui = boot();
assert.match(ui.nodes.get('session-progress').textContent, /전체 복습 0 \/ 100/, '전체 복습 새로고침 복원');
ui.modes[0].dispatch('click');
ui.nodes.get('topic-filter').value = '2';
ui.nodes.get('topic-filter').dispatch('change');
assert.equal(ui.nodes.get('filter-count').textContent, '16문제', '단원 필터');
ui.nodes.get('search-input').value = questions.find((question) => question.unit === 2).prompt;
ui.nodes.get('search-input').dispatch('input');
assert.equal(ui.nodes.get('filter-count').textContent, '1문제', '문장 검색');
console.log('공작발2 UI 상태: 숫자 토글, Enter 제출, 오답·전체 복습과 이전 답 숨김, 재채점, PDF 링크, 진도 분리, 단원·검색, 방향키, 셔플, 재시작 복원 정상');

