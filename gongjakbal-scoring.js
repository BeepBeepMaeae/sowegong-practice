(() => {
  'use strict';
  globalThis.GONGJAKBAL_SCORING = Object.freeze({
    score(correctIndices, response) {
      const selected = [...new Set(response)].filter((index) => Number.isInteger(index) && index >= 0 && index < 4);
      const correct = selected.filter((index) => correctIndices.includes(index)).length;
      const wrong = selected.length - correct;
      return Math.max(0, (correct - wrong) / correctIndices.length) * 100;
    }
  });
})();
