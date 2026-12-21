// SPDX-License-Identifier: MIT
// Ported and adapted from three projects. See CREDITS.md and licenses/.
(function (root) {
  'use strict';

  // Spencer Harston, sphars/math-sheets, src/generator.ts
  class SeededRNG {
    constructor(seed) { this.seed = seed; }
    random() {
      const x = Math.sin(this.seed++) * 10000;
      return x - Math.floor(x);
    }
    nextInt(min, max) {
      const lo = Math.ceil(min);
      return Math.floor(this.random() * (Math.floor(max) - lo + 1) + lo);
    }
  }

  // Wout Dispa, WD80/mathsheets, generateDeck. Keep only the selected
  // formats. Enumerate valid pairs before sampling, without DOM dependencies.
  function decks(max) {
    const add = [], sub = [], seq = [];
    for (let a = 1; a <= max; a++) {
      for (let b = 1; b <= max; b++) {
        for (const op of ['+', '−']) {
          const res = op === '+' ? a + b : a - b;
          if (res < 0 || res > max) continue;
          (op === '+' ? add : sub).push({a, op, b, res});
        }
      }
    }
    const maxStep = Math.min(12, Math.floor(max / 3));
    for (let start = 0; start <= max; start++) {
      for (let step = -maxStep; step <= maxStep; step++) {
        if (!step) continue;
        const terms = [start, start + step, start + 2 * step, start + 3 * step];
        if (terms.some(t => t < 0 || t > max)) continue;
        seq.push(terms);
      }
    }
    return {add, sub, seq};
  }

  // Sugeng Supriyadi, wongpinter/inktrace, practiceContent.ts.
  // Generalise the word shuffle to all exercise decks.
  function shuffled(items, rng) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = rng.nextInt(0, i);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function parseWordListInput(input) {
    return input.normalize('NFC').split(/[\s,]+/u).filter(word => word.length > 0);
  }
  function generateNamePracticeText(name, repetitions) {
    return Array(repetitions).fill(name.trim()).join('   ');
  }

  function build(max, seed) {
    if (![10, 20, 50, 100].includes(max) || !Number.isInteger(seed) ||
        seed < 1 || seed > 9999) throw new RangeError('Invalid worksheet parameters');
    const rng = new SeededRNG(seed * 100000);
    const pool = decks(max);
    const add = shuffled(pool.add, rng);
    const sub = shuffled(pool.sub, rng);
    const mix = (start, end) => shuffled(
      add.slice(start, end).concat(sub.slice(start, end)), rng
    );
    const sums = mix(0, 6);
    const gaps = mix(6, 9);
    const comparisons = [];
    for (const sign of ['<', '=', '>']) {
      const pairs = [];
      for (let a = 0; a <= max; a++) {
        for (let b = 0; b <= max; b++) {
          if ((a === b ? '=' : a < b ? '<' : '>') === sign) pairs.push({a,b,sign});
        }
      }
      comparisons.push(...shuffled(pairs, rng).slice(0,3));
    }
    const series = shuffled(pool.seq, rng).slice(0,8).map((terms,i) => ({
      terms, blank: i < 4 ? 3 : rng.nextInt(0,2)
    }));
    return {sums, gaps, comparisons: shuffled(comparisons, rng), series};
  }
  const api = {build, parseWordListInput, generateNamePracticeText};
  if (typeof module !== 'undefined') module.exports = api;
  else root.Practice = api;
})(globalThis);
