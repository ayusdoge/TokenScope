// Deterministic PCA projection using power iteration on the covariance matrix.
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function normalize(v){const n=Math.sqrt(dot(v,v))||1;return v.map(x=>x/n);}
export function project2D(items) {
  if (!items.length) return [];
  const dims=Math.max(...items.map(x=>x.vector.length)), mean=Array(dims).fill(0);
  items.forEach(x=>x.vector.forEach((v,i)=>mean[i]+=v/items.length));
  const matrix=items.map(x=>Array.from({length:dims},(_,i)=>(x.vector[i]||0)-mean[i]));
  const cov=(v)=>Array.from({length:dims},(_,j)=>matrix.reduce((sum,row)=>sum+row[j]*dot(row,v),0));
  const axis=(seed)=>{let v=normalize(Array.from({length:dims},(_,i)=>Math.sin((i+1)*seed)+Math.cos(i*seed*.37)));for(let k=0;k<80;k++)v=normalize(cov(v));return v;};
  const a=axis(1.3), orthogonal=v=>normalize(v.map((x,i)=>x-dot(a,v)*a[i]));
  let b=orthogonal(axis(2.7));
  for(let k=0;k<80;k++) b=orthogonal(cov(b));
  const raw=matrix.map(row=>[dot(row,a),dot(row,b)]);
  const scale=Math.max(1,...raw.flatMap(p=>p.map(Math.abs)));
  return raw.map(([x,y])=>({x:x/scale,y:y/scale}));
}
