import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E={};
'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').forEach(c=>E[c]={e:c});
const e=v=>v&&v.e,F=Math.floor,fi=x=>Number.isFinite(x)?x:N,J=E['#VALUE!'],N=E['#NUM!'],H=E['#N/A'],D=E['#DIV/0!'],Q=E['#CIRC!'];
const DD=new Date(0);
let C=[],M,U;
const g=k=>{const x=C[k];return!x?null:!x.f?x.v:x.c?Q:x.v};
const V=x=>x[0]-x[2]||x[1]-x[3]?J:g(x[1]*32+x[0]);
const S=x=>{const o=[];for(let r=x[1];r<=x[3];r++)for(let c=x[0];c<=x[2];c++)o.push(g(r*32+c));return o};
const NRE=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v===null?0:e(v)?v:(M=NRE.exec(v))?M[2]?+M[1]/100:+M[1]:J;
const tx=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+(+v.toPrecision(15));
const bl=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?v!==0:(U=v.toUpperCase())==='TRUE'||U==='FALSE'?U==='TRUE':J;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,o)=>v==null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const od=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x!==1)return a<b?-1:a>b?1:0;M=a.toLowerCase();U=b.toLowerCase();return M<U?-1:M>U?1:0};
const lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x===null||e(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const W=x=>{const v=n(ev(x));return e(v)?v:Math.trunc(v)};
const ns=a=>{const o=[];for(const x of a){if(x[0]===1){for(const v of S(x[1]))if(e(v))return v;else if(v===+v)o.push(v)}else{const v=n(ev(x));if(e(v))return v;o.push(v)}}return o};
const sm=(a,f)=>{const x=ns(a);return e(x)?x:f(x.reduce((s,v)=>s+v,0),x.length)};
const ar=(a,l,h)=>a.length<l||a.length>h?J:0;
const mm=(a,f)=>{const x=ns(a);return e(x)?x:x.length?f(...x):0};
const sd=l=>a=>{if(ar(a,1,2))return J;const t=tx(ev(a[0]));if(e(t))return t;const q=a.length===2?W(a[1]):1;if(e(q))return q;if(q<0)return J;return l?t.slice(0,q):q===0?'':t.slice(-q)};
const pt=k=>a=>{if(ar(a,1,1))return J;let q=n(ev(a[0]));if(e(q))return q;q=F(q);if(q<61||q>2958465)return N;DD.setTime((q-25569)*864e5);return[DD.getUTCFullYear(),DD.getUTCMonth()+1,DD.getUTCDate()][k]};
const FN={SUM:a=>sm(a,s=>fi(s)),AVERAGE:a=>sm(a,(s,k)=>k?fi(s/k):D),MIN:a=>mm(a,Math.min),MAX:a=>mm(a,Math.max),COUNT:a=>{let k=0;for(const x of a)if(x[0]===1){for(const v of S(x[1]))if(v===+v)k++}else{const v=ev(x);if(v!=null&&!e(v)&&(typeof v!='string'||!e(n(v))))k++}return k},IF:a=>{if(ar(a,2,3))return J;const c=bl(ev(a[0]));return e(c)?c:ev(c?a[1]:a.length===3?a[2]:[0,false])},VLOOKUP:a=>{if(ar(a,3,4))return J;const v=ev(a[0]);if(e(v)||v==null)return e(v)?v:H;if(a[1][0]!==1)return J;const c=W(a[2]);if(e(c))return c;const p=a.length===4?bl(ev(a[3])):true;if(e(p))return p;if(c<1)return J;const q=a[1][1];if(c>q[2]-q[0]+1)return E['#REF!'];const k=lk(v,S([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?H:g((q[1]+k)*32+q[0]+c-1)},INDEX:a=>{if(ar(a,2,3))return J;if(a[0][0]!==1)return J;const q=a[0][1];let r=W(a[1]),c=a.length===3?W(a[2]):1;if(e(r))return r;if(e(c))return c;if(a.length<3&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return J;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E['#REF!'];return g((q[1]+r-1)*32+q[0]+c-1)},MATCH:a=>{if(ar(a,2,3))return J;const v=ev(a[0]);if(e(v)||v==null)return e(v)?v:H;if(a[1][0]!==1)return J;let t=a.length===3?W(a[2]):1;if(e(t))return t;t=Math.sign(t);const q=a[1][1];if(q[1]!==q[3]&&q[0]!==q[2])return H;const k=lk(v,S(q),t);return k<0?H:k+1},CONCAT:a=>{let s='';for(const x of a)for(const v of x[0]===1?S(x[1]):[ev(x)]){const t=tx(v);if(e(t))return t;s+=t}return s},LEFT:sd(1),RIGHT:sd(0),LEN:a=>{if(ar(a,1,1))return J;const t=tx(ev(a[0]));return e(t)?t:t.length},DATE:a=>{if(ar(a,3,3))return J;const p=a.map(W),b=p.find(e);if(b)return b;const[y,m,dd]=p;if(y<1900||y>9999)return N;const mo=y*12+m-1,yy=F(mo/12),s=DD.setUTCFullYear(yy,mo%12,1,0,0,0,0)/864e5+25569+dd-1;return s>=61&&s<=2958465?s:N},YEAR:pt(0),MONTH:pt(1),DAY:pt(2)};
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function sc(s){const t=[];let m,k;RX.lastIndex=0;while(m=RX.exec(s)){k=0;while(m[++k]===undefined);t.push([k-1,m[k]])}return t}
function cp(src){
const T=sc(src);let p=0;const rc=[];
const isO=v=>p<T.length&&T[p][0]===4&&T[p][1]===v;
function pr(mp){
let a=prim();
for(;;){const t=T[p];if(!t||t[0]!==4)break;const q='112233445'['=<>&+-*/^'.indexOf(t[1][0])];if(!q||q<mp)break;p++;a=[4,t[1],a,pr(+q+1)]}
return a}
function prim(){
let a;
if(isO('-')||isO('+'))a=[2,T[p++][1],prim()];
else{
const t=T[p++];
if(t[0]===0)a=[0,+t[1]];
else if(t[0]===1)a=[0,t[1].slice(1,-1).replaceAll('""','"')];
else if(t[0]===2){const s=t[1].replaceAll('$',''),i=s.indexOf(':'),A=[s.charCodeAt(0)-64,+s.slice(1,i<0?9:i)],B=i<0?A:[s.charCodeAt(i+1)-64,+s.slice(i+2)],q=[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];rc.push(q);a=[1,q]}
else if(t[0]===3){const w=t[1].toUpperCase();a=isO('(')?call(w):[0,w==='TRUE'?true:w==='FALSE'?false:E['#NAME?']]}
else{a=pr(1);isO(')')&&p++}}
while(isO('%')){p++;a=[3,a]}
return a}
function call(w){
p++;
const a=[];
if(!isO(')'))for(;;){a.push(pr(1));if(!isO(','))break;p++}
isO(')')&&p++;
return FN[w]?[5,w,a]:[0,E['#NAME?']]}
return{code:pr(1),rc}}
function ev(x){
const k=x[0];
if(k<2)return k?V(x[1]):x[1];
if(k===2){const v=ev(x[2]);return x[1]==='+'?v:(u=>e(u)?u:-u||0)(n(v))}
if(k===3){const v=n(ev(x[1]));return e(v)?v:v/100}
if(k===4){const a=ev(x[2]),b=ev(x[3]),o=x[1];
if(o==='&'){const s=tx(a);if(e(s))return s;const t=tx(b);return e(t)?t:s+t}
if(o[0]>='<'&&o[0]<='>'){if(e(a))return a;if(e(b))return b;const d=od(a,b);return[d===0,d!==0,d<0,d>0,d<=0,d>=0][['=','<>','<','>','<=','>='].indexOf(o)]}
const u=n(a);if(e(u))return u;const v=n(b);if(e(v))return v;
if(o==='^'){if(!u&&!v)return N;if(!u&&v<0)return D;const q=Math.pow(u,v);return Number.isNaN(q)?N:fi(q)}
if(o==='/')return!v?D:fi(u/v);
return fi(o==='+'?u+v:o==='-'?u-v:u*v)}
return FN[x[1]](x[2])}
const cf=s=>s[0]=="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v===0?0:v);
for(const id of fs.readdirSync(I).sort()){
C=[];const order=[];
for(const line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!line)continue;const[ref,s]=line.split('\t');
const c=ref.charCodeAt(0)-64,r=+ref.slice(1),k=r*32+c;
if(s[0]==='='){const q=cp(s.slice(1));C[k]={f:1,code:q.code,rc:q.rc,ref};order.push(k)}
else C[k]={v:cf(s)}}
for(const k of order){const x=C[k];x.dp=[];
for(const q of x.rc)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const k2=r*32+c;if(C[k2]?.f)x.dp.push(k2)}}
for(const k of order){const x=C[k],sn=new Set(),sk=x.dp.slice();let cc=false;
while(sk.length){const q=sk.pop();if(q===k){cc=true;break}if(!sn.has(q)){sn.add(q);if(C[q])sk.push(...C[q].dp)}}
x.c=cc}
let lf=order.filter(k=>!C[k].c);
while(lf.length){const nx=[];for(const k of lf){const x=C[k];let ok=true;
for(const q of x.dp)if(C[q]?.f&&!C[q].c&&!C[q].d){ok=false;break}
if(ok){const v=ev(x.code);x.v=v===null?0:v;x.d=1}else nx.push(k)}
if(nx.length===lf.length)break;lf=nx}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',order.map(k=>C[k].ref+'\t'+fm(C[k].c?Q:C[k].v)+'\n').join(''))}
