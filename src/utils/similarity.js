import { tokenizeWords, tokenize } from './tokenizer.js';
const words=s=>tokenizeWords(s).filter(t=>/[\p{L}\p{N}]/u.test(t.text)).map(t=>t.normalized);
export function compareSentences(a,b,mode='word') {
  const A=words(a), B=words(b), sa=new Set(A), sb=new Set(B), shared=[...sa].filter(x=>sb.has(x)), uniqueA=[...sa].filter(x=>!sb.has(x)), uniqueB=[...sb].filter(x=>!sa.has(x));
  const tokensA=tokenize(a,mode).map(t=>t.normalized), tokensB=tokenize(b,mode).map(t=>t.normalized);
  const sharedTokens=[...new Set(tokensA)].filter(t=>new Set(tokensB).has(t));
  const overlap=sa.size+sb.size-shared.length ? 100*shared.length/(sa.size+sb.size-shared.length):0;
  const cosine=()=>{const all=[...new Set([...A,...B])], va=all.map(w=>A.filter(x=>x===w).length), vb=all.map(w=>B.filter(x=>x===w).length);const d=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);return d(va,vb)/(Math.sqrt(d(va,va)*d(vb,vb))||1)};
  return {shared,uniqueA,uniqueB,sharedTokens,tokenDifference:Math.abs(tokensA.length-tokensB.length),overlap,score:Math.round(cosine()*100)};
}
