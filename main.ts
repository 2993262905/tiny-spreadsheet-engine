import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const er=c=>({e:c}),ie=v=>v&&typeof v=='object'&&v.e;
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
let m;
const N=v=>typeof v=='number'?v:v==null?0:ie(v)?v:typeof v=='boolean'?+v:(m=R.exec(v))?m[2]?m[1]/100:+m[1]:er('#VALUE!');
const S=v=>typeof v=='string'?v:v==null?'':ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:ie(v)?v:v==null?false:typeof v=='number'?!!v:(m=v.toUpperCase())=='TRUE'?true:m=='FALSE'?false:er('#VALUE!');
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const D=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const Q=(a,b)=>{if(a==null)a=D(b);else if(b==null)b=D(a);const x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const Y=(a,b)=>a!=null&&b!=null&&!ie(a)&&!ie(b)&&K(a)==K(b);
const E0=-2209161600000;
const C=(z,k)=>{const d=new Date(E0+z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){
 const t=[];let x;TK.lastIndex=0;
 while(x=TK.exec(s)){let k=1;while(!x[k])k++;t.push([k,x[k]]);}
 let i=0;
 const op=v=>t[i]&&t[i][1]==v;
 const LV=['=<><=>=','&','+-','*/','^'];
 const pr=()=>{
  const x=t[i++];
  if(x[0]<3)return['l',x[0]==1?+x[1]:x[1].slice(1,-1).replace(/""/g,'"')];
  if(x[0]==3){
   const p=x[1].replace(/\$/g,'').split(':'),a=p[0],b=p[1]||a,u=a.charCodeAt(0)-64,v=b.charCodeAt(0)-64,w=+a.slice(1),z=+b.slice(1);
   return p[1]?['g',u<v?u:v,w<z?w:z,u<v?v:u,w<z?z:w]:['r',u,w];
  }
  if(x[0]==4){
   const w=x[1].toUpperCase();
   if(op('(')){i++;const a=[];if(!op(')')){for(a.push(ex(0));op(',');a.push(ex(0)))i++;}i++;return['f',w,a];}
   return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['x',w];
  }
  const e=ex(0);return i++,e;
 };
 const un=()=>op('-')|op('+')?['n',t[i++][1],un()]:pr();
 const pc=()=>{let a=un();while(op('%')){i++;a=['p',a];}return a;};
 const ex=k=>{let a=k>4?pc():ex(k+1);while(k<5&&t[i]&&LV[k].includes(t[i][1]))a=['b',t[i++][1],a,ex(k+1)];return a;};
 return ex(0);
}
function W(text){
 const cs={},od=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,ct]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),f=ct[0]=='=',x={c,r,f};
  if(f){x.a=P(ct.slice(1));od.push([c,r,ref]);}
  else x.v=ct[0]==="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
  cs[r*32+c]=x;
 }

 const fi=x=>isFinite(x)?x:er('#NUM!');
 const V=(c,r)=>{
  const x=cs[r*32+c];
  if(!x)return null;
  if(!x.f)return x.v;
  if(x.b)return er('#CIRC!');
  if(x.v==null){x.b=1;x.v=X(x.a)??0;x.b=0;}
  return x.v;
 };
 const G=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
 const A=(q,e)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=(e||q[3]);c++)o.push(V(c,r));return o;};
 const L=(v,l,t)=>{let d=-1;for(let k=0;k<l.length;k++){if(!Y(l[k],v))continue;const o=Q(l[k],v);if(!t){if(!o)return k;}else if(o*t<=0)d=k;else break;}return d;};
 const H=v=>ie(v)?v:Math.trunc(v),cn=(a,l,h)=>a.length>=l&&a.length<=h;
 const FN={};
 const ag=(a,k)=>{const x=[];for(const y of a){const q=G(y);for(const v of q!==null?A(q):[N(X(y))]){if(ie(v))return v;if(typeof v=='number')x.push(v);}}if(!x.length)return k==3?er('#DIV/0!'):0;let s=0,l=1/0,h=-1/0;for(const v of x){s+=v;if(v<l)l=v;if(v>h)h=v;}return k==0?fi(s):k==3?fi(s/x.length):k==1?l:h;};
 for(const[k,v]of[['SUM',0],['AVERAGE',3],['MIN',1],['MAX',2]])FN[k]=a=>ag(a,v);
 FN.COUNT=a=>{let n=0;for(const x of a){const q=G(x);if(q!==null){for(const v of A(q))n+=typeof v=='number';continue;}const v=X(x);n+=typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!ie(N(v)));}return n;};
 FN.IF=a=>{if(!cn(a,2,3))return er('#VALUE!');const c=B(X(a[0]));if(ie(c))return c;return c?X(a[1]):a.length==3?X(a[2]):false;};
 const vm=a=>{const v=X(a[0]);if(ie(v))return v;if(v==null)return er('#N/A');const q=G(a[1]);if(q==null)return er('#VALUE!');return[v,q];};
 FN.VLOOKUP=a=>{if(!cn(a,3,4))return er('#VALUE!');const w=vm(a);if(ie(w))return w;const[v,q]=w;const c=H(N(X(a[2])));if(ie(c))return c;const p=a.length==4?B(X(a[3])):true;if(ie(p))return p;if(c<1)return er('#VALUE!');if(c>q[3]-q[1]+1)return er('#REF!');const k=L(v,A(q,q[1]),p?1:0);return k<0?er('#N/A'):V(q[1]+c-1,q[2]+k);};
 FN.INDEX=a=>{if(!cn(a,2,3))return er('#VALUE!');const q=G(a[0]);if(q==null)return er('#VALUE!');let r=H(N(X(a[1])));if(ie(r))return r;let c=1;if(a.length==3){c=H(N(X(a[2])));if(ie(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return er('#VALUE!');if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return er('#REF!');return V(q[1]+c-1,q[2]+r-1);};
 FN.MATCH=a=>{if(!cn(a,2,3))return er('#VALUE!');const w=vm(a);if(ie(w))return w;const[v,q]=w;let t=1;if(a.length==3){t=H(N(X(a[2])));if(ie(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return er('#N/A');const k=L(v,A(q),t);return k<0?er('#N/A'):k+1;};
 FN.CONCAT=a=>{let s='';for(const x of a){const q=G(x);for(const v of q!==null?A(q):[X(x)]){const t=S(v);if(ie(t))return t;s+=t;}}return s;};
 const sd=(a,l)=>{
  if(!cn(a,1,2))return er('#VALUE!');
  const t=S(X(a[0]));if(ie(t))return t;
  const n=a.length==2?H(N(X(a[1]))):1;if(ie(n))return n;
  if(n<0)return er('#VALUE!');
  return l?t.slice(0,n):n==0?'':t.slice(-n);
 };
 FN.LEFT=a=>sd(a,1);FN.RIGHT=a=>sd(a,0);
 FN.LEN=a=>{if(!cn(a,1,1))return er('#VALUE!');const t=S(X(a[0]));return ie(t)?t:t.length;};
 FN.DATE=a=>{if(!cn(a,3,3))return er('#VALUE!');const p=a.map(x=>H(N(X(x))));const e=p.find(ie);if(e)return e;const[y,mo,d]=p;if(y<1900||y>9999)return er('#NUM!');const s=(Date.UTC(y,mo-1,1)-E0)/864e5+(d-1);return s<61||s>2958465?er('#NUM!'):s;};
 const pt=(a,k)=>{
  if(!cn(a,1,1))return er('#VALUE!');
  let n=N(X(a[0]));if(ie(n))return n;
  if((n=Math.floor(n))<61||n>2958465)return er('#NUM!');
  return C(n,k);
 };
 FN.YEAR=a=>pt(a,0);FN.MONTH=a=>pt(a,1);FN.DAY=a=>pt(a,2);
 function J(op,a,b){
  if(op=='&'){const s=S(a);if(ie(s))return s;const t=S(b);return ie(t)?t:s+t;}
  if('=<>'.includes(op[0])){if(ie(a))return a;if(ie(b))return b;const o=Q(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
  const x=N(a);if(ie(x))return x;const y=N(b);if(ie(y))return y;
  if(op!='^'){if(op=='/')return y==0?er('#DIV/0!'):fi(x/y);return fi(op=='+'?x+y:op=='-'?x-y:x*y);}
  if(x==0)return y==0?er('#NUM!'):y<0?er('#DIV/0!'):0;
  const p=Math.pow(x,y);
  return p!=p?er('#NUM!'):fi(p);
 }
 function X(n){
  const k=n[0];
  if(k=='l')return n[1];
  if(k=='r')return V(n[1],n[2]);
  if(k=='g')return er('#VALUE!');
  if(k=='x')return er('#NAME?');
  if(k=='n'){const v=X(n[2]);if(n[1]=='+')return v;const x=N(v);return ie(x)?x:-x;}
  if(k=='p'){const x=N(X(n[1]));return ie(x)?x:x/100;}
  if(k=='f'){const f=FN[n[1]];return typeof f=='function'?f(n[2]):er('#NAME?');}
  return J(n[1],X(n[2]),X(n[3]));
 }
 const Z=v=>ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
 return od.map(q=>q[2]+'\t'+Z(V(q[0],q[1]))+'\n').join('');
}
for(const id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
