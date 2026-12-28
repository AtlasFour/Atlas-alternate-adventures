// Prova di stile «gotico»: piani netti, tre toni per materia, buio condiviso.
const W=96,H=128,INK='#14111a';
class T{constructor(){this.p=new Array(W*H).fill(null);this.dy=0}
 // ingrandisce quello che si disegna dopo attorno al punto (x,y): serve alla testa
 K(x,y,a,b){this.k=x===undefined?null:[x,y,a,b||a];return this}
 v(p){return p.map(([x,y])=>{if(this.k){const[a,b,c,d]=this.k;x=a+(x-a)*c;y=b+(y-b)*d}return[x,y+this.dy]})}
 g(x,y){return x<0||y<0||x>=W||y>=H?null:this.p[y*W+x]}
 s(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)this.p[y*W+x]=c}
 // poligono; su = dipinge solo sopra questi colori
 P(c,pts,su){pts=this.v(pts);let y0=1e9,y1=-1e9;for(const[,y]of pts){y0=Math.min(y0,y);y1=Math.max(y1,y)}
  for(let y=Math.max(0,Math.floor(y0));y<=Math.min(H-1,y1);y++){const xs=[],yc=y+.5;for(let i=0;i<pts.length;i++){const[a,b]=pts[i],[d,e]=pts[(i+1)%pts.length];if((b<=yc&&e>yc)||(e<=yc&&b>yc))xs.push(a+(yc-b)/(e-b)*(d-a))}xs.sort((a,b)=>a-b);
   for(let i=0;i+1<xs.length;i+=2)for(let x=Math.ceil(xs[i]-.5);x+.5<xs[i+1];x++)if(!su||su.includes(this.g(x,y)))this.s(x,y,c)}return this}
 L(c,pts,su,w=1){pts=this.v(pts);for(let i=0;i+1<pts.length;i++){let[x,y]=pts[i].map(Math.round),[a,b]=pts[i+1].map(Math.round);const dx=Math.abs(a-x),dy=-Math.abs(b-y),sx=x<a?1:-1,sy=y<b?1:-1;let e=dx+dy;for(;;){for(let k=0;k<w;k++)if(!su||su.includes(this.g(x+k,y)))this.s(x+k,y,c);if(x===a&&y===b)break;const f=2*e;if(f>=dy){e+=dy;x+=sx}if(f<=dx){e+=dx;y+=sy}}}return this}
 D(c,pts,su){const q=new T();q.k=this.k;q.dy=this.dy;q.P('x',pts);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(q.g(x,y)&&(x+y)%2===0&&(!su||su.includes(this.g(x,y))))this.s(x,y,c);return this}
 px(c,...l){for(const[x,y]of this.v(l))this.s(x,y,c);return this}
 // luce di taglio sul bordo destro/alto della sagoma: mappa colore -> colore più chiaro
 orlo(m,sal=0){const o=this.p.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=o[y*W+x];if(!c||!m[c])continue;const r=x+1<W&&!o[y*W+x+1],u=y>0&&!o[(y-1)*W+x];if((r||u)&&(y*7+(x>>2)*3)%11>sal)this.p[y*W+x]=m[c]}return this}
 // retino a colonne dove l'ombra incontra il tono medio, come sulle stoffe pesanti
 trama(a,b,n=2){const o=this.p.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(o[y*W+x]===b&&(x+y)%2===0)for(let k=1;k<=n;k++)if(x-k>=0&&o[y*W+x-k]===a){this.p[y*W+x]=a;break}return this}
 // stoffa consumata: tagli verticali sul bordo basso e graffi chiari
 logora(cols,seme,n){sem=seme;for(let i=0;i<n;i++){const x=6+caso()*84|0;let y=H-1;while(y>60&&!cols.includes(this.g(x,y)))y--;const h=3+caso()*9|0;for(let k=0;k<h;k++){if(cols.includes(this.g(x,y-k)))this.p[(y-k)*W+x]=null;if(k<h*.5&&cols.includes(this.g(x+1,y-k)))this.p[(y-k)*W+x+1]=null}}return this}
 giro(c){const o=this.p.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!o[y*W+x]&&((x>0&&o[y*W+x-1])||(x<W-1&&o[y*W+x+1])||(y>0&&o[(y-1)*W+x])||(y<H-1&&o[(y+1)*W+x])))this.s(x,y,c);return this}}
var sem=1;const caso=()=>(sem=(sem*16807)%2147483647)/2147483647;
// orlo strappato fra due punti
const strappo=(x0,y0,x1,y1,n,d,s)=>{sem=s;const o=[];for(let i=0;i<=n;i++){const q=i/n,x=x0+(x1-x0)*q,y=y0+(y1-y0)*q;o.push([x+(caso()-.5)*2,y+(i%2?d*(.45+caso()*.75):-d*.15*caso())])}return o};
const M={ // [buio, ombra, medio, luce]
 cuoio:['#1e161c','#3a2a2a','#5b4236','#8a6a4c'],ruggine:['#24131a','#4a2024','#7a3428','#a9552f'],
 lino:['#2b272d','#57504e','#8d8375','#c2b79c'],ferro:['#1b1c24','#363b46','#5d6672','#9aa5aa'],
 verde:['#141c1c','#233532','#3a5448','#64806a'],blu:['#151824','#263045','#3f4f68','#6c8094'],
 vino:['#1c1019','#3a1826','#602534','#8c4044'],nero:['#121017','#221e29','#363140','#575266'],
 osso:['#2c2730','#665d5a','#a39a86','#d8d0b4'],paglia:['#2a2024','#5e4a36','#937848','#c4a868'],
 rovo:['#120e16','#241c2c','#3f3348','#6a5a6e'],legno:['#1c1519','#36292a','#574337','#7c6349']};
const PELLE={chiara:['#2a1c26','#5c3f42','#9a7060','#cfa286'],scura:['#1c1219','#3a2527','#64423a','#95694f'],rossa:['#291822','#59383a','#94614f','#c48e6c']};
// Viso piccolo di tre quarti verso destra. (x,y) = attacco della fronte a sinistra. ombra = quante righe copre la tesa.
// Il cranio: nuca e calotta stanno nelle stesse coordinate del viso, e così tutto ciò che si porta in testa.
// Occhi a 6, mento a 19, sommità a -5: gli occhi cadono a metà testa. TESTA = scala unica per viso, capelli e copricapi.
const TESTA=[1.42,1.14],CRANIO=[[12,3],[11,-1],[7,-4.4],[1,-5],[-4,-2.6],[-6,2],[-6,8],[-3.6,13],[2,16],[5,10],[5,3]];
const su=(x,y)=>(...l)=>l.map(([i,j])=>[x+i,y+j]);
function nuca(t,x,y,k,orecchio=true){const A=su(x,y);t.P(k[1],A(...CRANIO));t.P(k[0],A([-4,-2.6],[-6,2],[-6,8],[-3.6,13],[2,16],[-1,8]),[k[1]]);if(orecchio){t.P(k[2],A([-1.6,5.4],[1,5],[1.4,8],[0,11],[-1.4,9.4]));t.P(k[0],A([-.6,6.6],[.6,6.6],[0,9]))}return t}
function viso(t,x,y,k,o={}){const[a,b,c,d]=k,m=o.mento||0,A=(...l)=>l.map(([i,j])=>[x+i,y+j]);
 t.P(b,A([2,10],[10,10],[10,24],[0,24]));t.P(a,A([2,14],[9,15],[10,18],[0,20]),[b]);           // collo in ombra
 t.P(c,A([0,0],[11,0],[12,4],[11.6,6],[14,10],[12.4,11.4],[12.8,13],[11.8,15],[11.4,18+m],[7,19+m],[3,16],[0,11]));
 t.P(b,A([0,0],[4,0],[5,6],[4.4,11],[6.6,15],[8,19+m],[7,19+m],[3,16],[0,11]),[c]);             // lato lontano dalla luce
 t.P(d,A([8,7],[10.4,8],[10.6,11],[7.6,11]),[c]);t.P(d,A([12,5.4],[14,10],[12,10]),[c]);t.P(d,A([9,15.6],[11.6,15.6],[11,18+m],[9,18+m]),[c]); // zigomo, naso, mento
 const e=y+6;t.P(b,A([4,4],[12,4],[12,7],[4,7]),[c,d]);t.L(a,A([5,5],[8,5]));t.L(a,A([10,5],[11,5]));                                        // orbite
 const luce=o.occhi||'#d8d0b4',occhi=()=>{const f=(i,j,c)=>{const[[X,Y]]=t.v([[x+i,y+j]]);return(k,l,q)=>t.s(Math.round(X)+k,Math.round(Y)+l,q)},v=f(6,6),w=f(10.6,6);
  for(let i=-1;i<4;i++)v(i,-1,a);v(-1,0,b);v(0,0,a);v(1,0,luce);v(2,0,a);for(let i=0;i<3;i++)v(i,1,b);for(let i=0;i<3;i++)w(i,-1,a);w(0,0,a);if(o.lontano!==false)w(1,0,luce);w(2,0,a);w(1,1,b)};occhi();
 t.L(b,A([12,11],[12,11]));t.L(a,A([9,13],[12,13]));t.px(b,[x+10,y+14],[x+11,y+14]);
 if(o.ombra){t.P(a,A([-1,-1],[13,-1],[13,o.ombra],[-1,o.ombra+1]),[b,c,d]);occhi()}
 return t}
module.exports={TESTA,CRANIO,su,nuca,T,W,H,INK,M,PELLE,viso,strappo};

const spegni=(h,q,l)=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),g=v[0]*.3+v[1]*.59+v[2]*.11;return'#'+v.map((c,i)=>Math.max(0,Math.min(255,Math.round((g+(c-g)*q)*l+[2,0,4][i]))).toString(16).padStart(2,'0')).join('')};
for(const k in M)M[k]=M[k].map((h,i)=>spegni(h,k==='ruggine'||k==='vino'?.85:.72,[1,.92,.88,.92][i]));for(const k in PELLE)PELLE[k]=PELLE[k].map((h,i)=>spegni(h,.7,[1,.92,.88,.9][i]));
