// Educational tokenizer utilities. Offsets always point back to the original text.
export const WORD_RE = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)?|[^\s\p{L}\p{N}]/gu;
export function tokenizeWords(text) {
  return [...text.matchAll(WORD_RE)].map((m, i) => ({ text: m[0], start: m.index, end: m.index + m[0].length, position: i + 1, normalized: m[0].toLowerCase() }));
}
// A deliberately small, deterministic BPE-style simulation. Common pieces are reusable,
// but this is not an implementation of any production tokenizer.
const PIECES = ['tion','ing','able','ment','ness','less','ful','ous','ive','ed','er','es','ly','un','re','pre','king','queen','dog','cat','puppy','apple','code','soft','ware','the','ch','sh','th'];
function splitWord(word) {
  let rest = word, result = [], guard = 0;
  while (rest && guard++ < 32) {
    const piece = PIECES.filter(p => rest.toLowerCase().startsWith(p) && p.length < rest.length).sort((a,b)=>b.length-a.length)[0];
    if (piece) { result.push(rest.slice(0, piece.length)); rest = rest.slice(piece.length); }
    else {
      const suffix = PIECES.filter(p => rest.toLowerCase().endsWith(p) && p.length < rest.length).sort((a,b)=>b.length-a.length)[0];
      if (suffix && rest.length >= 6) { result.push(rest.slice(0, -suffix.length), rest.slice(-suffix.length)); rest = ''; }
      else if (rest.length > 6) { const cut=Math.ceil(rest.length / 2); result.push(rest.slice(0, cut)); rest = rest.slice(cut); }
      else { result.push(rest); rest = ''; }
    }
  }
  return result;
}
export function tokenize(text, mode = 'word') {
  const words = tokenizeWords(text), out = [];
  for (const word of words) {
    const pieces = mode === 'machine' && /[\p{L}\p{N}]/u.test(word.text) ? splitWord(word.text) : [word.text];
    let offset = word.start;
    for (const piece of pieces) { out.push({ text: piece, start: offset, end: offset + piece.length, position: out.length + 1, normalized: piece.toLowerCase() }); offset += piece.length; }
  }
  return out;
}
export function tokenId(token, vocabulary) {
  const key = token.normalized;
  if (vocabulary[key]) return vocabulary[key];
  let h = 2166136261; for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0) % 900000 + 100000;
}
