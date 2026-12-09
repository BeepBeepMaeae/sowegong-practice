(() => {
  'use strict';

  const createdQuestions = [
    ...(globalThis.SWEGONG_CREATED_QUESTIONS_C || []),
    ...(globalThis.QUESTIONS_FINAL_CREATED || []),
    ...(globalThis.QUESTIONS_FINAL_EXTRA_A || []),
    ...(globalThis.QUESTIONS_FINAL_EXTRA_B || []),
    ...(globalThis.QUESTIONS_FINAL_EXTRA_C || [])
  ];
  const isCreated = Boolean(globalThis.QUESTIONS_FINAL_CREATED);
  const originalQuestions = [
    ...(globalThis.QUESTIONS_PART_1 || []),
    ...(globalThis.QUESTIONS_PART_2 || []),
    ...(globalThis.QUESTIONS_PART_3 || []),
    ...(globalThis.QUESTIONS_REPORTED || [])
  ];
  const exam23 = globalThis.QUESTIONS_FINAL_NEW_23 || [];
  const exam23Ids = new Set(exam23.map((question) => question.id));
  const finalNewQuestions = [
    ...(globalThis.QUESTIONS_FINAL_REPORTED || []),
    ...exam23,
    ...(globalThis.QUESTIONS_FINAL_NEW_24 || []),
    ...(globalThis.QUESTIONS_FINAL_NEW_24B || []),
    ...(globalThis.QUESTIONS_FINAL_UNMAPPED || [])
  ];
  const rawQuestions = isCreated ? createdQuestions : [
    ...originalQuestions, ...finalNewQuestions
  ];
  const seenIds = new Set();
  const allQuestions = rawQuestions.filter((question) => {
    if (!question || seenIds.has(question.id)) return false;
    seenIds.add(question.id);
    return true;
  }).sort((a, b) => isCreated
    ? a.unit - b.unit || a.pdfPage - b.pdfPage || a.id.localeCompare(b.id)
    : (a.page ?? Infinity) - (b.page ?? Infinity) || a.id.localeCompare(b.id));
  const references = { ...(globalThis.REFERENCES_PART_1 || {}), ...(globalThis.REFERENCES_PART_2 || {}) };
  const midtermSources = globalThis.SWEGONG_CREATED_SOURCES || globalThis.LECTURE_SOURCES || {};
  const lectureSources = { ...midtermSources, ...(globalThis.SWEGONG_FINAL_SOURCES || {}) };
  const midtermMap = {
    ...(globalThis.LECTURE_MAP_A || {}),
    ...(globalThis.LECTURE_MAP_B || {}),
    ...(globalThis.LECTURE_MAP_C || {})
  };
  const finalMap = {
    ...(globalThis.SWEGONG_FINAL_MAP || {}),
    ...Object.fromEntries(finalNewQuestions.filter((question) => question.lecture && Number.isInteger(question.pdfPage)).map((question) => [question.id, [{
      lecture: question.lecture, pdfPage: question.pdfPage, slidePage: question.slidePage,
      relation: question.lectureRelation || 'direct', concept: question.topic
    }]]))
  };
  const lectureMap = isCreated ? Object.fromEntries(allQuestions.map((question) => [question.id, [{
    lecture: question.lecture, pdfPage: question.pdfPage, slidePage: question.slidePage,
    relation: 'direct', concept: question.topic
  }]])) : Object.fromEntries(allQuestions.map((question) => [question.id, [
    ...(midtermMap[question.id] || []), ...(finalMap[question.id] || [])
  ]]));
  const midtermIds = new Set(originalQuestions.filter((question) => {
    const pages = midtermMap[question.id] || [];
    return !pages.length || pages.some((page) =>
      midtermSources[page.lecture] && page.pdfPage <= midtermSources[page.lecture].pages);
  }).map((question) => question.id));
  const finalIds = new Set([
    ...Object.entries(finalMap).filter(([, pages]) => pages.length).map(([id]) => id),
    ...finalNewQuestions.map((question) => question.id)
  ]);
  const questions = isCreated ? allQuestions : allQuestions.filter((question) => midtermIds.has(question.id) || finalIds.has(question.id));
  function deduplicateScope(ids) {
    const visible = new Set(ids);
    for (const group of globalThis.SWEGONG_DUPLICATE_GROUPS || []) {
      const matching = group.filter((id) => visible.has(id));
      for (const id of matching.slice(1)) visible.delete(id);
    }
    return visible;
  }
  const uniqueScopeIds = {
    mid: deduplicateScope(midtermIds),
    final: deduplicateScope(finalIds),
    all: deduplicateScope([...midtermIds, ...finalIds])
  };
  let examScope = 'final';
  if (!isCreated) {
    try {
      const stored = localStorage.getItem('swegong-exam-scope-v1');
      if (['mid', 'all', 'final23'].includes(stored)) examScope = stored;
    } catch { /* The final range remains the default. */ }
  }
  const inScope = (question) => {
    if (isCreated) return true;
    if (examScope === 'final23') return exam23Ids.has(question.id);
    return uniqueScopeIds[examScope].has(question.id);
  };
  const activeQuestions = () => questions.filter(inScope);
  const pagesFor = (question) => isCreated ? lectureMap[question.id] || [] :
    ['final', 'final23'].includes(examScope) ? finalMap[question.id] || [] :
    examScope === 'mid' ? midtermMap[question.id] || [] : lectureMap[question.id] || [];

  const storagePrefix = isCreated ? 'swegong-created' : 'swegong';
  const storageKey = `${storagePrefix}-practice-v1`;
  const retryStorageKey = `${storagePrefix}-practice-retry-v1`;
  const orderStorageKey = `${storagePrefix}-practice-order-v1`;
  const migrationKey = 'swegong-practice-choice-migration-v1';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch { saved = {}; }
  let migrationDone = false;
  try { migrationDone = localStorage.getItem(migrationKey) === 'done'; } catch { /* Storage may be unavailable. */ }
  if (!isCreated && !migrationDone) {
    delete saved['p42-q06'];
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
      localStorage.setItem(migrationKey, 'done');
    } catch { /* Storage may be unavailable. */ }
  }
  // Q20 originally omitted its fourth option, so the old Factory Method selection was index 3.
  const exam23OptionsKey = 'swegong-2023-options-v1';
  if (!isCreated) {
    try {
      if (localStorage.getItem(exam23OptionsKey) !== 'done') {
        const oldAnswer = saved['final-23-q20'];
        if (String(oldAnswer?.response) === '3') {
          oldAnswer.response = '4';
          localStorage.setItem(storageKey, JSON.stringify(saved));
        }
        localStorage.setItem(exam23OptionsKey, 'done');
      }
    } catch { /* The restored options remain available without storage. */ }
  }
  let retrySaved = {};
  try { retrySaved = JSON.parse(localStorage.getItem(retryStorageKey) || '{}') || {}; } catch { retrySaved = {}; }
  const validIds = new Set(questions.map((question) => question.id));
  const questionById = new Map(questions.map((question) => [question.id, question]));
  const correctedQuestionIds = [
    'final-23-q06', 'final-23-q07', 'final-23-q13', 'final-23-q16',
    'final-23-q18', 'final-23-q27', 'final-23-q49', 'final-23-q61'
  ];
  let regradedAnswers = false;
  for (const id of correctedQuestionIds) {
    const question = questionById.get(id);
    const record = saved[id];
    if (!question || !record || record.manual) continue;
    const correct = grade(question, record.response);
    if (record.correct === correct) continue;
    record.correct = correct;
    regradedAnswers = true;
  }
  if (regradedAnswers) persist();
  const contentPosition = (question) => Math.min(...pagesFor(question).map((page) => Number(String(page.lecture).replace('F', '')) * 1000 + page.pdfPage));
  let orderMode = 'original';
  let shuffledIds = null;
  try {
    const stored = JSON.parse(localStorage.getItem(orderStorageKey) || 'null');
    if (stored === 'content') orderMode = 'content';
    else if (Array.isArray(stored) && new Set(stored).size === stored.length) {
      const retained = stored.filter((id) => validIds.has(id));
      if (retained.length) {
        shuffledIds = [...retained, ...questions.map((question) => question.id).filter((id) => !retained.includes(id))];
        orderMode = 'shuffle';
      }
    }
  } catch { /* Original order remains available when storage is unavailable. */ }
  const retryIds = Array.isArray(retrySaved.ids) ? retrySaved.ids.filter((id) => validIds.has(id) && inScope(questionById.get(id))) : [];
  const state = {
    mode: retrySaved.active && retryIds.length ? (retrySaved.mode === 'all' ? 'all' : 'wrong') : 'all', topic: '', search: '',
    currentId: retrySaved.active && retryIds.length
      ? (retryIds.includes(retrySaved.currentId) ? retrySaved.currentId : retryIds[0])
      : questions[0]?.id || null,
    pinCurrent: null, singleRetryId: null,
    retryActive: Boolean(retrySaved.active && retryIds.length), retryIds,
    retryDone: retrySaved.done && typeof retrySaved.done === 'object' ? retrySaved.done : {}
  };
  const $ = (id) => document.getElementById(id);
  const typeNames = { choice: '객관식', boolean: '참 · 거짓', blank: '빈칸' };

  function normalize(value) {
    return String(value ?? '').normalize('NFKC').toLocaleLowerCase()
      .replace(/[\s\u200b\u200c\u200d]+/g, '')
      .replace(/[.,!?;:'"`‘’“”()[\]{}<>\/\\_+*=~·-]/g, '');
  }

  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); }
    catch { /* Private browsing may disable storage; current session remains usable. */ }
  }

  function persistRetry() {
    try { localStorage.setItem(retryStorageKey, JSON.stringify({ active: state.retryActive, mode: state.mode, ids: state.retryIds, done: state.retryDone, currentId: state.currentId })); }
    catch { /* The current session still works when storage is unavailable. */ }
  }

  function displayRecord(question) {
    if (state.singleRetryId === question.id) return null;
    if (state.retryActive && state.retryIds.includes(question.id) && !state.retryDone[question.id]) return null;
    return saved[question.id] || null;
  }

  function stopRetry() {
    state.retryActive = false; state.retryIds = []; state.retryDone = {};
    state.singleRetryId = null;
    persistRetry();
  }

  function startRetry(ids) {
    if (!ids.length) return;
    state.retryIds = ids; state.retryDone = {}; state.retryActive = true;
    state.currentId = ids[0]; state.pinCurrent = null; state.singleRetryId = null;
    persistRetry(); render(true); scrollToQuestion();
  }

  function orderedQuestions() {
    if (orderMode === 'content') return [...questions].sort((a, b) =>
      contentPosition(a) - contentPosition(b) || (a.page ?? Infinity) - (b.page ?? Infinity) || a.id.localeCompare(b.id));
    return shuffledIds ? shuffledIds.map((id) => questionById.get(id)) : questions;
  }

  function persistOrder() {
    try {
      if (orderMode === 'content') localStorage.setItem(orderStorageKey, JSON.stringify('content'));
      else if (shuffledIds) localStorage.setItem(orderStorageKey, JSON.stringify(shuffledIds));
      else localStorage.removeItem(orderStorageKey);
    } catch { /* The current order still works when storage is unavailable. */ }
  }

  function shuffleQuestions() {
    const previous = orderedQuestions().map((question) => question.id);
    const next = [...previous];
    for (let index = next.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [next[index], next[randomIndex]] = [next[randomIndex], next[index]];
    }
    if (next.length > 1 && next.every((id, index) => id === previous[index])) [next[0], next[1]] = [next[1], next[0]];
    shuffledIds = next;
    orderMode = 'shuffle';
    persistOrder(); render();
  }

  function acceptedAnswers(question) {
    return [question.answer, ...(Array.isArray(question.aliases) ? question.aliases : [])]
      .filter((value) => value !== undefined && value !== null && value !== '');
  }

  function grade(question, response) {
    if (question.grading === 'manual') return null;
    if (question.type === 'choice') {
      if (typeof question.answer === 'number') return Number(response) === question.answer;
      const selected = question.options?.[Number(response)] || '';
      return acceptedAnswers(question).some((answer) => normalize(selected) === normalize(answer) || normalize(response) === normalize(answer));
    }
    if (question.type === 'boolean') {
      const answer = question.answer === true || ['true', 'o', '참', '맞다'].includes(normalize(question.answer));
      return (response === 'true') === answer;
    }
    const actual = normalize(response);
    if (!actual) return false;
    if (acceptedAnswers(question).some((answer) => {
      const target = normalize(answer);
      return actual === target;
    })) return true;
    return false;
  }

  function answerLabels(question) {
    if (question.grading === 'manual') {
      return { en: 'Answer requires manual review', ko: question.manualReason || '원본과 해설을 대조해 직접 판정하세요.' };
    }
    if (question.type === 'choice') {
      const index = question.answer;
      return {
        en: question.optionsEn?.[index] || question.options?.[index] || String(index),
        ko: question.optionsKo?.[index] || question.options?.[index] || ''
      };
    }
    if (question.type === 'boolean') return question.answer ? { en: 'True (O)', ko: '참 (O)' } : { en: 'False (X)', ko: '거짓 (X)' };
    const answer = String(question.answer);
    const aliases = Array.isArray(question.aliases) ? question.aliases.map(String) : [];
    const english = /^[\x00-\x7F]+$/.test(answer)
      ? answer
      : aliases.find((alias) => /^[\x00-\x7F]+$/.test(alias) && /[A-Za-z]/.test(alias)) || answer;
    const korean = /[가-힣]/.test(answer) ? answer : aliases.find((alias) => /[가-힣]/.test(alias)) || '';
    return { en: english, ko: korean };
  }

  function filteredQuestions() {
    const search = normalize(state.search);
    const source = state.retryActive ? state.retryIds.map((id) => questionById.get(id)).filter(Boolean) : orderedQuestions();
    return source.filter((question) => {
      if (!inScope(question)) return false;
      const record = saved[question.id];
      const pinned = state.pinCurrent === question.id;
      if (!state.retryActive && state.mode === 'wrong' && record?.correct !== false && !pinned) return false;
      if (state.mode === 'unanswered' && record && !pinned) return false;
      if (state.topic && question.topic !== state.topic) return false;
      const examLabel = exam23Ids.has(question.id) ? `2023 기말 ${Number(question.id.slice(-2))}번` : '';
      if (search && !normalize([question.promptEn, question.prompt, question.topic, question.id, examLabel, ...(question.optionsEn || []), ...(question.optionsKo || []), ...(question.options || [])].join(' ')).includes(search)) return false;
      return true;
    });
  }

  function el(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
  }

  function refreshStats() {
    const scoped = activeQuestions();
    const completed = scoped.filter((question) => saved[question.id]).length;
    const correct = scoped.filter((question) => saved[question.id]?.correct === true).length;
    const wrong = scoped.filter((question) => saved[question.id]?.correct === false).length;
    const pending = completed - correct - wrong;
    const percent = scoped.length ? Math.round(completed / scoped.length * 100) : 0;
    $('hero-percent').textContent = `${percent}%`;
    $('hero-done').textContent = `${completed}문제 풀이`;
    $('hero-total').textContent = `전체 ${scoped.length}문제`;
    $('answered-count').textContent = `${completed}개 풀이`;
    $('session-progress').textContent = state.retryActive
      ? `${state.mode === 'all' ? '전체' : '오답'} 복습 ${Object.keys(state.retryDone).filter((id) => state.retryDone[id] && state.retryIds.includes(id)).length} / ${state.retryIds.length}`
      : `정답 ${correct} · 오답 ${wrong}${pending ? ` · 판정 대기 ${pending}` : ''}`;
    $('progress-fill').style.width = `${percent}%`;
  }

  function renderList(list) {
    const container = $('question-list');
    const scrollTop = container.scrollTop;
    const scrollLeft = container.scrollLeft;
    container.replaceChildren();
    list.forEach((question, index) => {
      const button = el('button', `list-item${question.id === state.currentId ? ' is-current' : ''}`);
      button.type = 'button';
      button.setAttribute('aria-current', question.id === state.currentId ? 'true' : 'false');
      button.append(el('span', 'list-number', examScope === 'final23' ? question.id.slice(-2) : String(index + 1).padStart(2, '0')));
      button.append(el('span', 'list-title', (question.promptEn || question.prompt).replace(/\s+/g, ' ').slice(0, 52)));
      const shown = displayRecord(question);
      const status = el('span', `list-status${shown?.correct === true ? ' correct' : shown?.correct === false ? ' wrong' : ''}`);
      button.append(status);
      button.addEventListener('click', () => { state.pinCurrent = null; state.currentId = question.id; if (state.retryActive) persistRetry(); render(true); scrollToQuestion(); });
      container.append(button);
    });
    container.scrollTop = scrollTop;
    container.scrollLeft = scrollLeft;
    $('filter-count').textContent = `${list.length}문제`;
  }

  function openSource(question, diagramOnly = false, reportOnly = false, diagram = question.image) {
    const reportImage = reportOnly ? question.reportImage : question.sourceImage;
    const page = diagramOnly ? question.sourcePage ?? question.page : question.page;
    $('dialog-title').textContent = reportImage ? '수강생 시험정보 사진' : `${diagramOnly ? '문제 도표' : '족보 원본'} · ${page}쪽`;
    $('source-image').src = reportImage || (diagramOnly ? diagram : `assets/pages/page-${String(question.page).padStart(2, '0')}.jpg`);
    $('source-image').alt = reportImage ? '수강생이 공유한 시험정보의 문제 예시' : `${diagramOnly ? '정답 표시가 없는 문제 도표' : '족보 원본 전체 페이지'} ${page}쪽`;
    $('source-dialog').showModal();
  }

  function renderAnswerArea(question, card) {
    const record = displayRecord(question);
    const area = el('div', 'answer-area');
    area.append(el('span', 'answer-label', 'YOUR ANSWER'));
    if (question.type === 'choice' || question.type === 'boolean') {
      if (question.partialOptions) area.append(el('p', 'partial-note', '원본에서 일부 보기가 잘렸습니다. 보이는 내용과 복원한 표현을 함께 표시합니다.'));
      const options = question.type === 'boolean' ? ['True (O)', 'False (X)'] : question.optionsEn || question.options || [];
      const optionsKo = question.type === 'boolean' ? ['참', '거짓'] : question.optionsKo || question.options || [];
      const group = el('div', 'option-list');
      options.forEach((option, index) => {
        const label = el('label', 'option');
        const input = document.createElement('input');
        input.type = 'radio'; input.name = 'answer';
        input.value = question.type === 'boolean' ? (index === 0 ? 'true' : 'false') : String(index);
        input.checked = record ? String(record.response) === input.value : false;
        input.disabled = Boolean(record);
        const copy = el('span', 'option-copy');
        copy.append(el('span', 'option-en', option));
        if (optionsKo[index] && normalize(optionsKo[index]) !== normalize(option)) copy.append(el('span', 'option-ko', optionsKo[index]));
        label.append(input, el('kbd', 'option-key', String(index + 1)), copy);
        group.append(label);
      });
      area.append(group);
    } else {
      const input = document.createElement('input');
      input.className = 'answer-input'; input.id = 'answer-input';
      input.type = 'text';
      input.placeholder = '답을 입력하세요.';
      input.value = record?.response || '';
      input.disabled = Boolean(record);
      area.append(input);
    }
    const actions = el('div', 'question-actions');
    if (!record) {
      const submitButton = el('button', 'submit-button', '정답 확인하기');
      submitButton.type = 'button'; submitButton.addEventListener('click', () => submit(question));
      actions.append(submitButton, el('span', 'hint-text', 'Enter로 제출 · 제출 후 해설 확인'));
    } else {
      const retry = el('button', 'outline-button', '다시 풀기');
      retry.type = 'button'; retry.addEventListener('click', () => {
        state.pinCurrent = question.id;
        if (state.retryActive) { delete state.retryDone[question.id]; persistRetry(); }
        else state.singleRetryId = question.id;
        render(true);
      });
      actions.append(retry);
    }
    if (!isCreated && (question.sourceImage || question.page != null)) {
      const sourceButton = el('button', 'outline-button', question.sourceImage ? '제보 사진 보기 ↗' : '원본 페이지 보기 ↗');
      sourceButton.type = 'button'; sourceButton.addEventListener('click', () => openSource(question));
      actions.append(sourceButton);
    }
    if (!isCreated && question.sourcePdf) {
      const sourceLink = el('a', 'outline-button', '족보 PDF 보기 ↗');
      sourceLink.href = new URL(`${question.sourcePdf}#page=${question.sourcePage}`, document.baseURI).href;
      sourceLink.target = '_blank';
      sourceLink.rel = 'noopener';
      sourceLink.title = '원본에는 정답 표시가 있을 수 있습니다.';
      actions.append(sourceLink);
    }
    if (!isCreated && question.reportImage) {
      const reportButton = el('button', 'outline-button', '추가 제보 사진 보기 ↗');
      reportButton.type = 'button'; reportButton.addEventListener('click', () => openSource(question, false, true));
      actions.append(reportButton);
    }
    area.append(actions);
    card.append(area);
    if (record) renderResult(question, record);
  }

  function renderResult(question, record) {
    const result = el('section', `result${record.correct === false ? ' wrong' : ''}`);
    result.setAttribute('aria-label', '채점 결과');
    result.append(el('div', 'result-status', record.correct === null ? '직접 판정이 필요한 문항입니다' : record.correct ? '정답입니다' : '다시 살펴보세요'));
    const answer = answerLabels(question);
    const answerBox = el('div', 'result-answer');
    answerBox.append(el('span', 'answer-label', question.grading === 'manual' ? 'ANSWER STATUS' : 'CORRECT ANSWER'));
    answerBox.append(el('strong', 'result-answer-en', answer.en));
    if (answer.ko && normalize(answer.ko) !== normalize(answer.en)) answerBox.append(el('span', 'result-answer-ko', answer.ko));
    result.append(answerBox);
    result.append(el('p', '', question.explanation || '원본과 강의자료를 다시 확인하세요.'));
    result.append(renderLecturePages(question));
    const sourceLine = el('p', 'source-line', `근거: ${question.source || '족보 및 강의자료'}${question.page == null ? '' : ` · 원본 ${question.page}쪽`}`);
    const reference = references[question.id];
    if (reference?.label) {
      sourceLine.append(document.createTextNode(' · '));
      if (reference.url) {
        const link = el('a', '', reference.label);
        link.href = reference.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        sourceLine.append(link);
      } else {
        sourceLine.append(document.createTextNode(reference.label));
      }
    }
    result.append(sourceLine);
    const row = el('div', 'manual-row');
    const accept = el('button', '', '내 답도 정답으로 인정');
    const reject = el('button', '', '내 답을 오답으로 표시');
    accept.type = reject.type = 'button';
    accept.addEventListener('click', () => setManual(question.id, true));
    reject.addEventListener('click', () => setManual(question.id, false));
    row.append(accept, reject);
    result.append(row);
    $('question-result').append(result);
  }

  function renderLecturePages(question) {
    const section = el('section', 'lecture-pages');
    section.setAttribute('aria-label', '강의자료 페이지');
    section.append(el('h4', '', '강의자료 페이지'));
    const pages = pagesFor(question);
    if (!pages.length) {
      section.append(el('p', 'lecture-unmatched', '제공된 강의자료에서 확인되지 않음'));
      return section;
    }
    const list = el('ul', 'lecture-page-list');
    pages.forEach((page) => {
      const source = lectureSources[page.lecture];
      if (!source) return;
      const item = el('li', 'lecture-page-item');
      item.append(el('span', `lecture-relation ${page.relation}`, page.relation === 'direct' ? '직접 설명' : '관련 개념'));
      const localFile = !document.baseURI || document.baseURI.startsWith('file:');
      const link = el(localFile ? 'a' : 'span', 'lecture-page-link', `${source.file} · PDF ${page.pdfPage}쪽${page.slidePage == null ? '' : ` · 슬라이드 ${page.slidePage}쪽`}${localFile ? '' : ' (로컬 자료)'}`);
      if (localFile) {
        link.href = new URL(`${source.path || `../../수업 자료/소프트웨어공학설계/${source.file}`}#page=${page.pdfPage}`, document.baseURI).href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      item.append(link);
      item.append(el('span', 'lecture-concept', page.concept));
      list.append(item);
    });
    section.append(list);
    return section;
  }

  function setManual(id, correct) {
    if (!saved[id]) return;
    saved[id].correct = correct;
    saved[id].manual = true;
    state.pinCurrent = id;
    persist(); render();
  }

  function submit(question) {
    if (question.id !== state.currentId || displayRecord(question)) return;
    const card = $('question-card');
    const selected = card.querySelector('input[name="answer"]:checked');
    const response = question.type === 'choice' || question.type === 'boolean' ? selected?.value : $('answer-input')?.value.trim();
    if (response === undefined || response === '') {
      const target = question.type === 'choice' || question.type === 'boolean' ? card.querySelector('input[name="answer"]') : $('answer-input');
      target?.focus();
      return;
    }
    saved[question.id] = { response, correct: grade(question, response), updated: Date.now() };
    if (state.retryActive) { state.retryDone[question.id] = true; persistRetry(); }
    state.singleRetryId = null;
    state.pinCurrent = question.id;
    persist(); render();
  }

  function renderQuestion(question, card) {
    const meta = el('div', 'question-meta');
    meta.append(el('span', 'meta-chip', question.topic || '소프트웨어공학'));
    if (!isCreated && examScope === 'final' && midtermIds.has(question.id) && finalIds.has(question.id)) {
      meta.append(el('span', 'meta-chip', '중간 족보 · 기말 범위'));
    }
    if (exam23Ids.has(question.id)) {
      meta.append(el('span', 'meta-chip', `2023 기말 ${Number(question.id.slice(-2))}번`));
    } else if (!isCreated && question.id.startsWith('final-')) {
      meta.append(el('span', 'meta-chip', question.source === '강의자료 기반 창작 문제' ? '기말 창작 문제' : '기말 제보 재구성'));
    }
    meta.append(el('span', 'meta-chip type', typeNames[question.type] || '문제'));
    if (question.grading === 'manual') meta.append(el('span', 'meta-chip type', '직접 판정'));
    if (question.partialOptions) meta.append(el('span', 'meta-chip type', '보기 일부 누락'));
    if (question.provisional) meta.append(el('span', 'meta-chip type', '정답 해석 미확인'));
    meta.append(el('span', 'meta-page', isCreated ? `${question.unit}장 · 강의자료 PDF ${question.pdfPage}쪽` : question.sourceImage ? '수강생 제보 사진' : question.sourcePdf ? `족보 PDF ${question.sourcePage}쪽` : question.page == null ? `강의자료 PDF ${question.pdfPage}쪽` : `원본 ${question.page}쪽`));
    const title = el('h3', 'question-title', question.promptEn || question.prompt);
    card.append(meta, title);
    if (question.promptEn && normalize(question.promptEn) !== normalize(question.prompt)) {
      card.append(el('p', 'question-translation', question.prompt));
    }
    if (isCreated || question.source === '강의자료 기반 창작 문제') card.append(el('span', 'translation-note', '영어 문제·보기는 강의자료를 바탕으로 새로 작성했습니다.'));
    else if (question.englishTranslated) card.append(el('span', 'translation-note', '일부 영어 문장은 원본에 없어 번역했습니다.'));
    for (const diagram of question.images || (question.image ? [question.image] : [])) {
      const page = question.sourcePage ?? question.page;
      const figure = el('figure', 'diagram-figure');
      const previewButton = el('button', 'diagram-button');
      previewButton.type = 'button';
      previewButton.setAttribute('aria-label', `문제 도표 크게 보기, 원본 ${page}쪽`);
      const preview = document.createElement('img');
      preview.src = diagram;
      preview.alt = `원본 ${page}쪽의 문제 도표`;
      preview.loading = 'lazy';
      previewButton.append(preview);
      previewButton.addEventListener('click', () => openSource(question, true, false, diagram));
      figure.append(previewButton, el('figcaption', '', '문제 도표 · 누르면 크게 볼 수 있습니다'));
      card.append(figure);
    }
    renderAnswerArea(question, card);
  }

  function render(focusBlank = false) {
    const list = filteredQuestions();
    $('shuffle-button').textContent = orderMode === 'shuffle' ? '다시 섞기' : '문제 섞기';
    $('shuffle-button').disabled = state.retryActive || questions.length < 2;
    $('content-order-button').disabled = state.retryActive;
    $('reset-order-button').disabled = state.retryActive;
    for (const [id, mode] of [['reset-order-button', 'original'], ['content-order-button', 'content'], ['shuffle-button', 'shuffle']]) {
      const button = $(id);
      button.classList.toggle('is-active', orderMode === mode);
      button.setAttribute('aria-pressed', orderMode === mode ? 'true' : 'false');
    }
    const allRetryButton = $('retry-all-button');
    allRetryButton.hidden = state.mode !== 'all';
    allRetryButton.textContent = state.retryActive && state.mode === 'all' ? '전체 복습 끝내기' : `모든 문제 다시 풀기 (${activeQuestions().length})`;
    const retryButton = $('retry-wrong-button');
    retryButton.hidden = state.mode !== 'wrong';
    retryButton.textContent = state.retryActive ? '오답 복습 끝내기' : `오답만 다시 풀기 (${list.filter((question) => saved[question.id]?.correct === false).length})`;
    retryButton.disabled = !state.retryActive && !list.some((question) => saved[question.id]?.correct === false);
    if (!list.some((question) => question.id === state.currentId)) state.currentId = list[0]?.id || null;
    renderList(list); refreshStats();
    const card = $('question-card'); card.replaceChildren();
    $('question-result').replaceChildren();
    const index = list.findIndex((question) => question.id === state.currentId);
    $('position-label').textContent = list.length ? `문제 ${index + 1} / ${list.length}` : '문제 0 / 0';
    $('prev-button').disabled = index <= 0;
    $('next-button').disabled = index < 0 || index >= list.length - 1;
    if (index < 0) {
      const empty = el('div', 'empty-state');
      empty.append(el('strong', '', questions.length ? '해당하는 문제가 없습니다.' : '문제 데이터를 불러오지 못했습니다.'));
      empty.append(el('p', '', questions.length ? '필터나 검색어를 바꿔보세요.' : '같은 폴더에 문제 데이터 파일이 있는지 확인하세요.'));
      card.append(empty); return;
    }
    renderQuestion(list[index], card);
    if (focusBlank) $('answer-input')?.focus({ preventScroll: true });
  }

  function scrollToQuestion() {
    $('practice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function changeQuestion(direction) {
    const list = filteredQuestions();
    const index = list.findIndex((question) => question.id === state.currentId);
    const next = list[index + direction];
    if (next) { state.pinCurrent = null; state.currentId = next.id; if (state.retryActive) persistRetry(); render(true); scrollToQuestion(); }
  }

  function populateTopics() {
    const select = $('topic-filter');
    const first = document.createElement('option');
    first.value = ''; first.textContent = '모든 주제';
    select.replaceChildren(first);
    const topics = [...new Set(activeQuestions().map((question) => question.topic).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ko'));
    topics.forEach((topic) => {
      const option = document.createElement('option');
      option.value = topic; option.textContent = topic;
      select.append(option);
    });
  }
  populateTopics();
  if ($('exam-scope')) {
    $('exam-scope').value = examScope;
    $('exam-scope').addEventListener('change', (event) => {
      examScope = ['final', 'final23', 'mid', 'all'].includes(event.target.value) ? event.target.value : 'final';
      try { localStorage.setItem('swegong-exam-scope-v1', examScope); } catch { /* Current tab still works. */ }
      stopRetry();
      state.mode = 'all'; state.topic = ''; state.search = ''; state.pinCurrent = null;
      $('topic-filter').value = ''; $('search-input').value = '';
      populateTopics(); render();
    });
  }
  document.querySelectorAll('.mode-button').forEach((button) => button.addEventListener('click', () => {
    stopRetry();
    state.mode = button.dataset.mode; state.pinCurrent = null;
    document.querySelectorAll('.mode-button').forEach((item) => item.classList.toggle('is-active', item === button));
    render();
  }));
  $('retry-wrong-button').addEventListener('click', () => {
    if (state.retryActive) {
      stopRetry(); state.pinCurrent = null; render(); return;
    }
    const ids = filteredQuestions().filter((question) => saved[question.id]?.correct === false).map((question) => question.id);
    startRetry(ids);
  });
  $('retry-all-button').addEventListener('click', () => {
    if (state.retryActive) {
      stopRetry(); state.pinCurrent = null; render(); return;
    }
    state.topic = ''; state.search = '';
    $('topic-filter').value = ''; $('search-input').value = '';
    startRetry(orderedQuestions().filter(inScope).map((question) => question.id));
  });
  $('shuffle-button').addEventListener('click', shuffleQuestions);
  $('content-order-button').addEventListener('click', () => { orderMode = 'content'; shuffledIds = null; persistOrder(); render(); });
  $('reset-order-button').addEventListener('click', () => { orderMode = 'original'; shuffledIds = null; persistOrder(); render(); });
  $('topic-filter').addEventListener('change', (event) => { stopRetry(); state.topic = event.target.value; state.pinCurrent = null; render(); });
  $('search-input').addEventListener('input', (event) => { stopRetry(); state.search = event.target.value; state.pinCurrent = null; render(); });
  $('prev-button').addEventListener('click', () => changeQuestion(-1));
  $('next-button').addEventListener('click', () => changeQuestion(1));
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || $('source-dialog').open) return;
    if (event.key === 'Enter') {
      if (event.shiftKey || (event.target instanceof Element && event.target.closest('button, a, textarea, select, [contenteditable], input:not(#answer-input):not([type="radio"])'))) return;
      const question = questionById.get(state.currentId);
      if (!question || displayRecord(question)) return;
      event.preventDefault();
      submit(question);
      return;
    }
    const arrow = event.key === 'ArrowLeft' || event.key === 'ArrowRight';
    const letter = /^[ad]$/i.test(event.key);
    const blankInput = event.target instanceof HTMLInputElement && event.target.id === 'answer-input';
    if (blankInput) {
      if (!arrow || event.target.value.trim()) return;
    } else if (event.target instanceof Element && event.target.closest('input:not([type="radio"]), textarea, select, [contenteditable]')) return;
    if (arrow || letter) {
      if ((arrow && event.shiftKey) || (arrow && event.target instanceof HTMLInputElement && event.target.type === 'radio')) return;
      event.preventDefault();
      changeQuestion(event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a' ? -1 : 1);
      return;
    }
    const question = questionById.get(state.currentId);
    if (!['choice', 'boolean'].includes(question?.type) || !/^[1-9]$/.test(event.key)) return;
    const options = $('question-card').querySelectorAll('input[name="answer"]');
    const option = options[Number(event.key) - 1];
    if (!option || option.disabled) return;
    event.preventDefault();
    options.forEach((input) => { input.checked = input === option; });
  });
  $('start-button').addEventListener('click', () => {
    stopRetry();
    const next = orderedQuestions().filter(inScope).find((question) => !saved[question.id]) || orderedQuestions().find(inScope);
    state.mode = 'all'; state.topic = ''; state.search = ''; state.pinCurrent = null;
    $('topic-filter').value = ''; $('search-input').value = '';
    document.querySelectorAll('.mode-button').forEach((item) => item.classList.toggle('is-active', item.dataset.mode === 'all'));
    state.currentId = next?.id || null; render(true); scrollToQuestion();
  });
  $('close-dialog').addEventListener('click', () => $('source-dialog').close());
  $('source-dialog').addEventListener('click', (event) => { if (event.target === $('source-dialog')) $('source-dialog').close(); });
  document.querySelectorAll('.mode-button').forEach((button) => button.classList.toggle('is-active', button.dataset.mode === state.mode));
  render(true);
})();
