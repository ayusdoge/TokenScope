const read=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key));return v??fallback;}catch{return fallback;}};
export const loadVocabulary=()=>read('tokenscope.vocabulary',{});
export const loadHistory=()=>read('tokenscope.history',[]);
export const saveVocabulary=value=>localStorage.setItem('tokenscope.vocabulary',JSON.stringify(value));
export const saveHistory=value=>localStorage.setItem('tokenscope.history',JSON.stringify(value));
