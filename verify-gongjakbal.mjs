import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync('gongjakbal.html', 'utf8');
const context = vm.createContext({ globalThis: {} });
for (const [, file] of html.matchAll(/<script src="([^"]+)"/g)) {
  const script = new vm.Script(fs.readFileSync(file, 'utf8'), { filename: file });
  if (file !== 'gongjakbal-app.js' && file !== 'theme.js') script.runInContext(context);
}
const data = context.globalThis;
const choices = data.GONGJAKBAL_CHOICE_QUESTIONS;
const tf = data.GONGJAKBAL_TF_QUESTIONS;
const short = data.GONGJAKBAL_SHORT_QUESTIONS;
const questions = [...choices, ...tf, ...short];
const sources = data.GONGJAKBAL_FINAL_SOURCES;
assert.deepEqual([choices.length, tf.length, short.length], [40, 40, 20]);
assert.equal(tf.filter((question) => question.correct[0] === 0).length, 20);
assert.equal(new Set(questions.map((question) => question.id)).size, 100);
assert.equal(new Set(questions.map((question) => question.prompt.normalize('NFKC').trim())).size, 100);
const latex = fs.readFileSync(sources[20].path, 'utf8');
for (const question of questions) {
  for (const field of ['id', 'prompt', 'topic', 'explanation']) {
    assert.ok(question[field]?.trim(), question.id + ': ' + field);
  }
  const source = sources[question.unit];
  assert.ok(source && fs.existsSync(source.path), question.id);
  if (question.unit === 20) {
    assert.equal(question.page, null);
    assert.ok(question.sourceSection && latex.includes(question.sourceSection), question.id);
  } else {
    assert.equal(question.page, question.unit);
    assert.ok(Number.isInteger(question.page) && question.page >= 5 && question.page <= source.pages, question.id);
  }
}
for (const question of [...choices, ...tf]) {
  const optionCount = question.type === 'tf' ? 2 : 4;
  assert.equal(question.options.length, optionCount);
  assert.equal(new Set(question.options).size, optionCount);
  assert.equal(new Set(question.correct).size, question.correct.length);
  assert.ok(question.correct.length >= 1 && question.correct.length < optionCount);
  assert.ok(question.correct.every((index) => Number.isInteger(index) && index >= 0 && index < optionCount));
  if (!question.type) {
    assert.equal(question.optionExplanations.length, 4);
    assert.ok(question.optionExplanations.every((reason) => reason.trim()));
  }
}
for (const question of short) {
  assert.equal(question.type, 'blank');
  assert.ok(question.answer.trim());
  assert.ok((question.aliases || []).every((alias) => alias.trim()));
}
for (const [response, expected] of [[[0, 2], 100], [[0], 50], [[0, 1], 0], [[0, 1, 2], 50], [[], 0]]) {
  assert.equal(data.GONGJAKBAL_SCORING.score([0, 2], response), expected);
}
console.log('공작발 100문항: 객관식 40, T/F 40, 주관식 20. 문항 구조·중복·근거 경로·채점 검사 통과.');
