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
      this.scrollTop = this.scrollLeft = 0;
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
    replaceChildren(...children) { this.children = [...children]; this.scrollTop = this.scrollLeft = 0; }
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
    querySelector: () => { throw new Error('답안은 현재 문제 카드에서만 읽어야 합니다'); },
    addEventListener: (type, callback) => (listeners[type] ||= []).push(callback),
    key: (key, target = null) => { for (const callback of listeners.keydown || []) callback({ key, preventDefault() {}, altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, target }); }
  };
  const context = { globalThis: {}, document, localStorage: storage, URL, Element: Node, HTMLInputElement: Node, console };
  vm.createContext(context);
  for (const file of [...html.matchAll(/<script src="([^"]+)"/g)].map((match) => match[1])) {
    if (file === 'theme.js') continue; // Theme controls have their own DOM test.
    vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  }
  return { document, nodes, modes, context };
}

const originalSwegong = progress.get('swegong-practice-v1');
let created = boot('swegong-created.html');
const questions = created.context.globalThis.QUESTIONS_FINAL_CREATED;
assert.equal(questions.length, 12);
const extras = ['A', 'B', 'C'].flatMap((part) => created.context.globalThis[`QUESTIONS_FINAL_EXTRA_${part}`]);
assert.equal(extras.length, 40);
const retained = created.context.globalThis.SWEGONG_CREATED_QUESTIONS_C;
assert.equal(retained.length, 8);
assert.ok(retained.every((question) => question.unit === 5), '기존 5장 문항만 유지');
assert.equal(created.nodes.get('hero-total').textContent, '전체 60문제');
assert.equal(created.nodes.get('filter-count').textContent, '60문제');
assert.equal(created.context.globalThis.SWEGONG_CREATED_QUESTIONS_A, undefined, '중간 창작 문항 미로드');
const createdList = created.nodes.get('question-list');
createdList.scrollTop = 230;
createdList.scrollLeft = 75;
created.document.key('d');
assert.equal(created.nodes.get('position-label').textContent, '문제 2 / 60', 'D로 다음 문제');
assert.equal(createdList.scrollTop, 230, '다음 문제에서 목록 세로 스크롤 유지');
assert.equal(createdList.scrollLeft, 75, '다음 문제에서 목록 가로 스크롤 유지');
created.document.key('A');
assert.equal(created.nodes.get('position-label').textContent, '문제 1 / 60', 'A로 이전 문제');
assert.equal(createdList.scrollTop, 230, '이전 문제에서 목록 스크롤 유지');
const first = [...questions].sort((a, b) => a.unit - b.unit || a.pdfPage - b.pdfPage || a.id.localeCompare(b.id))[0];
const targetIndex = created.nodes.get('question-list').children.findIndex((button) =>
  button.children[1].textContent === first.promptEn.replace(/\s+/g, ' ').slice(0, 52));
assert.ok(targetIndex >= 0, '새 기말 창작 문항 포함');
created.nodes.get('question-list').children[targetIndex].dispatch('click');
const incorrect = [0, 1, 2, 3].find((answer) => answer !== first.answer);
created.document.key(String(incorrect + 1));
created.document.key('Enter');
let record = JSON.parse(progress.get('swegong-created-practice-v1'))[first.id];
assert.equal(record.response, String(incorrect));
assert.equal(record.correct, false, '기말 창작 문제 오답 채점');
assert.equal(progress.get('swegong-practice-v1'), originalSwegong, '족보 진도 분리');
assert.ok(created.nodes.get('question-result').descendants().some((node) =>
  node.href && decodeURI(node.href).includes('자료/소웨공/') && node.href.includes(`#page=${first.pdfPage}`)), '기말 근거 PDF 링크');
assert.ok(!created.nodes.get('question-card').descendants().some((node) => node.className?.includes('result')), '결과는 문제 카드 밖에 표시');
assert.ok(fs.readFileSync('swegong-created.html', 'utf8').indexOf('id="study-footer"') < fs.readFileSync('swegong-created.html', 'utf8').indexOf('id="question-result"'), '이동 버튼 아래 결과 영역');
created.modes[1].dispatch('click');
created.nodes.get('retry-wrong-button').dispatch('click');
assert.equal(created.nodes.get('question-card').querySelector('input[name="answer"]:checked'), null, '오답 복습에서 이전 답 숨김');
created.document.key(String(first.answer + 1));
created.document.key('Enter');
record = JSON.parse(progress.get('swegong-created-practice-v1'))[first.id];
assert.equal(record.response, String(first.answer), '오답 복습 키보드 새 답 저장');
assert.equal(record.correct, true, '오답 복습 재채점');
created = boot('swegong-created.html');
assert.equal(created.nodes.get('hero-done').textContent, '1문제 풀이', '새로고침 후 창작 진도 복원');
created.nodes.get('retry-all-button').dispatch('click');
assert.equal(created.nodes.get('question-card').querySelector('input[name="answer"]:checked'), null, '전체 복습에서 이전 답 숨김');
created.modes[0].dispatch('click');
const retainedFirst = retained[0];
const retainedIndex = created.nodes.get('question-list').children.findIndex((button) =>
  button.children[1].textContent === retainedFirst.promptEn.replace(/\s+/g, ' ').slice(0, 52));
created.nodes.get('question-list').children[retainedIndex].dispatch('click');
created.document.key(String(retainedFirst.answer + 1));
created.document.key('Enter');
assert.equal(JSON.parse(progress.get('swegong-created-practice-v1'))[retainedFirst.id].correct, true, '유지한 5장 문항 채점');
assert.ok(created.nodes.get('question-result').descendants().some((node) =>
  decodeURI(node.href || '').endsWith('05-SW 설계 개요.pdf#page=5')), '교체된 5장 PDF 링크');
for (const type of ['boolean', 'blank']) {
  const question = extras.find((item) => item.type === type);
  const index = created.nodes.get('question-list').children.findIndex((button) =>
    button.children[1].textContent === question.promptEn.replace(/\s+/g, ' ').slice(0, 52));
  assert.ok(index >= 0, `${type}: 새 창작 문항 목록 포함`);
  created.nodes.get('question-list').children[index].dispatch('click');
  if (type === 'boolean') created.document.key(question.answer ? '1' : '2');
  else {
    const input = created.document.getElementById('answer-input');
    assert.equal(created.document.activeElement, input, '새 빈칸 입력 자동 초점');
    input.value = question.answer;
  }
  created.document.key('Enter');
  assert.equal(JSON.parse(progress.get('swegong-created-practice-v1'))[question.id].correct, true, `${type}: 새 문항 채점`);
}

progress.delete('swegong-exam-scope-v1');
const archiveBefore = JSON.parse(progress.get('swegong-practice-v1'));
archiveBefore['final-23-q20'] = { response: '3', correct: true };
archiveBefore['final-23-q13'] = { response: '2', correct: false };
progress.set('swegong-practice-v1', JSON.stringify(archiveBefore));
let archive = boot('index.html');
assert.equal(archive.nodes.get('exam-scope').value, 'final');
assert.equal(archive.nodes.get('hero-total').textContent, '전체 142문제');
const dedupeSearch = archive.nodes.get('search-input');
dedupeSearch.value = 'final-23-q66';
dedupeSearch.dispatch('input');
assert.equal(archive.nodes.get('filter-count').textContent, '0문제', '중복 Ca 문항은 일반 범위에서 제외');
dedupeSearch.value = 'p08-q01';
dedupeSearch.dispatch('input');
assert.equal(archive.nodes.get('filter-count').textContent, '1문제', '대표 Ca 문항은 일반 범위에 표시');
for (const id of ['p16-q01', 'p24-q02', 'p30-q01', 'p42-q06']) {
  dedupeSearch.value = id;
  dedupeSearch.dispatch('input');
  assert.equal(archive.nodes.get('filter-count').textContent, '1문제', `${id}: 수정된 5장 근거로 기말 복구`);
}
for (const id of ['p01-q02', 'final-23-q68', 'final-24b-dip-tf', 'final-reported-solid-code']) {
  dedupeSearch.value = id;
  dedupeSearch.dispatch('input');
  assert.equal(archive.nodes.get('filter-count').textContent, '0문제', `${id}: 중복 제외 복원`);
}
assert.equal(archive.context.globalThis.QUESTIONS_FINAL_CREATED, undefined, '창작 문항 족보 탭 미로드');
const scope = archive.nodes.get('exam-scope');
scope.value = 'final23';
scope.dispatch('change');
const numberedList = archive.nodes.get('question-list');
assert.equal(numberedList.children.length, 68);
assert.deepEqual(numberedList.children.map((row) => Number(row.children[0].textContent)), Array.from({ length: 68 }, (_, index) => index + 1), '2023년 족보 원본 번호 순서');
assert.equal(JSON.parse(progress.get('swegong-practice-v1'))['final-23-q20'].response, '4', '복원된 5번 보기로 기존 Factory Method 답안 이동');
assert.equal(JSON.parse(progress.get('swegong-practice-v1'))['final-23-q13'].correct, true, '이전 7/9 답안 정답으로 갱신');
const yearSearch = archive.nodes.get('search-input');
yearSearch.value = '2023 기말 57번';
yearSearch.dispatch('input');
assert.equal(numberedList.children.length, 1);
assert.equal(numberedList.children[0].children[0].textContent, '57');
archive.document.getElementById('answer-input').value = 'Low';
archive.document.key('Enter');
assert.equal(JSON.parse(progress.get('swegong-practice-v1'))['final-23-q57'].correct, true);
yearSearch.value = '2023 기말 20번';
yearSearch.dispatch('input');
const q20Card = archive.nodes.get('question-card');
q20Card.descendants().find((node) => node.tagName === 'BUTTON' && node.textContent === '다시 풀기').dispatch('click');
archive.document.key('5');
archive.document.key('Enter');
assert.equal(JSON.parse(progress.get('swegong-practice-v1'))['final-23-q20'].response, '4', '원본 5번 보기를 단축키로 제출');
scope.value = 'final';
scope.dispatch('change');
const examQuestion = archive.context.globalThis.QUESTIONS_FINAL_NEW_24B.find((question) => question.id === 'final-24b-ieee29119');
const archiveSearch = archive.nodes.get('search-input');
archiveSearch.value = examQuestion.promptEn;
archiveSearch.dispatch('input');
const examLink = archive.nodes.get('question-card').descendants().find((node) => node.href && decodeURI(node.href).includes(examQuestion.sourcePdf));
assert.ok(examLink?.href.endsWith(`#page=${examQuestion.sourcePage}`), '새 족보 PDF 원본 페이지 링크');
const unmatched = archive.context.globalThis.QUESTIONS_FINAL_UNMAPPED[0];
archiveSearch.value = unmatched.promptEn;
archiveSearch.dispatch('input');
const unmatchedInput = archive.document.getElementById('answer-input');
unmatchedInput.value = unmatched.answer;
archive.document.key('Enter');
assert.equal(JSON.parse(progress.get('swegong-practice-v1'))[unmatched.id].correct, true, '강의자료 미확인 족보 문항 자동채점');
assert.ok(archive.nodes.get('question-result').descendants().some((node) => node.textContent === '제공된 강의자료에서 확인되지 않음'), '미확인 강의자료 표기');
archiveSearch.value = '';
archiveSearch.dispatch('input');
const recoveredDiagram = archive.context.globalThis.QUESTIONS_PART_1.find((question) => question.id === 'p08-q01');
archiveSearch.value = recoveredDiagram.promptEn;
archiveSearch.dispatch('input');
assert.ok(archive.nodes.get('question-card').descendants().some((node) => node.src?.endsWith('page-08-question-full.png')), '전체 P3 풀이용 도표');
assert.ok(archive.nodes.get('question-card').descendants().some((node) => node.href?.endsWith('#page=12')), '전체 P3 원본 PDF 링크');
archive.document.getElementById('answer-input').value = '6';
archive.document.key('Enter');
assert.equal(JSON.parse(progress.get('swegong-practice-v1'))[recoveredDiagram.id].correct, true, 'P3 구심 결합도 자동채점');
const efferent = archive.context.globalThis.QUESTIONS_FINAL_NEW_24.find((question) => question.id === 'final-24-q35');
archiveSearch.value = efferent.promptEn;
archiveSearch.dispatch('input');
const efferentDiagram = archive.nodes.get('question-card').descendants().find((node) => node.src === recoveredDiagram.image);
assert.ok(efferentDiagram?.alt.includes('9쪽'), 'P3 원심 결합도 전체 도표와 족보 쪽수');
archive.document.getElementById('answer-input').value = '2';
archive.document.key('Enter');
assert.equal(JSON.parse(progress.get('swegong-practice-v1'))[efferent.id].correct, true, 'P3 원심 결합도는 별도 문항으로 자동채점');
archiveSearch.value = '';
archiveSearch.dispatch('input');
archive.nodes.get('exam-scope').value = 'mid';
archive.nodes.get('exam-scope').dispatch('change');
assert.equal(archive.nodes.get('hero-total').textContent, '전체 58문제');
archive.nodes.get('exam-scope').value = 'all';
archive.nodes.get('exam-scope').dispatch('change');
archive = boot('index.html');
assert.equal(archive.nodes.get('exam-scope').value, 'all', '족보 범위 선택 복원');
assert.equal(archive.nodes.get('hero-total').textContent, '전체 177문제');
assert.deepEqual(JSON.parse(progress.get('swegong-practice-v1'))['p30-q02'], JSON.parse(originalSwegong)['p30-q02'], '범위 전환 뒤 기존 족보 답안 보존');
const archiveQuestions = [1, 2, 3].flatMap((part) => archive.context.globalThis[`QUESTIONS_PART_${part}`])
  .concat(archive.context.globalThis.QUESTIONS_REPORTED);
const blankQuestion = archiveQuestions.find((question) => question.type === 'blank' &&
  archive.nodes.get('question-list').children.some((button, index, list) => index > 0 && index < list.length - 1 &&
    button.children[1].textContent === (question.promptEn || question.prompt).replace(/\s+/g, ' ').slice(0, 52)));
assert.ok(blankQuestion, '방향키 검사에 사용할 빈칸 문제');
const blankIndex = archive.nodes.get('question-list').children.findIndex((button) =>
  button.children[1].textContent === (blankQuestion.promptEn || blankQuestion.prompt).replace(/\s+/g, ' ').slice(0, 52));
archive.nodes.get('question-list').children[blankIndex].dispatch('click');
let blankInput = archive.document.getElementById('answer-input');
assert.equal(archive.document.activeElement, blankInput, '빈칸 입력 자동 초점');
archive.document.key('ArrowRight', blankInput);
assert.equal(archive.nodes.get('position-label').textContent, `문제 ${blankIndex + 2} / ${archive.nodes.get('question-list').children.length}`, '빈 입력에서 오른쪽 이동');
archive.document.key('ArrowLeft');
assert.equal(archive.nodes.get('position-label').textContent, `문제 ${blankIndex + 1} / ${archive.nodes.get('question-list').children.length}`);
blankInput = archive.document.getElementById('answer-input');
blankInput.value = 'draft';
archive.document.key('ArrowRight', blankInput);
archive.document.key('d', blankInput);
assert.equal(archive.nodes.get('position-label').textContent, `문제 ${blankIndex + 1} / ${archive.nodes.get('question-list').children.length}`, '답 입력 중 방향키와 D는 입력란에 남음');
blankInput.value = '   ';
archive.document.key('ArrowLeft', blankInput);
assert.equal(archive.nodes.get('position-label').textContent, `문제 ${blankIndex} / ${archive.nodes.get('question-list').children.length}`, '공백만 있는 입력에서 왼쪽 이동');

const writing = fs.readFileSync('gongjakbal.html', 'utf8');
for (const type of ['choice', 'tf', 'short']) {
  assert.ok(writing.includes(`src="gongjakbal-${type}-questions.js"`), '공작발 기말 문항 세트 연결');
}
for (const html of ['index.html', 'swegong-created.html', 'gongjakbal.html']) {
  const page = fs.readFileSync(html, 'utf8');
  for (const removed of ['gongjakbal2.html', 'gongjakbal3.html', 'swegong-created2.html']) {
    assert.ok(!page.includes(removed), `${html}: 삭제 탭 링크 잔존`);
  }
}
console.log('소웨공 기말 창작 60문항·족보 범위·진도 분리·복습·T/F·빈칸·PDF 링크 정상');
