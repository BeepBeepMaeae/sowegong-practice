import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const context = { globalThis: {} };
vm.createContext(context);
for (const file of [
  'questions-part1.js', 'questions-part2.js', 'questions-part3.js', 'questions-reported.js',
  'questions-final-reported.js', 'questions-final-new-23.js', 'questions-final-23-add-a.js',
  'questions-final-23-add-b.js', 'questions-final-23-add-c.js', 'questions-final-new-24.js',
  'questions-final-new-24b.js', 'questions-final-unmapped.js', 'questions-final-created.js', 'questions-final-extra-a.js',
  'questions-final-extra-b.js', 'questions-final-extra-c.js', 'swegong-created-questions-c.js',
  'swegong-final-sources.js', 'swegong-final-map.js', 'swegong-duplicate-groups.js'
]) vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });

const original = [1, 2, 3].flatMap((part) => context.globalThis[`QUESTIONS_PART_${part}`])
  .concat(context.globalThis.QUESTIONS_REPORTED);
const reported = context.globalThis.QUESTIONS_FINAL_REPORTED;
const examPdf = [
  ...context.globalThis.QUESTIONS_FINAL_NEW_23,
  ...context.globalThis.QUESTIONS_FINAL_NEW_24,
  ...context.globalThis.QUESTIONS_FINAL_NEW_24B,
  ...context.globalThis.QUESTIONS_FINAL_UNMAPPED
];
const created = context.globalThis.QUESTIONS_FINAL_CREATED;
const extra = [
  ...context.globalThis.QUESTIONS_FINAL_EXTRA_A,
  ...context.globalThis.QUESTIONS_FINAL_EXTRA_B,
  ...context.globalThis.QUESTIONS_FINAL_EXTRA_C
];
const retainedCreated = context.globalThis.SWEGONG_CREATED_QUESTIONS_C;
const allCreated = [...retainedCreated, ...created, ...extra];
const added = [...reported, ...examPdf, ...created, ...extra];
const sources = context.globalThis.SWEGONG_FINAL_SOURCES;
const mapped = context.globalThis.SWEGONG_FINAL_MAP;
const originalIds = new Set(original.map((question) => question.id));
const ids = new Set([...originalIds, ...retainedCreated.map((question) => question.id)]);
const normalize = (value) => String(value).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const oldPrompts = new Set([...original, ...retainedCreated].flatMap((question) => [question.prompt, question.promptEn].filter(Boolean).map(normalize)));
const newPrompts = new Set();

assert.equal(original.length, 94, '기존 족보 문항 수');
const recoveredDiagram = original.find((question) => question.id === 'p08-q01');
assert.equal(recoveredDiagram.answer, '6', 'P3 전체 도표로 확인한 구심 결합도');
assert.ok(!recoveredDiagram.grading && fs.existsSync(recoveredDiagram.image), 'P3 문항 자동채점·풀이용 전체 도표');
assert.ok(fs.existsSync(recoveredDiagram.sourcePdf) && recoveredDiagram.sourcePage === 12, 'P3 원본 족보 PDF 12쪽');
assert.ok(reported.length >= 12, '사진 제보의 주요 개념 수록');
assert.equal(examPdf.length, 94, '출처 번호 기준 족보 PDF 문항 수');
for (const [name, expected] of [['QUESTIONS_FINAL_NEW_23', 68], ['QUESTIONS_FINAL_NEW_24', 22], ['QUESTIONS_FINAL_NEW_24B', 2], ['QUESTIONS_FINAL_UNMAPPED', 2]]) {
  assert.equal(context.globalThis[name].length, expected, `${name}: 문항 수`);
}
const pages23 = [9, 14, 21, 29, 38, 46, 54, 59, 63, 64, 65, 67, 68];
const byId23 = new Map(context.globalThis.QUESTIONS_FINAL_NEW_23.map((question) => [question.id, question]));
for (let number = 1; number <= 68; number++) {
  const id = `final-23-q${String(number).padStart(2, '0')}`;
  assert.equal(byId23.get(id)?.sourcePage, pages23.findIndex((last) => number <= last) + 1, `${id}: 원본 페이지`);
}
assert.match(byId23.get('final-23-q57').answer, /^low/i);
assert.ok(byId23.get('final-23-q57').aliases.some((alias) => /logical/i.test(alias)));
for (const [number, answer] of [[6, 1], [7, 2], [16, '6'], [18, 'Singleton'], [27, '75'], [49, 2], [61, 0]]) {
  const question = byId23.get(`final-23-q${String(number).padStart(2, '0')}`);
  assert.equal(question.answer, answer, `${question.id}: 확정 답안`);
  assert.notEqual(question.grading, 'manual', `${question.id}: 자동채점`);
}
assert.match(byId23.get('final-23-q16').prompt, /최소/);
assert.match(byId23.get('final-23-q27').prompt, /All Combinations/);
for (const id of ['p03-q01', 'p07-q01', 'p10-q01']) {
  assert.ok(mapped[id]?.length, `${id}: 기말 원본 재출제 문항 연결`);
}
assert.equal(created.length, 12, '강의자료별 창작 문제');
assert.equal(extra.length, 40, '추가 기말 창작 문제');
assert.equal(allCreated.length, 60, '창작 탭 전체 문항 수');
for (const [type, count] of Object.entries({ choice: 48, boolean: 8, blank: 4 })) {
  assert.equal(allCreated.filter((question) => question.type === type).length, count, `${type} 유형별 문항 수`);
}
assert.equal(retainedCreated.length, 8, '기존 5장 창작 문제');
for (const question of retainedCreated) {
  assert.equal(question.unit, 5, `${question.id}: 기말 범위 외 문항`);
  assert.ok(question.pdfPage >= 1 && question.pdfPage <= sources.F05.pages, `${question.id}: 현재 5장 PDF 범위 외 페이지`);
}
assert.equal(Object.keys(sources).length, 12, '기말 PDF 목록');
for (const [key, source] of Object.entries(sources)) {
  assert.match(key, /^F(05|06|07|08|10|12|13|14|15|16|17|18)$/);
  assert.ok(fs.existsSync(path.join('자료', '소웨공', source.file)), `${key}: PDF 파일 없음`);
  assert.ok(source.path?.startsWith('자료/소웨공/') && Number.isInteger(source.pages) && source.pages > 0);
}
for (const question of added) {
  assert.ok(!ids.has(question.id), `${question.id}: ID 중복`);
  ids.add(question.id);
  assert.equal(question.page, null, `${question.id}: 중간 족보 페이지를 붙이지 말 것`);
  for (const key of ['topic', 'promptEn', 'prompt', 'explanation', 'source']) assert.ok(question[key], `${question.id}: ${key} 누락`);
  assert.ok(question.englishOriginal || question.englishTranslated || question.englishAuthored, `${question.id}: 영어 문장 출처 표시 누락`);
  if (question.lecture) {
    assert.ok(sources[question.lecture], `${question.id}: 기말 강의자료 키 오류`);
    assert.ok(Number.isInteger(question.pdfPage) && question.pdfPage >= 1 && question.pdfPage <= sources[question.lecture].pages, `${question.id}: PDF 페이지 범위 오류`);
  } else {
    assert.ok(examPdf.includes(question) && question.pdfPage == null, `${question.id}: 강의자료 미확인 문항은 족보 PDF에만 속해야 함`);
  }
  assert.ok(question.slidePage == null || Number.isInteger(question.slidePage) && question.slidePage > 0, `${question.id}: 슬라이드 번호 오류`);
  // The numbered 2023 set deliberately retains repeats that appeared on other exams.
  if (!byId23.has(question.id)) {
    const prompt = normalize(question.promptEn);
    assert.ok(!oldPrompts.has(prompt) && !oldPrompts.has(normalize(question.prompt)), `${question.id}: 기존 문항 문장 중복`);
    assert.ok(!newPrompts.has(prompt), `${question.id}: 새 문항 중복`);
    newPrompts.add(prompt);
  }
  for (const file of question.images || (question.image ? [question.image] : [])) {
    assert.ok(fs.existsSync(file), `${question.id}: 풀이용 도표 누락`);
  }
  if (question.type === 'choice') {
    const count = question.optionsEn?.length;
    assert.ok(count === 4 || (byId23.has(question.id) && count === 5), `${question.id}: 영어 보기 수`);
    assert.equal(question.optionsKo?.length, count, `${question.id}: 한국어 보기 수`);
    if (question.grading !== 'manual') assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < count, `${question.id}: 정답 인덱스`);
    assert.equal(new Set(question.optionsEn.map(normalize)).size, count, `${question.id}: 보기 중복`);
  } else if (question.type === 'boolean') assert.equal(typeof question.answer, 'boolean', `${question.id}: T/F 정답`);
  else if (question.type === 'blank' && question.grading !== 'manual') assert.ok(question.answer && question.aliases?.length, `${question.id}: 빈칸 허용 표현`);
  else if (question.type === 'blank' && question.grading === 'manual') assert.ok(question.explanation, `${question.id}: 직접 판정 근거`);
  else throw new Error(`${question.id}: 지원하지 않는 유형`);
}
for (const question of reported) {
  assert.ok(question.sourceImage && fs.existsSync(question.sourceImage), `${question.id}: 제보 사진 파일`);
  assert.ok(question.source.includes('제보'), `${question.id}: 재구성 표시`);
}
const examPages = new Map([
  ['기말 23 족보.pdf', 13],
  ['기말_고사_-_24_기말.pdf', 12],
  ['기말_고사_-_24_기말2.pdf', 13]
]);
for (const question of examPdf) {
  assert.ok(question.sourcePdf?.startsWith('자료/소웨공/족보 사진/') && fs.existsSync(question.sourcePdf), `${question.id}: 족보 PDF 경로`);
  const maxPage = examPages.get(path.basename(question.sourcePdf));
  assert.ok(maxPage && Number.isInteger(question.sourcePage) && question.sourcePage >= 1 && question.sourcePage <= maxPage, `${question.id}: 족보 PDF 페이지`);
}
assert.deepEqual(Object.keys(mapped).filter((id) => mapped[id].some((page) => page.lecture === 'F05')).sort(),
  ['p15-q04', 'p16-q01', 'p21-q01', 'p24-q02', 'p30-q01', 'p42-q06'], '5장 근거는 기존 2개와 범위 복구 4개');
for (const [id, pages] of Object.entries(mapped)) {
  assert.ok(originalIds.has(id), `${id}: 재분류 대상이 기존 문항이 아님`);
  assert.ok(Array.isArray(pages) && pages.length, `${id}: 빈 페이지 연결`);
  for (const page of pages) {
    assert.ok(sources[page.lecture], `${id}: 기말 PDF 키 오류`);
    assert.ok(Number.isInteger(page.pdfPage) && page.pdfPage >= 1 && page.pdfPage <= sources[page.lecture].pages, `${id}: 기말 PDF 페이지 범위`);
    assert.ok(['direct', 'related'].includes(page.relation) && page.concept, `${id}: 연결 근거 누락`);
  }
}
const html = fs.readFileSync('index.html', 'utf8');
assert.ok(html.includes('src="swegong-duplicate-groups.js"'), '중복 제외 목록이 소웨공 족보 탭에서 로드됨');
const archiveIds = new Set([...original, ...reported, ...examPdf].map((question) => question.id));
const dedupedIds = new Set();
const duplicateReport = fs.readFileSync('DUPLICATE-REVIEW.md', 'utf8');
for (const group of context.globalThis.SWEGONG_DUPLICATE_GROUPS) {
  assert.ok(group.length >= 2, '대표 문항과 제외 문항이 필요함');
  for (const id of group) {
    assert.ok(archiveIds.has(id), `${id}: 족보 문항 아님`);
    assert.ok(!dedupedIds.has(id), `${id}: 중복 그룹에 두 번 등장`);
    assert.ok(duplicateReport.includes(id), `${id}: 제외 기록 누락`);
    dedupedIds.add(id);
  }
}
for (const file of ['questions-final-reported.js', 'questions-final-new-23.js', 'questions-final-23-add-a.js', 'questions-final-23-add-b.js', 'questions-final-23-add-c.js', 'questions-final-new-24.js', 'questions-final-new-24b.js', 'questions-final-unmapped.js', 'swegong-final-sources.js', 'swegong-final-map.js']) {
  assert.ok(html.includes(`src="${file}"`), `${file}: index.html에서 로드되지 않음`);
}
for (const file of ['questions-final-created.js', 'questions-final-extra-a.js', 'questions-final-extra-b.js', 'questions-final-extra-c.js']) {
  assert.ok(!html.includes(`src="${file}"`), `${file}: 창작 문제를 족보 탭에 넣지 말 것`);
}
const createdHtml = fs.readFileSync('swegong-created.html', 'utf8');
for (const file of ['swegong-created-questions-c.js', 'questions-final-created.js',
  'questions-final-extra-a.js', 'questions-final-extra-b.js', 'questions-final-extra-c.js', 'swegong-final-sources.js']) {
  assert.ok(createdHtml.includes(`src="${file}"`), `${file}: 창작 문제 탭에서 로드되지 않음`);
}
for (const file of ['swegong-created-questions-a.js', 'swegong-created-questions-b.js']) {
  assert.ok(!createdHtml.includes(`src="${file}"`), `${file}: 중간 전용 창작 문항 로드`);
}
assert.ok(html.includes('id="exam-scope"'), '시험 범위 선택 UI');
console.log(`기말: 새 족보 PDF ${examPdf.length}, 제보 재구성 ${reported.length}, 강의자료 창작 ${allCreated.length}, 추가 강의 연결 ${Object.keys(mapped).length}`);
console.log('2023 족보 Q01–Q68 번호·원본 페이지, 한영 문항·정답·도표 검사 정상');
