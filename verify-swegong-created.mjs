import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const context = { globalThis: {} };
vm.createContext(context);
for (const file of [
  'swegong-created-questions-a.js', 'swegong-created-questions-b.js',
  'swegong-created-questions-c.js', 'swegong-created-sources.js'
]) vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });

const questions = ['A', 'B', 'C'].flatMap((part) => context.globalThis[`SWEGONG_CREATED_QUESTIONS_${part}`]);
const sources = context.globalThis.SWEGONG_CREATED_SOURCES;
const counts = [0, 8, 11, 15, 18, 8];
const types = { choice: 48, boolean: 8, blank: 4 };
const norm = (value) => String(value).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const ids = new Set();
const prompts = new Set();
const answerPositions = [0, 0, 0, 0];
const lectureFolder = path.resolve('..', '..', '수업 자료', '소프트웨어공학설계');

assert.equal(questions.length, 60);
for (const [lecture, source] of Object.entries(sources)) {
  assert.match(lecture, /^0[1-5]$/);
  assert.ok(fs.existsSync(path.join(lectureFolder, source.file)), `${source.file} 없음`);
  assert.ok(Number.isInteger(source.pages) && source.pages > 0);
}
for (const question of questions) {
  assert.ok(!ids.has(question.id), `${question.id}: ID 중복`);
  ids.add(question.id);
  assert.match(question.id, /^created-0[1-5]-\d{2}$/);
  assert.equal(question.lecture, String(question.unit).padStart(2, '0'), `${question.id}: 단원 불일치`);
  assert.ok(sources[question.lecture], `${question.id}: 근거 PDF 없음`);
  assert.ok(Number.isInteger(question.pdfPage) && question.pdfPage >= 1 && question.pdfPage <= sources[question.lecture].pages, `${question.id}: PDF 페이지 범위 오류`);
  assert.ok(question.slidePage === null || Number.isInteger(question.slidePage) && question.slidePage >= 1, `${question.id}: 슬라이드 번호 오류`);
  for (const key of ['topic', 'promptEn', 'prompt', 'explanation', 'source']) assert.ok(question[key], `${question.id}: ${key} 누락`);
  assert.equal(question.source, '강의자료 기반 창작 문제');
  assert.ok(question.explanation.length >= 35, `${question.id}: 해설 부족`);
  const prompt = norm(question.promptEn);
  assert.ok(!prompts.has(prompt), `${question.id}: 문제 중복`);
  prompts.add(prompt);
  if (question.type === 'choice') {
    assert.equal(question.optionsEn?.length, 4, `${question.id}: 영어 보기 4개 필요`);
    assert.equal(question.optionsKo?.length, 4, `${question.id}: 한국어 보기 4개 필요`);
    assert.ok(question.optionsEn.every(Boolean) && question.optionsKo.every(Boolean));
    assert.equal(new Set(question.optionsEn.map(norm)).size, 4, `${question.id}: 보기 중복`);
    assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4, `${question.id}: 정답 범위 오류`);
    answerPositions[question.answer]++;
  } else if (question.type === 'boolean') {
    assert.equal(typeof question.answer, 'boolean', `${question.id}: T/F 정답 오류`);
  } else if (question.type === 'blank') {
    assert.equal(typeof question.answer, 'string', `${question.id}: 빈칸 정답 오류`);
    assert.ok(question.answer.trim() && Array.isArray(question.aliases) && question.aliases.length, `${question.id}: 허용 표현 누락`);
  } else throw new Error(`${question.id}: 알 수 없는 유형`);
}
for (let unit = 1; unit <= 5; unit++) assert.equal(questions.filter((question) => question.unit === unit).length, counts[unit], `${unit}장 문항 수 오류`);
for (const [type, count] of Object.entries(types)) assert.equal(questions.filter((question) => question.type === type).length, count, `${type} 문항 수 오류`);
assert.ok(Math.max(...answerPositions) - Math.min(...answerPositions) <= 6, '정답 위치 쏠림');

const oldPages = ['index.html', 'gongjakbal.html', 'swegong-created.html'];
for (const file of oldPages) {
  const html = fs.readFileSync(file, 'utf8');
  for (const target of oldPages) assert.ok(html.includes(`href="${target}"`), `${file}: ${target} 탭 누락`);
}
console.log(`창작 문제 ${questions.length}개; 단원 8/11/15/18/8, 객관식 48·T/F 8·빈칸 4`);
console.log(`정답 위치 ${answerPositions.join('/')}, 근거 PDF·페이지·한영 문항·보기 정상`);
