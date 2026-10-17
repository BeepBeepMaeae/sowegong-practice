import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const context = { globalThis: {} };
vm.createContext(context);
for (const part of [1, 2, 3]) {
  vm.runInContext(fs.readFileSync(`questions-part${part}.js`, 'utf8'), context, { filename: `questions-part${part}.js` });
}
vm.runInContext(fs.readFileSync('questions-reported.js', 'utf8'), context, { filename: 'questions-reported.js' });
for (const part of [1, 2]) {
  vm.runInContext(fs.readFileSync(`references-part${part}.js`, 'utf8'), context, { filename: `references-part${part}.js` });
}
for (const file of ['lecture-sources.js', 'lecture-map-a.js', 'lecture-map-b.js', 'lecture-map-c.js', 'swegong-created-sources.js']) {
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
}
const questions = [...[1, 2, 3].flatMap((part) => context.globalThis[`QUESTIONS_PART_${part}`] || []), ...(context.globalThis.QUESTIONS_REPORTED || [])];
const references = { ...context.globalThis.REFERENCES_PART_1, ...context.globalThis.REFERENCES_PART_2 };
const lectureSources = context.globalThis.LECTURE_SOURCES;
const currentLectureSources = context.globalThis.SWEGONG_CREATED_SOURCES;
const lectureMaps = [context.globalThis.LECTURE_MAP_A, context.globalThis.LECTURE_MAP_B, context.globalThis.LECTURE_MAP_C];
const errors = [];
const ids = new Set();
const prompts = new Set();
const normalize = (value) => String(value).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const reportedIds = ['reported-uml', 'reported-crud', 'reported-fp', 'reported-qa', 'reported-qm', 'reported-sequence', 'reported-java-aggregation', 'reported-structured-analysis'];
if (questions.length !== 94 || reportedIds.some((id) => !questions.some((question) => question.id === id))) errors.push('원본 86개와 제보 예시 8개 목록 불일치');

for (const question of questions) {
  const reported = question.id?.startsWith('reported-');
  if (ids.has(question.id)) errors.push(`${question.id}: 중복 ID`);
  ids.add(question.id);
  for (const key of ['id', 'topic', 'type', 'prompt', 'promptEn', 'explanation', 'source']) {
    if (!question[key]) errors.push(`${question.id}: ${key} 누락`);
  }
  if (question.answer === undefined || question.answer === null || question.answer === '') errors.push(`${question.id}: 정답 누락`);
  if (reported) {
    if (question.page !== null) errors.push(`${question.id}: 제보 문항에 원본 PDF 페이지를 붙이지 말 것`);
    if (!question.sourceImage || !fs.existsSync(question.sourceImage)) errors.push(`${question.id}: 제보 사진 누락`);
    if (!question.englishTranslated) errors.push(`${question.id}: 영어 번역 표시 누락`);
  } else {
    if (!Number.isInteger(question.page) || question.page < 1 || question.page > 45) errors.push(`${question.id}: 페이지 범위 오류`);
    const pageAsset = `assets/pages/page-${String(question.page).padStart(2, '0')}.jpg`;
    if (!fs.existsSync(pageAsset)) errors.push(`${question.id}: 원본 이미지 누락`);
  }
  if (question.image && !fs.existsSync(question.image)) errors.push(`${question.id}: 도표 이미지 누락`);
  if (question.reportImage && !fs.existsSync(question.reportImage)) errors.push(`${question.id}: 추가 제보 사진 누락`);
  const promptKey = normalize(question.prompt);
  if (prompts.has(promptKey)) errors.push(`${question.id}: 중복 문제`);
  prompts.add(promptKey);
  if (!['choice', 'boolean', 'blank'].includes(question.type)) errors.push(`${question.id}: 알 수 없는 유형`);
  if (question.type === 'choice') {
    if (!Array.isArray(question.options) || question.options.length < 2) errors.push(`${question.id}: 선택지 부족`);
    if (!Array.isArray(question.optionsEn) || question.optionsEn.length !== question.options.length || question.optionsEn.some((option) => !option)) errors.push(`${question.id}: 영어 선택지 누락`);
    if (question.optionsKo && question.optionsKo.length !== question.options.length) errors.push(`${question.id}: 한국어 선택지 수 불일치`);
    if (typeof question.answer !== 'number' || question.answer < 0 || question.answer >= question.options.length) errors.push(`${question.id}: 선택지 정답 범위 오류`);
  }
  if (question.image && !question.image.startsWith('assets/diagrams/')) errors.push(`${question.id}: 전체 페이지가 도표로 연결됨`);
  if (question.type === 'boolean' && typeof question.answer !== 'boolean') errors.push(`${question.id}: 참·거짓 정답 형식 오류`);
}

for (let page = 1; page <= 45; page++) {
  const asset = `assets/pages/page-${String(page).padStart(2, '0')}.jpg`;
  if (!fs.existsSync(asset)) errors.push(`원본 ${page}쪽 이미지 누락`);
}
for (const [id, reference] of Object.entries(references)) {
  if (!ids.has(id)) errors.push(`${id}: 출처가 존재하지 않는 문항을 참조`);
  if (!reference.label) errors.push(`${id}: 출처 이름 누락`);
  if (reference.url && !/^https:\/\//.test(reference.url)) errors.push(`${id}: 출처 URL 오류`);
}

const lectureFolder = path.resolve('..', '..', '수업 자료', '소프트웨어공학설계');
for (const [key, source] of Object.entries(lectureSources)) {
  if (!/^0[1-6]$/.test(key) || !Number.isInteger(source.pages) || source.pages < 1 || !source.file.endsWith('.pdf')) errors.push(`${key}: 강의자료 목록 오류`);
  const current = currentLectureSources[key];
  if (current && !fs.existsSync(path.join(lectureFolder, current.file))) errors.push(`${key}: 현재 시험 범위 PDF 파일 누락`);
}
for (const [key, source] of Object.entries(currentLectureSources)) {
  if (!lectureSources[key] || !Number.isInteger(source.pages) || source.pages < 1 || !fs.existsSync(path.join(lectureFolder, source.file))) errors.push(`${key}: 현재 시험 범위 자료 오류`);
}
const lectureMap = {};
for (const part of lectureMaps) {
  for (const [id, pages] of Object.entries(part)) {
    if (Object.hasOwn(lectureMap, id)) errors.push(`${id}: 강의자료 매핑 중복`);
    lectureMap[id] = pages;
  }
}
for (const question of questions) {
  if (!Object.hasOwn(lectureMap, question.id)) {
    errors.push(`${question.id}: 강의자료 매핑 또는 미확인 상태 누락`);
    continue;
  }
  const pages = lectureMap[question.id];
  if (!Array.isArray(pages)) {
    errors.push(`${question.id}: 강의자료 매핑은 배열이어야 함`);
    continue;
  }
  const seenPages = new Set();
  for (const page of pages) {
    const source = lectureSources[page.lecture];
    if (!source) errors.push(`${question.id}: 강의자료 번호 오류`);
    else if (!Number.isInteger(page.pdfPage) || page.pdfPage < 1 || page.pdfPage > source.pages) errors.push(`${question.id}: ${source.file} PDF 페이지 범위 오류`);
    if (page.slidePage !== null && (!Number.isInteger(page.slidePage) || page.slidePage < 1)) errors.push(`${question.id}: 슬라이드 번호 오류`);
    if (!['direct', 'related'].includes(page.relation)) errors.push(`${question.id}: 관련성 구분 오류`);
    if (!page.concept || typeof page.concept !== 'string') errors.push(`${question.id}: 강의자료 개념 설명 누락`);
    const pageKey = `${page.lecture}:${page.pdfPage}`;
    if (seenPages.has(pageKey)) errors.push(`${question.id}: 강의자료 페이지 중복`);
    seenPages.add(pageKey);
  }
}
for (const id of Object.keys(lectureMap)) {
  if (!ids.has(id)) errors.push(`${id}: 존재하지 않는 문항의 강의자료 매핑`);
}
const activeQuestions = questions.filter((question) => !lectureMap[question.id]?.length || lectureMap[question.id].some((page) =>
  currentLectureSources[page.lecture] && page.pdfPage <= currentLectureSources[page.lecture].pages));
if (activeQuestions.length !== 61) errors.push(`현재 시험 범위 문항 수 오류: ${activeQuestions.length}`);
const reported = Object.fromEntries(questions.filter((question) => reportedIds.includes(question.id)).map((question) => [question.id, question]));
if (reported['reported-crud']?.answer !== true) errors.push('CRUD 유스케이스 판정 오류');
for (const [id, answer] of [['reported-uml', 'Unified Modeling Language'], ['reported-fp', 'Function Point'], ['reported-qa', 'Quality Attribute'], ['reported-qm', 'Quality Model']]) {
  if (reported[id]?.answer !== answer) errors.push(`${id}: 약자 풀이 오류`);
}
if (!reported['reported-qm']?.explanation.includes('직접 표기는 없다')) errors.push('QM 복원 한계 설명 누락');
if (!reported['reported-qm']?.provisional) errors.push('QM 잠정 해석 표시 누락');
if (reported['reported-sequence']?.answer !== false) errors.push('시퀀스 다이어그램 O/X 판정 오류');
if (reported['reported-java-aggregation']?.answer !== 0) errors.push('Java 집합 관계 정답 오류');
if (reported['reported-structured-analysis']?.answer !== 3 || !reported['reported-structured-analysis']?.provisional) errors.push('구조적 분석 잠정 판정 표시 오류');
for (const id of ['p30-q02', 'p16-q01', 'p26-q01', 'reported-fp']) {
  if (!questions.find((question) => question.id === id)?.reportImage) errors.push(`${id}: 중복 제보 근거 연결 누락`);
}

console.log(`문항 ${questions.length}개, 원본 45쪽 검사`);
console.log(`현재 풀이 ${activeQuestions.length}개, 범위 밖 보관 ${questions.length - activeQuestions.length}개`);
console.log(`원본 족보 ${questions.filter((question) => question.page !== null).length}개, 수강생 제보 예시 ${questions.filter((question) => question.page === null).length}개`);
console.log(`강의자료 매핑 ${Object.keys(lectureMap).length}개, 연결 ${Object.values(lectureMap).filter((pages) => pages.length).length}개, 미확인 ${Object.values(lectureMap).filter((pages) => !pages.length).length}개`);
console.log(`자동채점 ${questions.filter((question) => question.grading !== 'manual').length}개, 원본 누락으로 직접 판정 ${questions.filter((question) => question.grading === 'manual').length}개`);
console.log(`유형: ${Object.entries(questions.reduce((result, question) => {
  result[question.type] = (result[question.type] || 0) + 1;
  return result;
}, {})).map(([type, count]) => `${type} ${count}`).join(', ')}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('문항·강의자료 매핑 구조와 로컬 파일 경로 정상');
}
