// Context vectors are co-occurrence profiles built from the sentences in view.
// Nearby words contribute more than distant words; no neural model is involved.
import { tokenizeWords } from './tokenizer.js';
export function contextVectors(sentences) {
  const docs = sentences.map(text => tokenizeWords(text).filter(t=>/[\p{L}\p{N}]/u.test(t.text)).map(t=>t.normalized));
  const vocab = new Set(docs.flat()); const terms = [...vocab]; const idx = new Map(terms.map((w,i)=>[w,i]));
  const vectors = new Map(terms.map(w=>[w,Array(terms.length).fill(0)]));
  docs.forEach(doc => doc.forEach((w,i) => { for(let j=0;j<doc.length;j++) if(i!==j) vectors.get(w)[idx.get(doc[j])] += 1 / Math.abs(i-j); }));
  return vectors;
}
