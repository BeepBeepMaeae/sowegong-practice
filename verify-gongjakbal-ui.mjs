import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('gongjakbal.html', 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((match) => match[1]).filter((file) => file !== 'theme.js');
const values = new Map();
values.set('swegong-practice-v1', JSON.stringify({ 'p01-q01': { response: 'true', correct: true } }));
values.set('gongjakbal-practice-v1', JSON.stringify({ 'gjb-1-01': { response: [0], correct: true } }));
values.set('gongjakbal-final-practice-v1', JSON.stringify({ 'gjb-final-08-01': { response: [0], correct: true } }));
const originalSwegongProgress = values.get('swegong-practice-v1');
const originalMidtermProgress = values.get('gongjakbal-practice-v1');
const originalFinalProgress = values.get('gongjakbal-final-practice-v1');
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
    this.scrollTop = this.scrollLeft = 0;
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
  replaceChildren(...children) { this.children = [...children]; this.scrollTop = this.scrollLeft = 0; }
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
    if (selector === '#answer-input') return this.descendants().find((node) => node.id === 'answer-input') || null;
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
    baseURI: 'file:///C:/Users/student/Desktop/족보/소웨공/gongjakbal.html',
    activeElement: null,
    createElement: (tag) => {
      const node = new Node(tag);
      node.focus = () => { document.activeElement = node; };
      node.click = () => {
        if (node.type === 'radio') {
          for (const input of nodes.get('question-card').querySelectorAll('input[name="option"]')) input.checked = input === node;
        }
        node.dispatch('click');
      };
      return node;
    },
    getElementById: (id) => nodes.get(id),
    querySelectorAll: (selector) => selector === '[data-mode]' ? modeNodes : [],
    listeners: {},
    addEventListener(type, callback) { (this.listeners[type] ||= []).push(callback); },
    key(key) { for (const callback of this.listeners.keydown || []) callback({ key, preventDefault() {}, altKey: false, ctrlKey: false, metaKey: false, isComposing: false }); }
  };
  const context = { globalThis: {}, document, localStorage: storage, URL, console };
  vm.createContext(context);
  for (const file of scripts) vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  return { context, document, nodes, modes: modeNodes };
}

let ui = boot();
const questions = ['CHOICE', 'TF', 'SHORT'].flatMap((type) => ui.context.globalThis[`GONGJAKBAL_${type}_QUESTIONS`]);
assert.equal(questions.length, 100);
assert.equal(ui.nodes.get('hero-total').textContent, '전체 100문제');
const first = questions[0];
const firstInput = ui.nodes.get('question-card').querySelector(`input[name="option"][value="${first.correct[0]}"]`);
assert.equal(firstInput.checked, false);
ui.document.key(String(first.correct[0] + 1));
assert.equal(firstInput.checked, true, '숫자 단축키는 보기를 켠다');
ui.document.key(String(first.correct[0] + 1));
assert.equal(firstInput.checked, false, '숫자 단축키는 보기를 끈다');
const wrongIndex = [0, 1, 2, 3].find((index) => !first.correct.includes(index));
ui.document.key(String(wrongIndex + 1));
ui.document.key('Enter');
let saved = JSON.parse(values.get('gongjakbal-review-practice-v1'));
assert.equal(saved[first.id].score, 0, '오답 보기만 선택하면 0점');
assert.equal(saved[first.id].correct, false);
assert.equal(values.get('swegong-practice-v1'), originalSwegongProgress, '소웨공 진도를 변경하지 않는다');
assert.equal(values.get('gongjakbal-practice-v1'), originalMidtermProgress, '기존 중간 답안은 기말 진도와 분리');
assert.equal(values.get('gongjakbal-final-practice-v1'), originalFinalProgress, '이전 강의자료 기반 답안은 리뷰 진도와 분리');
const source = ui.nodes.get('question-result').descendants().find((node) => node.href && decodeURI(node.href).includes('자료/공작발/'));
assert.ok(source?.href.endsWith(`#page=${first.page}`), '답 제출 뒤 근거 PDF 링크');
assert.ok(decodeURI(source.href).includes(ui.context.globalThis.GONGJAKBAL_FINAL_SOURCES[first.unit].file), '단원에 맞는 PDF 파일');
assert.ok(!ui.nodes.get('question-card').descendants().some((node) => node.className?.includes('result')), '결과는 문제 카드 밖에 표시');
assert.ok(html.indexOf('id="study-footer"') < html.indexOf('id="question-result"'), '이동 버튼 아래 결과 영역');

ui.modes[1].dispatch('click');
assert.equal(ui.nodes.get('filter-count').textContent, '1문제');
ui.nodes.get('retry-wrong-button').dispatch('click');
assert.equal(ui.nodes.get('question-card').querySelectorAll('input[name="option"]:checked').length, 0);
assert.equal(ui.nodes.get('question-result').descendants().some((node) => node.href && decodeURI(node.href).includes('자료/공작발/')), false, '복습 제출 전 이전 해설 숨김');
for (const index of first.correct) ui.document.key(String(index + 1));
ui.document.key('Enter');
saved = JSON.parse(values.get('gongjakbal-review-practice-v1'));
assert.equal(saved[first.id].score, 100, '오답 복습 뒤 완전 정답으로 갱신');
assert.equal(saved[first.id].correct, true);

ui = boot();
assert.equal(ui.nodes.get('hero-done').textContent, '1문제 풀이', '새로고침 뒤 진도 복원');
assert.match(ui.nodes.get('session-progress').textContent, /복습 1 \/ 1/, '복습 위치 복원');
ui.modes[1].dispatch('click');
assert.equal(ui.nodes.get('filter-count').textContent, '0문제', '정답으로 고친 문항은 오답 목록에서 제외');
ui.modes[0].dispatch('click');
const gongjakbalList = ui.nodes.get('question-list');
gongjakbalList.scrollTop = 190;
gongjakbalList.scrollLeft = 60;
ui.document.key('ArrowRight');
assert.equal(ui.nodes.get('position-label').textContent, '문제 2 / 100', '오른쪽 방향키로 이동');
assert.equal(gongjakbalList.scrollTop, 190, '다음 문제에서 목록 세로 스크롤 유지');
assert.equal(gongjakbalList.scrollLeft, 60, '다음 문제에서 목록 가로 스크롤 유지');
ui.document.key('ArrowLeft');
assert.equal(ui.nodes.get('position-label').textContent, '문제 1 / 100', '왼쪽 방향키로 이동');
assert.equal(gongjakbalList.scrollTop, 190, '이전 문제에서 목록 스크롤 유지');
ui.document.key('d');
assert.equal(ui.nodes.get('position-label').textContent, '문제 2 / 100', 'D로 이동');
ui.document.key('A');
assert.equal(ui.nodes.get('position-label').textContent, '문제 1 / 100', 'A로 이동');
ui.nodes.get('shuffle-button').dispatch('click');
assert.equal(JSON.parse(values.get('gongjakbal-review-practice-order-v1')).length, 100, '셔플 순서 저장');
ui.nodes.get('retry-all-button').dispatch('click');
assert.equal(JSON.parse(values.get('gongjakbal-review-practice-retry-v1')).ids.length, 100, '전체 다시 풀기 100문항');
ui = boot();
assert.match(ui.nodes.get('session-progress').textContent, /전체 복습 0 \/ 100/, '전체 복습 새로고침 복원');
ui.modes[0].dispatch('click');
ui.nodes.get('topic-filter').value = '5';
ui.nodes.get('topic-filter').dispatch('change');
assert.equal(ui.nodes.get('filter-count').textContent, `${questions.filter((question) => question.unit === 5).length}문제`, '리뷰 페이지 필터');
ui.nodes.get('search-input').value = questions.find((question) => question.unit === 5).prompt;
ui.nodes.get('search-input').dispatch('input');
assert.equal(ui.nodes.get('filter-count').textContent, '1문제', '문장 검색');
const tf = questions.find((question) => question.type === 'tf' && question.unit === 5);
ui.nodes.get('search-input').value = tf.prompt;
ui.nodes.get('search-input').dispatch('input');
ui.document.key(String(2 - tf.correct[0]));
ui.document.key(String(tf.correct[0] + 1));
assert.equal(ui.nodes.get('question-card').querySelectorAll('input[name="option"]:checked').length, 1, 'T/F 라디오 선택 교체');
ui.document.key('Enter');
assert.equal(JSON.parse(values.get('gongjakbal-review-practice-v1'))[tf.id].correct, true, 'T/F 키보드 채점');

const blank = questions.find((question) => question.type === 'blank' && question.answer === 'H');
ui.nodes.get('topic-filter').value = '20';
ui.nodes.get('topic-filter').dispatch('change');
ui.nodes.get('search-input').value = blank.prompt;
ui.nodes.get('search-input').dispatch('input');
const blankInput = ui.nodes.get('question-card').querySelector('#answer-input');
blankInput.focus();
blankInput.value = 'h';
ui.document.key('Enter');
assert.equal(JSON.parse(values.get('gongjakbal-review-practice-v1'))[blank.id].correct, false, 'LaTeX 대소문자 구분');
assert.ok(ui.nodes.get('question-result').descendants().some((node) => node.href?.endsWith('/latex.txt')), 'LaTeX 실습 자료 링크');
ui.nodes.get('question-card').descendants().find((node) => node.textContent === '이 문제 다시 풀기').dispatch('click');
const retryInput = ui.nodes.get('question-card').querySelector('#answer-input');
assert.equal(retryInput.value, '', '주관식 복습은 이전 답 숨김');
assert.equal(ui.document.activeElement, retryInput);
retryInput.value = '[H]';
ui.document.key('Enter');
assert.equal(JSON.parse(values.get('gongjakbal-review-practice-v1'))[blank.id].correct, true, 'LaTeX 허용 답안 채점');
console.log('공작발 전체 리뷰 UI: 숫자 토글·Enter·A/D·오답/전체 복습·PDF 링크·진도 분리·검색·셔플·복원 정상');
