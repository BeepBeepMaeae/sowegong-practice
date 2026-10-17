import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const context = { globalThis: {} };
vm.createContext(context);
for (const part of ['a', 'b', 'c']) {
  const file = `gongjakbal2-questions-${part}.js`;
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
}
vm.runInContext(fs.readFileSync('gongjakbal-scoring.js', 'utf8'), context, { filename: 'gongjakbal-scoring.js' });
const questions = ['A', 'B', 'C'].flatMap((part) => context.globalThis[`GONGJAKBAL2_QUESTIONS_${part}`] || []);
const errors = [];
const ranges = { 1: [2, 6], 2: [7, 28], 3: [29, 68], 4: [69, 98], 5: [99, 122], 6: [123, 172] };
const expected = { 1: 8, 2: 16, 3: 24, 4: 18, 5: 14, 6: 20 };
const ids = new Set();
const prompts = new Set();
const reported = new Set();
const normalize = (value) => String(value).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

if (questions.length !== 100) errors.push(`총 문항 ${questions.length}개 (필요: 100개)`);
for (const unit of Object.keys(expected)) {
  const count = questions.filter((question) => question.unit === Number(unit)).length;
  if (count !== expected[unit]) errors.push(`${unit}단원 ${count}개 (필요: ${expected[unit]}개)`);
}
for (const question of questions) {
  if (!question || typeof question !== 'object') { errors.push('문항 객체 오류'); continue; }
  const label = question.id || 'ID 없음';
  if (ids.has(label)) errors.push(`${label}: 중복 ID`);
  ids.add(label);
  if (!Number.isInteger(question.unit) || !ranges[question.unit]) errors.push(`${label}: 단원 오류`);
  if (!Number.isInteger(question.page) || !ranges[question.unit] || question.page < ranges[question.unit][0] || question.page > ranges[question.unit][1]) errors.push(`${label}: 근거 PDF 페이지 범위 오류`);
  if (!new RegExp(`^gjb2-${question.unit}-\\d{2}$`).test(label)) errors.push(`${label}: ID 형식 오류`);
  for (const field of ['topic', 'prompt', 'explanation']) {
    if (typeof question[field] !== 'string' || !question[field].trim()) errors.push(`${label}: ${field} 누락`);
  }
  const promptKey = normalize(question.prompt);
  if (prompts.has(promptKey)) errors.push(`${label}: 중복 질문`);
  prompts.add(promptKey);
  if (question.reportedExample !== undefined) {
    if (!Number.isInteger(question.reportedExample) || question.reportedExample < 1 || question.reportedExample > 20 || reported.has(question.reportedExample)) errors.push(`${label}: 제보 예시 번호 오류·중복`);
    reported.add(question.reportedExample);
  }
  if (/가장\s*(?:적절|정확|타당|직접|옳)|하나만|한\s*가지만|모두\s*고르/.test(question.prompt || '')) errors.push(`${label}: 질문에 정답 개수 암시`);
  if (!Array.isArray(question.options) || question.options.length !== 4 || question.options.some((option) => typeof option !== 'string' || !option.trim())) {
    errors.push(`${label}: 보기 4개 누락`);
  } else if (new Set(question.options.map(normalize)).size !== 4) errors.push(`${label}: 중복 보기`);
  if (!Array.isArray(question.correct) || question.correct.length < 1 || question.correct.length > 3 ||
      new Set(question.correct).size !== question.correct.length || question.correct.some((index) => !Number.isInteger(index) || index < 0 || index > 3)) errors.push(`${label}: 정답 인덱스 오류`);
  if (!Array.isArray(question.optionExplanations) || question.optionExplanations.length !== 4 ||
      question.optionExplanations.some((reason) => typeof reason !== 'string' || reason.trim().length < 8)) errors.push(`${label}: 보기별 해설 누락/과소`);
}
for (const unit of Object.keys(expected)) {
  for (let number = 1; number <= expected[unit]; number++) {
    const id = `gjb2-${unit}-${String(number).padStart(2, '0')}`;
    if (!ids.has(id)) errors.push(`${id}: 빠진 문항 번호`);
  }
}
for (let number = 1; number <= 20; number++) if (!reported.has(number)) errors.push(`사진 제보 예시 ${number}번 누락`);
const originalContext = { globalThis: {} };
vm.createContext(originalContext);
for (const part of ['a', 'b', 'c']) vm.runInContext(fs.readFileSync(`gongjakbal-questions-${part}.js`, 'utf8'), originalContext);
const originalPrompts = new Set(['A', 'B', 'C'].flatMap((part) => originalContext.globalThis[`GONGJAKBAL_QUESTIONS_${part}`]).map((question) => normalize(question.prompt)));
for (const question of questions) if (!question.reportedExample && originalPrompts.has(normalize(question.prompt))) errors.push(`${question.id}: 기존 문제 문장 재사용`);
const originalOptions = new Set(['A', 'B', 'C'].flatMap((part) => originalContext.globalThis[`GONGJAKBAL_QUESTIONS_${part}`]).map((question) => question.options.map(normalize).sort().join('|')));
for (const question of questions) if (!question.reportedExample && originalOptions.has(question.options.map(normalize).sort().join('|'))) errors.push(`${question.id}: 기존 보기 묶음 재사용`);
const score = context.globalThis.GONGJAKBAL_SCORING.score;
for (const [answer, selected, expectedScore] of [
  [[0, 2], [0, 2], 100],
  [[0, 2], [0], 50],
  [[0, 2], [0, 1], 0],
  [[0, 2], [0, 1, 2], 50],
  [[0, 2], [], 0],
  [[1], [1], 100],
  [[1], [0], 0]
]) {
  try { assert.equal(score(answer, selected), expectedScore); }
  catch { errors.push(`연습 점수 계산 오류: 정답 ${answer}, 선택 ${selected}`); }
}
const pdf = path.resolve('..', '공작발', '07_REVIEW(A).pdf');
if (!fs.existsSync(pdf)) errors.push(`원본 PDF 파일 누락: ${pdf}`);
const html = fs.readFileSync('gongjakbal2.html', 'utf8');
for (const file of ['gongjakbal2-questions-a.js', 'gongjakbal2-questions-b.js', 'gongjakbal2-questions-c.js', 'gongjakbal-scoring.js', 'gongjakbal-app.js']) {
  if (!html.includes(`src="${file}"`)) errors.push(`HTML 스크립트 연결 누락: ${file}`);
}
for (const file of ['gongjakbal-app.js', 'gongjakbal-scoring.js']) {
  new vm.Script(fs.readFileSync(file, 'utf8'), { filename: file });
}
for (const file of ['index.html', 'gongjakbal.html', 'gongjakbal2.html', 'swegong-created.html']) {
  const markup = fs.readFileSync(file, 'utf8');
  for (const tab of ['index.html', 'gongjakbal.html', 'gongjakbal2.html', 'swegong-created.html']) {
    if (!markup.includes(`href="${tab}"`)) errors.push(`${file}: ${tab} 탭 누락`);
  }
}
const firstPosition = [0, 0, 0, 0];
for (const question of questions) for (const index of question.correct || []) firstPosition[index]++;
console.log(`공작발2 ${questions.length}문항; 단원별 ${Object.keys(expected).map((unit) => `${unit}단원 ${questions.filter((question) => question.unit === Number(unit)).length}`).join(', ')}`);
console.log(`단일 정답 ${questions.filter((question) => question.correct?.length === 1).length}, 복수 정답 ${questions.filter((question) => question.correct?.length > 1).length}; 정답 위치별 포함 횟수 ${firstPosition.join('/')}`);
console.log(`사진 제보 기반 재구성 ${reported.size}개; 기존 문제 문장 중복 검사`);
console.log('연습 점수: 완전 정답·부분 정답·오선택·미선택 검사');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('문항 구조·중복·근거 페이지 범위·로컬 PDF 경로·채점 규칙 정상');
}

