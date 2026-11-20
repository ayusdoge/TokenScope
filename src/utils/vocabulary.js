import { tokenizeWords } from './tokenizer.js';
export function analyzeVocabulary(text, vocabulary = {}) {
  const tokens = tokenizeWords(text).filter(t => /[\p{L}\p{N}]/u.test(t.text));
  const counts = new Map();
  tokens.forEach(t => counts.set(t.normalized, (counts.get(t.normalized) || 0) + 1));
  const rows = [...counts].map(([word, frequency]) => ({ word, id: vocabulary[word] || '—', frequency, percentage: tokens.length ? frequency / tokens.length * 100 : 0 }));
  return { wordCount: tokens.length, uniqueCount: counts.size, repeated: tokens.length - counts.size, rows, tokens };
}
export function addToVocabulary(text, current) {
  const next = { ...current };
  let nextId = Math.max(0, ...Object.values(next).map(value => Number.parseInt(value, 10) || 0)) + 1;
  for (const t of tokenizeWords(text)) if (/[\p{L}\p{N}]/u.test(t.text) && !next[t.normalized]) next[t.normalized] = String(nextId++).padStart(3, '0');
  return next;
}
