import fs from'node:fs';
const U=process.env,I=U.MAKEFUN_INPUT_DIR||'/input',O=U.MAKEFUN_OUTPUT_DIR||'/output';
const J=e=>({e});const D0=J('#DIV/0!'),V0=J('#VALUE!'),R0=J('#REF!'),N0=J('#NAME?'),A0=J('#N/A'),U0=J('#NUM!'),C0=J('#CIRC!');
const E=v=>v&&typeof v==='object'&&v.e!==undefined,fin=x=>Number.isFinite(x)?x:U0;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){s=s.trim();const t=[];let m;TK.lastIndex=0;while(TK.lastIndex<s.length){if(!(m=TK.exec(s)))throw 0;t.push(m)}let i=0;const o=v=>t[i]?.[5]===v;
const B=(n,a)=>()=>{let x=n();while(a.includes(t[i]?.[5]))x=['b',t[i++][5],x,n()];return x};
const A=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const q=x[3].replaceAll('$','').split(':').map(w=>[w.charCodeAt(0)-64,+w.slice(1)]);return q.length<2?['r',q[0][0],q[0][1]]:['g',Math.min(q[0][0],q[1][0]),Math.min(q[0][1],q[1][1]),Math.max(q[0][0],q[1][0]),Math.max(q[0][1],q[1][1])]}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++,a.push(C()));i++;return['f',w,a]}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w]}
const e=C();return i++,e};
const U2=()=>o('-')||o('+')?['n',t[i++][5],U2()]:A();
const W=B(()=>{let a=U2();for(;o('%');i++)a=['p',a];return a},['^']),M=B(W,['*','/']),D=B(M,['+','-']),K=B(D,['&']),C=B(K,['=','<>','<','>','<=','>=']);
const r=C();if(t[i])throw 0;return r}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:v===null?0:E(v)?v:typeof v==='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V0)(NT.exec(v));
const T=v=>v===v+''?v:v===null?'':E(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
const G=v=>typeof v==='boolean'?v:E(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V0)(v.toUpperCase());
const R=v=>v===+v?0:v===v+''?1:2;
const Z=(a,b)=>a===null?(b===+b?0:b===b+''?'':false):a;
const Y=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
function S(text){const cells={},forms=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),cell={c,r,ref};
if(s[0]==='='){cell.ast=P(s.slice(1));forms.push(cell)}
else cell.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells[r*32+c]=cell}
const dp=f=>{const o=[],q=[f.ast];while(q.length){const n=q.pop(),k=n[0];if(k==='r'){const g=cells[n[2]*32+n[1]];if(g&&g.ast)o.push(g)}else if(k==='g'){for(const g of forms)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}else{const c=k==='f'?n[2]:k==='b'?[n[2],n[3]]:k==='n'?[n[2]]:k==='p'?[n[1]]:[];for(const x of c)q.push(x)}}return o};
const circ=new Set();
outer:for(const f of forms){const s=new Set(),q=[f];while(q.length){const v=q.pop();for(const g of dp(v))if(g===f){circ.add(f);continue outer}else if(!s.has(g)){s.add(g);q.push(g)}}}
const val=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(x.ast){if(circ.has(x))return C0;if(x.v===undefined)x.v=ev(x.ast)??0}return x.v};
const rc=q=>q[0]==='g'?q:q[0]==='r'?['g',q[1],q[2],q[1],q[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o};
const nu=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?co(q):[N(ev(x))]){if(E(v))return v;if(v===+v)o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;const w=R(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||R(x)!==w)continue;const o=Y(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const H=a=>{const v=N(ev(a));return E(v)?v:Math.trunc(v)};
const sd=(a,l)=>{if(a.length<1||a.length>2)return V0;const t=T(ev(a[0]));if(E(t))return t;const m=a.length===2?H(a[1]):1;if(E(m))return m;if(m<0)return V0;return l?t.slice(0,m):m===0?'':t.slice(-m)};
const pt=(a,k)=>{if(a.length!==1)return V0;let m=N(ev(a[0]));if(E(m))return m;m=Math.floor(m);if(m<61||m>2958465)return U0;return+new Date(864e5*(m-25569)).toISOString().slice(0,10).split('-')[k]};
const F={
SUM(a){const x=nu(a);return E(x)?x:fin(x.reduce((s,v)=>s+v,0))},
AVERAGE(a){const x=nu(a);return E(x)?x:x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D0},
MIN(a){const x=nu(a);return E(x)?x:x.length?Math.min(...x):0},
MAX(a){const x=nu(a);return E(x)?x:x.length?Math.max(...x):0},
COUNT(a){let m=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(v===+v)m++}else{const v=ev(x);if(v===+v||typeof v==='boolean')m++;else if(v===v+''&&!E(N(v)))m++}}return m},
IF(a){if(a.length<2||a.length>3)return V0;const c=G(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP(a){if(a.length<3||a.length>4)return V0;const v=ev(a[0]);if(E(v))return v;if(v===null)return A0;const q=rc(a[1]);if(!q)return V0;const c=H(a[2]);if(E(c))return c;const p=a.length===4?G(ev(a[3])):true;if(E(p))return p;if(c<1)return V0;if(c>q[3]-q[1]+1)return R0;const k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A0:val(q[1]+c-1,q[2]+k)},
INDEX(a){if(a.length<2||a.length>3)return V0;const q=rc(a[0]);if(!q)return V0;let r=H(a[1]);if(E(r))return r;let c=1;if(a.length===3){c=H(a[2]);if(E(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V0;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R0;return val(q[1]+c-1,q[2]+r-1)},
MATCH(a){if(a.length<2||a.length>3)return V0;const v=ev(a[0]);if(E(v))return v;if(v===null)return A0;const q=rc(a[1]);if(!q)return V0;let t=a.length===3?H(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return A0;const k=lk(v,co(q),t);return k<0?A0:k+1},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=T(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN(a){if(a.length!==1)return V0;const t=T(ev(a[0]));return E(t)?t:t.length},
DATE(a){if(a.length!==3)return V0;const p=a.map(H),e=p.find(E);if(e)return e;if(p[0]<1900||p[0]>9999)return U0;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:U0},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==='l')return n[1];if(k==='r')return val(n[1],n[2]);if(k==='g'||k==='m')return k==='g'?V0:N0;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return E(x)?x:x===0?0:-x}
if(k==='p'){const x=N(ev(n[1]));return E(x)?x:x/100}
if(k==='f'){const f=F[n[1]];return f?f(n[2]):N0}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t}
const ci=['=','<>','<','>','<=','>='].indexOf(o);
if(ci>=0){if(E(a))return a;if(E(b))return b;const c=Y(a,b);return[c===0,c!==0,c<0,c>0,c<=0,c>=0][ci]}
const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;
if(o==='^'){if(x===0)return y===0?U0:y<0?D0:0;const p=Math.pow(x,y);return Number.isNaN(p)?U0:fin(p)}
if(o==='/')return y===0?D0:fin(x/y);
return fin(o==='+'?x+y:o==='-'?x-y:x*y)}
const fm=v=>E(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===v+''?JSON.stringify(v):String(v);
return forms.map(f=>`${f.ref}\t${fm(val(f.c,f.r))}\n`).join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',S(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
