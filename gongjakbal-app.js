(() => {
  'use strict';

  const isSecond = Boolean(globalThis.GONGJAKBAL2_QUESTIONS_A);
  const parts = isSecond ? 'GONGJAKBAL2_QUESTIONS_' : 'GONGJAKBAL_QUESTIONS_';
  const questions = [
    ...(globalThis[`${parts}A`] || []),
    ...(globalThis[`${parts}B`] || []),
    ...(globalThis[`${parts}C`] || [])
  ].sort((a, b) => a.unit - b.unit || a.id.localeCompare(b.id));
  const byId = new Map(questions.map((question) => [question.id, question]));
  const keyPrefix = isSecond ? 'gongjakbal2' : 'gongjakbal';
  const storageKey = `${keyPrefix}-practice-v1`;
  const retryKey = `${keyPrefix}-practice-retry-v1`;
  const orderKey = `${keyPrefix}-practice-order-v1`;
  const $ = (id) => document.getElementById(id);
  const element = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  };
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; }
    catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch { /* A private browser may not allow storage. */ }
  };
  const stored = read(storageKey, {});
  const saved = stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
  const oldRetry = read(retryKey, {});
  const storedOrder = read(orderKey, 'original');
  let orderMode = storedOrder === 'content' ? 'content' : 'original';
  let shuffledIds = null;
  if (Array.isArray(storedOrder) && storedOrder.length === questions.length &&
      new Set(storedOrder).size === questions.length && storedOrder.every((id) => byId.has(id))) {
    orderMode = 'shuffle';
    shuffledIds = storedOrder;
  }
  const retryIds = Array.isArray(oldRetry.ids) ? oldRetry.ids.filter((id) => byId.has(id)) : [];
  const state = {
    mode: oldRetry.active && retryIds.length ? (oldRetry.mode === 'wrong' ? 'wrong' : 'all') : 'all',
    unit: '', search: '', currentId: oldRetry.active && retryIds.includes(oldRetry.currentId)
      ? oldRetry.currentId : questions[0]?.id || null,
    retryActive: Boolean(oldRetry.active && retryIds.length),
    retryIds,
    retryDone: oldRetry.done && typeof oldRetry.done === 'object' ? oldRetry.done : {},
    singleRetryId: null,
    pinCurrent: null
  };

  // This is a study score, not the undisclosed official marking formula.
  function practiceScore(correctIndices, response) {
    return globalThis.GONGJAKBAL_SCORING.score(correctIndices, response);
  }
  function grade(question, response) {
    const score = practiceScore(question.correct, response);
    return { score, correct: score === 100 && response.length === question.correct.length };
  }
  function persistRetry() {
    write(retryKey, {
      active: state.retryActive, mode: state.mode, ids: state.retryIds,
      done: state.retryDone, currentId: state.currentId
    });
  }
  function displayRecord(question) {
    if (state.singleRetryId === question.id) return null;
    if (state.retryActive && state.retryIds.includes(question.id) && !state.retryDone[question.id]) return null;
    return saved[question.id] || null;
  }
  function stopRetry() {
    state.retryActive = false;
    state.retryIds = [];
    state.retryDone = {};
    state.singleRetryId = null;
    persistRetry();
  }
  function orderedQuestions() {
    if (orderMode === 'shuffle') return shuffledIds.map((id) => byId.get(id));
    if (orderMode === 'content') return [...questions].sort((a, b) => a.page - b.page || a.id.localeCompare(b.id));
    return questions;
  }
  function setOrder(mode) {
    if (state.retryActive) return;
    if (mode === 'shuffle') {
      const before = orderedQuestions().map((question) => question.id);
      shuffledIds = [...before];
      for (let index = shuffledIds.length - 1; index > 0; index--) {
        const random = Math.floor(Math.random() * (index + 1));
        [shuffledIds[index], shuffledIds[random]] = [shuffledIds[random], shuffledIds[index]];
      }
      if (shuffledIds.length > 1 && shuffledIds.every((id, index) => id === before[index])) {
        [shuffledIds[0], shuffledIds[1]] = [shuffledIds[1], shuffledIds[0]];
      }
      orderMode = 'shuffle';
      write(orderKey, shuffledIds);
    } else {
      orderMode = mode;
      shuffledIds = null;
      write(orderKey, mode);
    }
    render();
  }
  function filteredQuestions() {
    const search = state.search.trim().normalize('NFKC').toLocaleLowerCase();
    const base = state.retryActive ? state.retryIds.map((id) => byId.get(id)).filter(Boolean) : orderedQuestions();
    return base.filter((question) => {
      const record = saved[question.id];
      if (!state.retryActive && state.mode === 'wrong' && record?.correct !== false && state.pinCurrent !== question.id) return false;
      if (!state.retryActive && state.mode === 'unanswered' && record && state.pinCurrent !== question.id) return false;
      if (state.unit && String(question.unit) !== state.unit) return false;
      if (search && ![question.prompt, question.topic, ...question.options].join(' ').normalize('NFKC').toLocaleLowerCase().includes(search)) return false;
      return true;
    });
  }
  function startRetry(ids) {
    if (!ids.length) return;
    state.unit = '';
    state.search = '';
    $('topic-filter').value = '';
    $('search-input').value = '';
    state.retryActive = true;
    state.retryIds = ids;
    state.retryDone = {};
    state.singleRetryId = null;
    state.pinCurrent = null;
    state.currentId = ids[0];
    persistRetry();
    render(true);
    scrollToQuestion();
  }
  function scrollToQuestion() {
    $('practice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function refreshStats() {
    const records = questions.map((question) => saved[question.id]).filter(Boolean);
    const done = records.length;
    const correct = records.filter((record) => record.correct).length;
    const percent = questions.length ? Math.round(done / questions.length * 100) : 0;
    $('hero-percent').textContent = `${percent}%`;
    $('hero-done').textContent = `${done}문제 풀이`;
    $('hero-total').textContent = `전체 ${questions.length}문제`;
    $('answered-count').textContent = `${done}개 풀이`;
    $('session-progress').textContent = state.retryActive
      ? `${state.mode === 'wrong' ? '오답' : '전체'} 복습 ${state.retryIds.filter((id) => state.retryDone[id]).length} / ${state.retryIds.length}`
      : `완전 정답 ${correct} · 복습 대상 ${done - correct}`;
    $('progress-fill').style.width = `${percent}%`;
  }
  function renderList(list) {
    const container = $('question-list');
    container.replaceChildren();
    list.forEach((question, index) => {
      const button = element('button', `list-item${question.id === state.currentId ? ' is-current' : ''}`);
      button.type = 'button';
      button.setAttribute('aria-current', question.id === state.currentId ? 'true' : 'false');
      button.append(element('span', 'list-number', String(index + 1).padStart(2, '0')));
      button.append(element('span', 'list-title', question.prompt.replace(/\s+/g, ' ').slice(0, 52)));
      const record = displayRecord(question);
      button.append(element('span', `list-status${record?.correct === true ? ' correct' : record ? ' wrong' : ''}`));
      button.addEventListener('click', () => {
        state.pinCurrent = null;
        state.currentId = question.id;
        persistRetry();
        render(true);
        scrollToQuestion();
      });
      container.append(button);
    });
    $('filter-count').textContent = `${list.length}문제`;
  }
  function renderResult(question, record) {
    const box = element('div', `result${record.correct ? '' : ' wrong'}`);
    const score = Math.round(record.score * 10) / 10;
    box.append(element('div', 'result-status', `${record.correct ? '완전 정답' : '복습 대상'} · 연습용 점수 ${score}%`));
    box.append(element('p', '', '공식 시험 점수가 아닙니다. 정답 선택 +1, 오답 선택 −1을 정답 보기 수로 나눈 연습용 계산입니다.'));
    const answer = element('div', 'result-answer');
    answer.append(element('span', 'answer-label', '정답 보기'));
    answer.append(element('strong', 'result-answer-en', question.correct.map((index) => `${index + 1}. ${question.options[index]}`).join(' / ')));
    box.append(answer);
    if (question.explanation) box.append(element('p', '', question.explanation));
    const details = element('ol', 'option-explanations');
    question.options.forEach((option, index) => {
      const right = question.correct.includes(index);
      const selected = record.response.includes(index);
      const item = element('li', right ? 'correct' : 'incorrect');
      item.append(element('strong', '', `${index + 1}번 · ${right ? '정답' : '오답'}${selected ? ' · 선택함' : ''}`));
      item.append(element('span', '', `${option} — ${question.optionExplanations[index]}`));
      details.append(item);
    });
    box.append(details);
    const source = element('p', 'source-line');
    source.append(element('span', '', '근거: 2026 총집편 · '));
    const localFile = !document.baseURI || document.baseURI.startsWith('file:');
    const link = element(localFile ? 'a' : 'span', 'lecture-page-link', `PDF ${question.page}쪽${localFile ? ' 열기' : ' (로컬 자료)'}`);
    if (localFile) {
      link.href = `../공작발/07_REVIEW(A).pdf#page=${question.page}`;
      link.target = '_blank';
      link.rel = 'noopener';
    }
    source.append(link);
    box.append(source);
    return box;
  }
  function submit(question) {
    if (displayRecord(question)) return;
    const response = [...$('question-card').querySelectorAll('input[name="option"]:checked')]
      .map((input) => Number(input.value)).sort((a, b) => a - b);
    const result = grade(question, response);
    saved[question.id] = { response, ...result, updated: Date.now() };
    write(storageKey, saved);
    state.singleRetryId = null;
    state.pinCurrent = question.id;
    if (state.retryActive) {
      state.retryDone[question.id] = true;
      persistRetry();
    }
    render(true);
  }
  function renderQuestion(question) {
    const card = $('question-card');
    card.replaceChildren();
    if (!question) {
      card.append(element('h3', 'question-title', '조건에 맞는 문제가 없습니다.'));
      card.append(element('p', 'question-translation', '필터를 바꾸거나 다른 학습 모드를 선택하세요.'));
      return;
    }
    const record = displayRecord(question);
    const meta = element('div', 'question-meta');
    meta.append(element('span', 'meta-chip', `${question.unit}단원`));
    meta.append(element('span', 'meta-chip type', question.reportedExample ? '수강생 제보 기반 재구성' : '총집편 기반 예상문제'));
    meta.append(element('span', 'meta-chip', question.topic));
    card.append(meta);
    card.append(element('h3', 'question-title', question.prompt));
    const area = element('div', 'answer-area');
    area.append(element('span', 'answer-label', '해당하는 보기를 모두 선택하세요. 정답 개수는 공개하지 않습니다.'));
    const options = element('div', 'option-list');
    question.options.forEach((option, index) => {
      const label = element('label', 'option');
      const input = element('input');
      input.type = 'checkbox';
      input.name = 'option';
      input.value = String(index);
      input.checked = Boolean(record?.response.includes(index));
      input.disabled = Boolean(record);
      label.append(input);
      label.append(element('span', 'option-key', String(index + 1)));
      label.append(element('span', 'option-en', option));
      options.append(label);
    });
    area.append(options);
    const actions = element('div', 'question-actions');
    if (!record) {
      const button = element('button', 'submit-button', '정답 제출');
      button.type = 'button';
      button.id = 'submit-answer';
      button.setAttribute('aria-keyshortcuts', 'Enter');
      button.addEventListener('click', () => submit(question));
      actions.append(button);
      actions.append(element('span', 'hint-text', '1~4 보기 전환 · Enter 제출'));
    } else {
      const button = element('button', 'outline-button', '이 문제 다시 풀기');
      button.type = 'button';
      button.addEventListener('click', () => { state.singleRetryId = question.id; render(true); });
      actions.append(button);
    }
    area.append(actions);
    card.append(area);
    if (record) card.append(renderResult(question, record));
  }
  function render(keepCurrent = false) {
    refreshStats();
    const list = filteredQuestions();
    if (!keepCurrent && !list.some((question) => question.id === state.currentId)) state.currentId = list[0]?.id || null;
    if (keepCurrent && !list.some((question) => question.id === state.currentId)) state.currentId = list[0]?.id || null;
    state.pinCurrent = null;
    const index = list.findIndex((question) => question.id === state.currentId);
    $('position-label').textContent = index >= 0 ? `문제 ${index + 1} / ${list.length}` : '문제 0 / 0';
    $('prev-button').disabled = index <= 0;
    $('next-button').disabled = index < 0 || index >= list.length - 1;
    $('retry-all-button').hidden = state.mode !== 'all' || state.retryActive || !questions.some((question) => saved[question.id]);
    $('retry-wrong-button').hidden = state.mode !== 'wrong' || state.retryActive || !questions.some((question) => saved[question.id]?.correct === false);
    for (const button of document.querySelectorAll('[data-mode]')) {
      button.classList.toggle('is-active', button.dataset.mode === state.mode);
    }
    for (const [id, mode] of [['reset-order-button', 'original'], ['content-order-button', 'content'], ['shuffle-button', 'shuffle']]) {
      $(id).classList.toggle('is-active', orderMode === mode);
      $(id).disabled = state.retryActive;
    }
    renderList(list);
    renderQuestion(list[index]);
  }
  function move(step) {
    const list = filteredQuestions();
    const index = list.findIndex((question) => question.id === state.currentId);
    const next = list[index + step];
    if (!next) return;
    state.currentId = next.id;
    state.singleRetryId = null;
    persistRetry();
    render(true);
    scrollToQuestion();
  }

  for (let unit = 1; unit <= 6; unit++) {
    const option = element('option', '', `${unit}단원`);
    option.value = String(unit);
    $('topic-filter').append(option);
  }
  document.querySelectorAll('[data-mode]').forEach((button) => button.addEventListener('click', () => {
    if (state.retryActive) stopRetry();
    state.mode = button.dataset.mode;
    state.singleRetryId = null;
    state.pinCurrent = null;
    render();
  }));
  $('topic-filter').addEventListener('change', (event) => { state.unit = event.target.value; render(); });
  $('search-input').addEventListener('input', (event) => { state.search = event.target.value; render(); });
  $('retry-all-button').addEventListener('click', () => startRetry(orderedQuestions().map((question) => question.id)));
  $('retry-wrong-button').addEventListener('click', () => startRetry(filteredQuestions().map((question) => question.id)));
  $('reset-order-button').addEventListener('click', () => setOrder('original'));
  $('content-order-button').addEventListener('click', () => setOrder('content'));
  $('shuffle-button').addEventListener('click', () => setOrder('shuffle'));
  $('prev-button').addEventListener('click', () => move(-1));
  $('next-button').addEventListener('click', () => move(1));
  $('start-button').addEventListener('click', () => {
    if (!state.retryActive) {
      const first = orderedQuestions().find((question) => !saved[question.id]);
      if (first) state.currentId = first.id;
    }
    state.mode = state.retryActive ? state.mode : 'all';
    state.unit = '';
    state.search = '';
    $('topic-filter').value = '';
    $('search-input').value = '';
    render(true);
    scrollToQuestion();
  });
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const active = document.activeElement;
    if (active?.matches('input[type="search"], textarea, select, [contenteditable="true"]')) return;
    const question = byId.get(state.currentId);
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    } else if (/^[1-4]$/.test(event.key) && question && !displayRecord(question)) {
      const checkbox = $('question-card').querySelector(`input[name="option"][value="${Number(event.key) - 1}"]`);
      if (checkbox) {
        event.preventDefault();
        checkbox.checked = !checkbox.checked;
      }
    } else if (event.key === 'Enter' && question && !displayRecord(question)) {
      event.preventDefault();
      submit(question);
    }
  });
  render();
})();
