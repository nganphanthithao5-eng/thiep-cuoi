// Nén tên tiếng Việt thành đoạn ngắn cho link (?m=...) và giải ngược lại.
(function(){
  const T=['','́','̀','̉','̃','̣'],L=[];
  for(const v of 'aăâeêioôơuưy')for(const t of T){const c=(v+t).normalize('NFC');if(c.length===1&&c>'~')L.push(c)}
  L.push('đ');const ALL=L.concat(L.map(c=>c.toUpperCase()));
  const d36=n=>n.toString(36).padStart(2,'0');
  window.nenTen=s=>[...s.normalize('NFC').trim()].map(c=>{
    if(/[A-Za-z0-9]/.test(c))return c;
    if(c===' ')return '.';
    if(c==='+')return '~';
    const i=ALL.indexOf(c);if(i>=0)return '_'+d36(i);
    return '-'+encodeURIComponent(c).replace(/%/g,'')+'-';
  }).join('');
  window.moTen=s=>s.replace(/_([0-9a-z]{2})|-([0-9A-F]+)-|\.|~/g,(m,a,b)=>{
    if(a)return ALL[parseInt(a,36)]||'';
    if(b){try{return decodeURIComponent(b.replace(/(..)/g,'%$1'))}catch(e){return ''}}
    return m==='.'?' ':'+';
  });
})();
