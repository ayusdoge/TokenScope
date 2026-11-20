const VOWELS = new Set('aeiou');
export function spellingFeatures(word) {
  const s = word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''), chars = [...s];
  if (!chars.length) return Array(16).fill(0);
  const vowels = chars.filter(c => VOWELS.has(c)).length;
  const repeats = chars.reduce((n,c,i)=>n+(i>0&&c===chars[i-1]?1:0),0);
  const grams = Array(8).fill(0); const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
  for (let i=0;i<Math.max(1,s.length-2);i++) { let h=0; for(const c of s.slice(i,i+3)) h=(h*31+c.charCodeAt(0))>>>0; grams[h%8]++; }
  return [chars.length/14,vowels/chars.length,(chars.length-vowels)/chars.length,(alphabet.indexOf(chars[0])+1)/36,(alphabet.indexOf(chars.at(-1))+1)/36,repeats/Math.max(1,chars.length-1),...grams.map(v=>v/Math.max(1,s.length-2)),(s.includes('tion')?1:0),(s.includes('ing')?1:0)];
}
