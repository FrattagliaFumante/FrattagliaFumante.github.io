// Sfondo «Macintosh» in pixel e icone a pixel: copia adattata dal Centro di comando (che resta intatto). Nessun segreto qui dentro.
const PX = {
 razzo:['.......##.......','......####......','.....##..##.....','.....#....#.....','.....#.##.#.....','.....#.##.#.....','.....#....#.....','.....#....#.....','....##....##....','...###....###...','..####.##.####..','..##..####..##..','.......##.......','......#..#......','.......##.......','................'],
 macmini:['................','................','................','................','................','.##############.','#..............#','#..............#','#..............#','#..............#','#..........##..#','#..............#','.##############.','...##......##...','................','................'],
 schermo:['................','.##############.','#..............#','#..............#','#.....#........#','#.....##.......#','#.....###......#','#.....####.....#','#.....###......#','#.....##.......#','#.....#........#','#..............#','.##############.','......####......','....########....','................'],
 tv:['....#......#....','.....#....#.....','......#..#......','.......##.......','.##############.','#..............#','#.##########.#.#','#.#........#...#','#.#........#.#.#','#.#........#...#','#.#........#.#.#','#.##########...#','#..............#','.##############.','..##........##..','................'],
 biglietto:['................','................','................','.##############.','.#.......#....#.','.#............#.','..#...#..#...#..','..#..###.....#..','..#...#..#...#..','.#............#.','.#.......#....#.','.##############.','................','................','................','................'],
 cuffie:['................','.....######.....','...##......##...','..#..........#..','.#............#.','.#............#.','.#............#.','.#............#.','###..........###','####........####','####........####','####........####','####........####','.##..........##.','................','................'],
 fumetto:['................','................','...##########...','..#..........#..','.#............#.','.#..##.##.###.#.','.#............#.','.#..###.##.##.#.','.#............#.','..#..........#..','...####..####...','......#.##......','......##........','......#.........','................','................'],
 scarica:['................','......####......','......#..#......','......#..#......','......#..#......','......#..#......','..#####..#####..','...#........#...','....#......#....','.....#....#.....','......#..#......','.......##.......','................','.##############.','.##############.','................'],
 lente:['................','....#####.......','...#.....#......','..#.......#.....','..#..##...#.....','..#..#....#.....','..#.......#.....','...#.....#......','....#####.##....','..........###...','...........###..','............###.','.............##.','................','................','................'],
 pellicola:['................','.##############.','.#.#........#.#.','.####......####.','.#.#........#.#.','.####......####.','.#.#........#.#.','.####......####.','.#.#........#.#.','.####......####.','.#.#........#.#.','.####......####.','.#.#........#.#.','.##############.','................','................'],
 coppa:['................','..############..','..#..........#..','###..........###','#.#..........#.#','#.#..........#.#','.##..........##.','...#........#...','....#......#....','.....##..##.....','.......##.......','.......##.......','.....######.....','....########....','................','................'],
 sottotitoli:['................','................','.##############.','#..............#','#..............#','#..............#','#..............#','#..............#','#.###.######...#','#..............#','#.######.####..#','#..............#','.##############.','................','................','................'],
 stella:['................','.......##.......','.......##.......','......####......','......####......','.##############.','..############..','...##########...','....########....','....########....','...####..####...','...###....###...','..##........##..','................','................','................'],
 aereo:['................','.............##.','...........####.','.........######.','.......#######..','.....########...','...#########....','.##########.....','...#######......','.....#####......','......####......','......###.......','......##........','......#.........','................','................'],
 tocco:['................','................','.......##.......','.....######.....','...##########...','.##############.','...##########.#.','.....######...#.','...#..####..#.#.','...#........#.#.','...##......##.##','....########..##','................','................','................','................']
};
const BM = {}; for (const k in PX) BM[k] = PX[k].map(r => [...r.padEnd(16,'.')].map(ch => ch==='#'));

// Colori pastello a sfumatura (scala arcobaleno morbida)
const ARC = {
  scuro:['#6fd49a','#f2d46b','#f5a462','#ef7f86','#b593ee','#78b0f0'],
  chiaro:['#4fbf80','#e8bc3c','#ef8f45','#e76671','#9d78e3','#5a98e6']
};
let uid = 0;
function riquadro(b){ // ritaglia i bordi vuoti, lasciando un quadrato
  let x0=16,y0=16,x1=-1,y1=-1;
  for (let y=0;y<16;y++) for (let x=0;x<16;x++) if (b[y][x]){ x0=Math.min(x0,x); y0=Math.min(y0,y); x1=Math.max(x1,x); y1=Math.max(y1,y); }
  const lato=Math.max(x1-x0,y1-y0)+1, cx0=Math.round((x0+x1+1-lato)/2), cy0=Math.round((y0+y1+1-lato)/2);
  return [cx0,cy0,lato];
}
function svgPixel(nome, c1, c2, griglia){
  const id = 'g'+(uid++), b = BM[nome], [x0,y0,lato] = riquadro(b); let r = '', o = '';
  for (let y=y0;y<y0+lato;y++) for (let x=x0;x<x0+lato;x++){
    const q = '<rect x="'+(x+.08)+'" y="'+(y+.08)+'" width=".84" height=".84" rx=".24"/>';
    if (b[y] && b[y][x]) r += q; else if (griglia && x>=0 && x<16 && y>=0 && y<16) o += q;
  }
  return '<svg viewBox="'+x0+' '+y0+' '+lato+' '+lato+'" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient></defs>'+(o?'<g class="spento">'+o+'</g>':'')+'<g fill="url(#'+id+')">'+r+'</g></svg>';
}
function scuro(){ const f=document.documentElement.dataset.theme; return f ? f==='dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
function ridisegnaTutto(){ if (typeof disegnaTessere==='function') disegnaTessere(); disegna(performance.now()/1000); }
// ---------- SFONDO: piano di pixel in prospettiva, stile "Macintosh" di Sequoia ----------
// Si disegna solo quando cambia qualcosa (cambio di scena, schermo ruotato, tema): da fermo zero lavoro.
const cv = document.getElementById('sfondo'), cx = cv.getContext('2d');
const mqMoto = matchMedia('(prefers-reduced-motion: reduce)');

// Carattere a pixel 5x7, disegnato a mano (solo le lettere che servono)
const FONT = {
 H:['#...#','#...#','#...#','#####','#...#','#...#','#...#'],
 C:['.###.','#...#','#....','#....','#....','#...#','.###.'],
 M:['#...#','##.##','#.#.#','#.#.#','#...#','#...#','#...#'],
 e:['.....','.....','.###.','#...#','#####','#....','.###.'],
 l:['.##..','..#..','..#..','..#..','..#..','..#..','.###.'],
 o:['.....','.....','.###.','#...#','#...#','#...#','.###.'],
 i:['..#..','.....','.##..','..#..','..#..','..#..','.###.'],
 a:['.....','.....','.###.','....#','.####','#...#','.####'],
 r:['.....','.....','#.##.','##..#','#....','#....','#....']
};
// Ogni figura è un elenco di celle [u,v] (u = lungo la riga, v = giù), con larghezza w e altezza h
function figScacchiera(w,h){ const c=[]; for(let v=0;v<h;v++) for(let u=0;u<w;u++) if((u+v)%2===0) c.push([u,v]); return {c,w,h}; }
function figRighe(n,lung){ const c=[]; const L=[1,.93,.97,.9,1,.95,.88,.98]; for(let k=0;k<n;k++){ const l=Math.round(lung*L[k%L.length]); for(let u=0;u<l;u++) c.push([u,k*2]); } return {c,w:lung,h:n*2-1}; }
function figLinea(lung){ const c=[]; for(let u=0;u<lung;u++) c.push([u,0]); return {c,w:lung,h:1}; }
function figParola(p,sc=2){ const c=[]; let x=0; for(const ch of p){ const g=FONT[ch]; for(let y=0;y<7;y++) for(let gx=0;gx<5;gx++) if(g[y][gx]==='#') for(let a=0;a<sc;a++) for(let b=0;b<sc;b++) c.push([x+gx*sc+a, y*sc+b]); x+=6*sc; } return {c,w:x-sc,h:7*sc}; }
function figFinestra(w,h){ // finestra del desktop: bordo, barra del titolo a righe, quadratino di chiusura
  const c=[], k=new Set();
  const add=(u,v)=>{ const q=u+','+v; if(!k.has(q)){ k.add(q); c.push([u,v]); } };
  for(let u=0;u<w;u++){ add(u,0); add(u,h-1); add(u,4); }
  for(let v=0;v<h;v++){ add(0,v); add(w-1,v); }
  for(let u=2;u<w-2;u++){ if(u<3||u>8){ add(u,1); add(u,3); } }
  for(let v=1;v<=3;v++){ add(4,v); add(7,v); } add(5,1); add(6,1); add(5,3); add(6,3);
  for(let v=h-2;v>h-6;v--) add(w-2,v); for(let u=w-5;u<w-1;u++) add(u,h-2);
  return {c,w,h};
}
function figMenu(w){ // barra dei menu: due righe piene e "parole" in mezzo
  const c=[]; for(let u=0;u<w;u++){ c.push([u,0]); c.push([u,6]); }
  const L=[3,5,4,6,5,4,7,5,6,4]; let u=3, k=0;
  while(u<w-3){ const l=L[k++%L.length]; for(let x=u;x<Math.min(u+l,w-2);x++){ c.push([x,2]); c.push([x,3]); c.push([x,4]); } u+=l+3; }
  return {c,w,h:7};
}
function figScorrimento(h){ // barra di scorrimento verticale con frecce e cursore
  const c=[], k=new Set(), add=(u,v)=>{ const q=u+','+v; if(!k.has(q)){ k.add(q); c.push([u,v]); } };
  for(let v=0;v<h;v++){ add(0,v); add(6,v); }
  for(let u=0;u<7;u++){ add(u,0); add(u,h-1); add(u,6); add(u,h-7); }
  add(3,2); add(2,3); add(3,3); add(4,3); for(let u=1;u<6;u++) add(u,4);           // freccia su
  for(let u=1;u<6;u++) add(u,h-5); add(2,h-4); add(3,h-4); add(4,h-4); add(3,h-3); // freccia giù
  const t=Math.round(h*.4); for(let v=t;v<t+5;v++) for(let u=1;u<6;u++) if(v===t||v===t+4||u===1||u===5) add(u,v);
  return {c,w:7,h};
}
const PUNTATORE=['#..........','##.........','###........','####.......','#####......','######.....','#######....','########...','#########..','##########.','######.....','###.###....','##..###....','#....###...','.....###...','......###..','......##...'];
function figPuntatore(sc=2){ const c=[]; PUNTATORE.forEach((r,y)=>[...r].forEach((ch,x)=>{ if(ch==='#') for(let a=0;a<sc;a++) for(let b=0;b<sc;b++) c.push([x*sc+a,y*sc+b]); })); return {c,w:11*sc,h:17*sc}; }
function componi(...pezzi){ // unisce più figure in un blocco solo, a distanze fisse: niente sovrapposizioni
  const c=[]; let u0=1e9,v0=1e9,u1=-1e9,v1=-1e9;
  for (const [f,du,dv] of pezzi){ u0=Math.min(u0,du); v0=Math.min(v0,dv); u1=Math.max(u1,du+f.w); v1=Math.max(v1,dv+f.h); }
  for (const [f,du,dv] of pezzi) for (const [u,v] of f.c) c.push([u+du-u0, v+dv-v0]);
  return {c,w:u1-u0,h:v1-v0};
}
function figIcona(nome,sc=2){ const c=[], b=BM[nome]; for(let y=0;y<16;y++) for(let x=0;x<16;x++) if(b[y][x]) for(let a=0;a<sc;a++) for(let d=0;d<sc;d++) c.push([x*sc+a,y*sc+d]); return {c,w:16*sc,h:16*sc}; }

// Scene: figure solo negli angoli (alto a sinistra 'as', basso a destra 'bd'), il resto vuoto.
// du/dv = spostamento in celle dall'angolo (negativo = esce un po' dallo schermo, come nell'originale)
const SCENE = [
 [ {f:()=>componi([figScacchiera(34,12),0,0],[figRighe(6,34),0,14],[figLinea(70),0,27]), a:'as', du:-4, dv:-3},
   {f:()=>figParola('Ciao'), a:'bd', du:3, dv:1} ],
 [ {f:()=>componi([figMenu(60),0,0],[figFinestra(34,16),6,11]), a:'as', du:-6, dv:-2},
   {f:()=>componi([figRighe(4,30),0,6],[figPuntatore(1),34,0]), a:'bd', du:3, dv:2} ],
 [ {f:()=>componi([figParola('Ciao'),0,0],[figLinea(60),-6,20]), a:'as', du:-2, dv:-1},
   {f:()=>componi([figScacchiera(26,10),0,14],[figScorrimento(30),32,0]), a:'bd', du:2, dv:3} ],
 [ {f:()=>componi([figFinestra(36,18),0,0],[figLinea(64),-6,24]), a:'as', du:1, dv:0},
   {f:()=>componi([figMenu(46),0,14],[figPuntatore(1),20,0]), a:'bd', du:4, dv:2} ]
];
const ANGOLO = -17*Math.PI/180, INCLINA = 28*Math.PI/180; // righe che salgono verso destra + piano inclinato
// Fasi di colore: ognuna in due toni dello stesso colore (fondo alto, fondo basso, quadratini)
const FASI = [ // 25/11: grigio di Marco + varianti con saturazione media (C=0,06) e alta (C=0,09, «2»), stessa luminosità OKLCH dei grigi (0,647/0,545/0,468). Ordine: fondo alto, fondo basso, quadratini.
 {nome:'grigio', chiaro:['#918d8f', '#736f6e', '#5d5959'], scuro:['#2e2b2c', '#23201f', '#1b1817']},
 {nome:'azzurro', chiaro:['#7392b2', '#557392', '#405d7b'], scuro:['#182d43', '#0d2236', '#05192d']},
 {nome:'azzurro2', chiaro:['#6392c3', '#4574a3', '#2f5d8b'], scuro:['#082d4e', '#002141', '#001933']},
 {nome:'giallo', chiaro:['#ad8925', '#8b6b05', '#715600'], scuro:['#382900', '#2b1f00', '#211700']},
 {nome:'arancio', chiaro:['#ac856b', '#8c674e', '#755139'], scuro:['#3e2513', '#321a08', '#291102']},
 {nome:'arancio2', chiaro:['#b97f58', '#98613a', '#804b23'], scuro:['#462000', '#361700', '#2b1000']},
 {nome:'salvia', chiaro:['#74997b', '#577a5e', '#416448'], scuro:['#19321f', '#0d2714', '#051e0c']},
 {nome:'salvia2', chiaro:['#659e71', '#477f54', '#30683e'], scuro:['#083517', '#00290d', '#002008']},
 {nome:'viola', chiaro:['#9486ae', '#75688e', '#5f5377'], scuro:['#2f2640', '#241b34', '#1c132b']},
 {nome:'viola2', chiaro:['#9782bd', '#78649d', '#624e85'], scuro:['#31224a', '#26163d', '#1e0e34']},
 {nome:'corallo', chiaro:['#b0807c', '#90635e', '#794d49'], scuro:['#40221f', '#341615', '#2b0e0d']},
 {nome:'corallo2', chiaro:['#bf7872', '#9e5a55', '#864440'], scuro:['#491b19', '#3c0f0e', '#320606']}
];
// ---- Colore dello sfondo: rotazione lenta (25/11/2026) ----
// Rotazione grigio → azzurro2 → salvia2 → grigio (15 minuti in tutto): ogni passaggio è una sfumatura continua di 5 minuti (interpolata in OKLCH),
// quindi ogni 5 minuti arriva il colore pieno successivo. La fase viene dall'orologio (Date.now): cambiando pagina il colore continua senza scatti.
// ?colore=<nome> = colore fisso · ?rotazione=veloce = 20 secondi a passaggio (solo per dimostrazione) · «riduci movimento» = fermo sul grigio.
const ROTAZIONE=['grigio','azzurro2','salvia2']; // il giallo resta disponibile solo come ?colore=giallo
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const misc=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));
const s2l=c=>{c/=255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}, l2s=c=>{c=Math.max(0,Math.min(1,c));return 255*(c<=.0031308?12.92*c:1.055*Math.pow(c,1/2.4)-.055)};
function oklchDa(r){ const R=s2l(r[0]),G=s2l(r[1]),B=s2l(r[2]);
  const l=Math.cbrt(.4122214708*R+.5363325363*G+.0514459929*B), m=Math.cbrt(.2119034982*R+.6806995451*G+.1073969566*B), s=Math.cbrt(.0883024619*R+.2817188376*G+.6299787005*B);
  const L=.2104542553*l+.7936177850*m-.0040720468*s, A=1.9779984951*l-2.4285922050*m+.4505937099*s, b=.0259040371*l+.7827717662*m-.8086757660*s;
  return [L,Math.hypot(A,b),(Math.atan2(b,A)*180/Math.PI+360)%360]; }
function rgbDa(L,C,H){ for(let n=0;n<80;n++,C-=.002){ if(C<0)C=0; const a=C*Math.cos(H*Math.PI/180), b=C*Math.sin(H*Math.PI/180);
    const l=Math.pow(L+.3963377774*a+.2158037573*b,3), m=Math.pow(L-.1055613458*a-.0638541728*b,3), s=Math.pow(L-.0894841775*a-1.2914855480*b,3);
    const c=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.7076147010*s];
    if(C===0||c.every(x=>x>=-.0005&&x<=1.0005)) return c.map(l2s); } }
const OKL={}; FASI.forEach(f=>{ OKL[f.nome]={chiaro:f.chiaro.map(h=>oklchDa(rgb(h))), scuro:f.scuro.map(h=>oklchDa(rgb(h)))}; });
function mescola(A,B,k){ // OKLCH: luminosità lineare; tinta per la via più corta. Se uno dei due è un grigio (saturazione quasi 0) si mescola in modo cartesiano (a,b), così agli estremi il colore è esatto
  const L=A[0]+(B[0]-A[0])*k;
  if (Math.min(A[1],B[1])<.012){ const r=Math.PI/180, xa=A[1]*Math.cos(A[2]*r), ya=A[1]*Math.sin(A[2]*r), xb=B[1]*Math.cos(B[2]*r), yb=B[1]*Math.sin(B[2]*r), x=xa+(xb-xa)*k, y=ya+(yb-ya)*k; return rgbDa(L,Math.hypot(x,y),(Math.atan2(y,x)/r+360)%360); }
  const d=((B[2]-A[2]+540)%360)-180; return rgbDa(L, A[1]+(B[1]-A[1])*k, (A[2]+d*k+360)%360); }
let PERIODO=300, FISSO=null;
try{ const p=new URLSearchParams(location.search), c=p.get('colore'); if(c&&OKL[c]) FISSO=c; if(p.get('rotazione')==='veloce') PERIODO=20; }catch(e){}
function terne(tema){
  if (FISSO||mqMoto.matches){ const o=OKL[FISSO||'grigio'][tema]; return o.map(x=>rgbDa(x[0],x[1],x[2])); }
  const x=Date.now()/1000/PERIODO, i=Math.floor(x), k=x-i, n=ROTAZIONE.length;
  const A=OKL[ROTAZIONE[i%n]][tema], B=OKL[ROTAZIONE[(i+1)%n]][tema];
  return [0,1,2].map(j=>mescola(A[j],B[j],k)); }
let ultimaChiave='';
function coloriAdesso(){
  const tema = scuro()?'scuro':'chiaro';
  const [alto,basso,pix]=terne(tema).map(c=>c.map(Math.round));
  const om = tema==='scuro' ? 'rgba(0,0,0,.26)' : 'rgba('+misc(pix,[0,0,0],.35)+',.16)'; // ombra tenue e sfumata (al buio appena più nera)
  return {alto:'rgb('+alto+')', basso:'rgb('+basso+')', pixel:'rgb('+pix+')', ombra:om};
}
let W=0,H=0,p=18,cxC=0,cyC=0,D=1, scena=0, celle=new Map(), tInizio=-1, inCorso=false, prossimo=0;
const ca=Math.cos(ANGOLO), sa=Math.sin(ANGOLO), ci=Math.cos(INCLINA), si=Math.sin(INCLINA);
const DURATA=3.2, CELLA=.45, OGNI=13; // secondi

function proietta(u,v){ // da coordinate del piano (celle) allo schermo
  const x=(u*ca - v*sa)*p, y=(u*sa + v*ca)*p;
  const k = D/(D - y*si);          // in alto più lontano, in basso più vicino
  return [cxC + x*k, cyC + y*ci*k];
}
function versoPiano(x,y){ // inverso approssimato (senza prospettiva) per mettere le figure negli angoli
  const X=(x-cxC)/p, Y=(y-cyC)/(p*ci);
  return [X*ca + Y*sa, -X*sa + Y*ca];
}
function riquadroSchermo(u0,v0,w,h){
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for (const [u,v] of [[u0,v0],[u0+w,v0],[u0+w,v0+h],[u0,v0+h]]){ const [x,y]=proietta(u,v); x0=Math.min(x0,x); y0=Math.min(y0,y); x1=Math.max(x1,x); y1=Math.max(y1,y); }
  return [x0,y0,x1,y1];
}
function celleScena(n){
  const m=new Map();
  for (const it of SCENE[n]){
    const f=it.f();
    let [u0,v0]=versoPiano(W/2,H/2); u0-=f.w/2; v0-=f.h/2;
    for (let giro=0; giro<6; giro++){ // avvicina l'angolo giusto della figura all'angolo dello schermo
      const r=riquadroSchermo(u0,v0,f.w,f.h);
      const dx = it.a==='as' ? (W*.01 - r[0]) : (W*.99 - r[2]);
      const dy = it.a==='as' ? (H*.02 - r[1]) : (H*.98 - r[3]);
      const [a1,b1]=versoPiano(W/2,H/2), [a2,b2]=versoPiano(W/2+dx,H/2+dy);
      u0+=a2-a1; v0+=b2-b1;
    }
    // du/dv: spostamento in celle (verso fuori = la figura esce un po' dallo schermo, come nell'originale)
    u0=Math.round(u0+it.du); v0=Math.round(v0+it.dv);
    for (const [u,v] of f.c) m.set((u+u0)+','+(v+v0), 0);
  }
  return m;
}
let DPR=1, conOmbra=true, lenti=0; // ombra sfumata: si spegne da sola se i fotogrammi diventano lenti
function misura(){
  const dpr=DPR=Math.min(window.devicePixelRatio||1,2);
  W=innerWidth; H=innerHeight; cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); cx.setTransform(dpr,0,0,dpr,0,0);
  p = Math.max(9, Math.min(22, Math.hypot(W,H)/92)); // quadratini piccoli: ~1/70 della larghezza su iPad
  cxC=W/2; cyC=H/2; D=Math.max(W,H)*2.2;
  // ricostruisce la scena attuale (senza animazione)
  celle=new Map(); for (const k of celleScena(scena).keys()) celle.set(k,{da:1,a:1,rit:0});
  tInizio=-1;
}
function disegna(t){
  const c = coloriAdesso(); ultimaChiave=c.alto+c.basso+c.pixel;
  document.documentElement.style.setProperty('--tinta','rgb('+terne('chiaro')[2].map(Math.round)+')');
  const g=cx.createLinearGradient(0,0,0,H); g.addColorStop(0,c.alto); g.addColorStop(1,c.basso);
  cx.fillStyle=g; cx.fillRect(0,0,W,H);
  const t0=performance.now(), pix=new Path2D(), gap=.13; // spazio fra i quadratini ~18% del lato
  let attive=false;
  for (const [k,s] of celle){
    let sc = s.a;
    if (s.da!==s.a){
      const loc = tInizio<0 ? 1 : Math.max(0,Math.min(1,(t-tInizio-s.rit)/CELLA));
      const e = loc*loc*(3-2*loc); sc = s.da + (s.a-s.da)*e;
      if (loc<1) attive=true;
    }
    if (sc<.04) continue;
    const i=k.indexOf(','), u=+k.slice(0,i)+.5, v=+k.slice(i+1)+.5, h=(.5-gap)*sc;
    const A=proietta(u-h,v-h), B=proietta(u+h,v-h), C=proietta(u+h,v+h), E=proietta(u-h,v+h);
    pix.moveTo(A[0],A[1]); pix.lineTo(B[0],B[1]); pix.lineTo(C[0],C[1]); pix.lineTo(E[0],E[1]); pix.closePath();
  }
  cx.lineJoin='round';
  cx.fillStyle=c.pixel; cx.strokeStyle=c.pixel; cx.lineWidth=p*.1;
  if (conOmbra){ // ombra quasi invisibile, molto sfumata: i quadratini non sono staccati "a vivo"
    cx.save(); cx.shadowColor=c.ombra; cx.shadowBlur=p*1.1*DPR; cx.shadowOffsetX=0; cx.shadowOffsetY=p*.18*DPR;
    cx.fill(pix); cx.restore();
  } else cx.fill(pix);
  cx.stroke(pix); // il tratto arrotonda appena gli angoli
  if (conOmbra && attive){ lenti = performance.now()-t0 > 40 ? lenti+1 : 0; if (lenti>=3) conOmbra=false; }
  return attive;
}
function cambiaScena(animata){
  const t=performance.now()/1000, nuova=celleScena(scena=(scena+1)%SCENE.length);
  const tutte=new Map();
  for (const [k,s] of celle) if (s.a===1) tutte.set(k,{da:1,a:nuova.has(k)?1:0,rit:0});
  for (const k of nuova.keys()) if (!tutte.has(k)) tutte.set(k,{da:0,a:1,rit:0});
  // onda in diagonale: prima spariscono, poi compaiono
  let min=Infinity,max=-Infinity; const pos=new Map();
  for (const k of tutte.keys()){ const i=k.indexOf(','), d=+k.slice(0,i) + +k.slice(i+1)*1.5; pos.set(k,d); if(d<min)min=d; if(d>max)max=d; }
  for (const [k,s] of tutte){ const f=(pos.get(k)-min)/Math.max(1,max-min); s.rit = f*(DURATA-CELLA-.8) + (s.a===1?.6:0) + Math.random()*.25; }
  celle=tutte; tInizio=animata?t:-1;
  if (!animata){ for (const [k,s] of celle){ if(s.a===0) celle.delete(k); else s.da=1; } disegna(t); }
  else avviaAnimazione();
}
let ultimo=0;
function ciclo(ms){
  if (document.hidden){ inCorso=false; return; }
  if (ms-ultimo>45){ ultimo=ms; // ~20 fotogrammi al secondo, solo durante il cambio
    if (!disegna(ms/1000)){ for (const [k,s] of celle){ if(s.a===0) celle.delete(k); else s.da=1; } tInizio=-1; inCorso=false; disegna(ms/1000); return; }
  }
  requestAnimationFrame(ciclo);
}
function avviaAnimazione(){ if (!inCorso){ inCorso=true; requestAnimationFrame(ciclo); } }
// Orologio delle scene: un solo timer leggero, niente animazione continua
setInterval(()=>{ if (!document.hidden && !mqMoto.matches && !inCorso && !window.SCENA_FISSA) cambiaScena(true); }, OGNI*1000);
// Aggiornamento del colore: ogni ~3 s (ogni 0,5 s nella prova veloce) e solo se il colore è davvero cambiato: pochissimo lavoro per iPad, LIM e batteria.
setInterval(()=>{ if (document.hidden||inCorso||FISSO||mqMoto.matches) return; const c=coloriAdesso(); if (c.alto+c.basso+c.pixel!==ultimaChiave) disegna(performance.now()/1000); }, Math.max(500,Math.min(3000,PERIODO*10)));
addEventListener('resize', ()=>{ misura(); disegna(performance.now()/1000); });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', ridisegnaTutto);
document.addEventListener('visibilitychange', ()=>{ if (!document.hidden){ disegna(performance.now()/1000); if (tInizio>=0) avviaAnimazione(); } });
misura(); disegna(performance.now()/1000);
