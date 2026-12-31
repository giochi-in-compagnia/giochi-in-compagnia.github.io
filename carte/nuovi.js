/* Altri undici giochi, con regole (EX) e disegno (VX). Stato pubblico in S.z, ciò che è segreto in S.hands o in Q.H. */
Object.assign(GAMES,{
 cuori:{nm:'Cuori',sub:'Scansa i cuori e la Donna di picche',n:[3,4,5],goal:[30,50,100],gl:'punti e si perde',low:1,rules:['Mazzo francese da 52, distribuito tutto. In 3 e in 5 si tolgono uno o due 2.','Si risponde al seme se si può. Vince la presa la carta più alta del seme di uscita; l’Asso è la più alta. Non c’è briscola.','Ogni cuore preso vale 1 punto, la Donna di picche 13. I punti sono penalità.','Non si può uscire a cuori finché qualcuno non ne ha scartato uno, a meno di avere solo cuori.','Chi prende tutti i 26 punti fa cappotto: lui 0, gli altri 26.','Quando qualcuno arriva al limite, vince chi ha meno punti.']},
 riga:{nm:'Sette in riga',sub:'Dal 7 in giù e in su',n:[2,3,4,5,6],goal:[1,3,5],gl:'mani vinte',rules:['Mazzo francese da 52, distribuito tutto.','In tavola si apre un seme con il 7. Poi si attacca la carta subito sotto o subito sopra: 6 e 8, 5 e 9, fino all’Asso e al Re.','Se puoi giocare, devi giocare. Se non puoi, passi.','Tenere in mano un 6 o un 8 blocca gli altri: è lecito, se hai un’altra carta da giocare.','Vince la mano chi finisce le carte.']},
 quart:{nm:'Quartetto',sub:'Chiedi le carte agli altri',n:[2,3,4,5,6],goal:[5,10,20],gl:'quartetti',rules:['Mazzo da 40, 5 carte a testa. Si raccolgono le quattro carte dello stesso valore.','Scegli una tua carta e chiedi a un giocatore tutte quelle dello stesso valore.','Se ne ha, te le dà tutte e tocca ancora a te. Se non ne ha, peschi dal mazzo.','Se peschi proprio il valore che avevi chiesto, continui.','I quartetti vanno giù da soli. La mano finisce quando sono completi tutti e dieci.']},
 mercante:{nm:'Mercante in fiera',sub:'L’asta delle feste, con i premi',n:[2,3,4,5,6],goal:[1,2,3],gl:'fiere vinte',rules:['Ognuno parte con 100 monete, ne mette 20 nel piatto e riceve 5 carte.','Il mercante mette all’asta tre lotti coperti, da 2, 3 e 4 carte. A turno si offre di più o si passa. Chi vince paga nel piatto.','Poi il mercante sceglie di nascosto tre carte premio tra quelle in mano ai giocatori, e scopre tutte le altre una a una: chi le ha le perde.','Le ultime tre carte vincono: metà del piatto, il 30 e il 20 per cento.','Vince la fiera chi ha più monete.']},
 scatola:{cat:'dadi',nm:'Chiudi la scatola',sub:'Abbassa i numeri da 1 a 9',n:[2,3,4,5,6],goal:[1,3,5],gl:'mani vinte',rules:['Tiri due dadi e chiudi uno o più numeri che sommati danno il totale. Per esempio con 8 puoi chiudere 8, 7 e 1, oppure 5, 2 e 1.','Continui finché riesci. Quando nessuna somma è possibile, il turno finisce.','Quando i numeri aperti valgono in tutto 6 o meno, si tira un dado solo.','Il tuo risultato è la somma dei numeri rimasti aperti: meno è, meglio è.','Chi chiude tutto vince subito la mano. A parità non segna nessuno.']},
 ciurma:{cat:'dadi',nm:'Nave e ciurma',sub:'6, 5, 4 e poi il carico',n:[2,3,4,5,6],goal:[1,3,5],gl:'mani vinte',rules:['Cinque dadi e tre tiri. Servono in ordine: un 6, la nave; un 5, il capitano; un 4, la ciurma.','Un dado buono si mette da parte da solo. Il 5 vale solo se hai già il 6, il 4 solo se hai già il 5.','Quando li hai tutti e tre, gli altri due dadi sono il carico: la loro somma è il tuo punteggio.','Se ti restano tiri puoi ritirare tutti e due i dadi del carico, oppure fermarti.','Vince la mano il carico più alto. A parità non segna nessuno.']},
 oca:{cat:'tavolo',nm:'Gioco dell’oca',sub:'63 caselle, ponte, pozzo e prigione',n:[2,3,4,5,6],goal:[1,2,3],gl:'partite vinte',rules:['Tiri due dadi e avanzi. Vince chi arriva per primo alla casella 63 con il numero esatto: se avanzano punti si torna indietro.','Oca: avanzi ancora dello stesso numero.','6 Ponte: vai alla 12. 42 Labirinto: torni alla 39. 58 Scheletro: torni alla 1.','19 Locanda: stai fermo un turno. 31 Pozzo e 52 Prigione: stai fermo due turni.','Se al primo tiro fai 9 con 6 e 3 vai alla 26, con 5 e 4 alla 53.']},
 memoria:{cat:'tavolo',nm:'Memoria',sub:'Trova le coppie coperte',n:[2,3,4,5,6],goal:[1,3,5],gl:'partite vinte',rules:['In tavola ci sono 30 carte coperte: 15 coppie di carte identiche.','A turno ne scopri due. Se sono uguali le prendi e giochi ancora, altrimenti si ricoprono.','Vince chi ha più coppie. A parità non segna nessuno.']},
 cinque:{cat:'tavolo',nm:'Cinque in fila',sub:'Su una griglia di 11 per 11',n:[2],goal:[1,3,5],gl:'partite vinte',rules:['A turno metti una pedina in una casella libera qualsiasi.','Vince chi ne allinea cinque o più: orizzontale, verticale o diagonale.','Comincia chi ha le nere. Se la griglia si riempie è parità.']},
 quadri:{cat:'tavolo',nm:'Punti e quadrati',sub:'Chiudi il quadrato e giochi ancora',n:[2,3,4,5,6],goal:[1,3,5],gl:'partite vinte',rules:['A turno disegni un lato tra due punti vicini.','Chi mette il quarto lato di un quadrato lo conquista e gioca ancora.','Quando i 25 quadrati sono chiusi, vince chi ne ha di più. A parità non segna nessuno.']},
 mulino:{cat:'tavolo',nm:'Mulino',sub:'Tre in fila e mangi una pedina',n:[2],goal:[1,3,5],gl:'partite vinte',rules:['Nove pedine a testa. Prima si mettono una alla volta sugli incroci liberi, poi si spostano lungo le linee di un passo.','Tre pedine tue in fila su una linea fanno un mulino: togli una pedina all’altro.','Non puoi toglierla da un mulino, a meno che non ne abbia altre.','Chi resta con tre pedine può saltare su qualsiasi incrocio libero.','Perde chi resta con due pedine o non può muovere. Dopo 50 mosse a testa senza prese è patta.']}
});
const caso=a=>a[rnd(a.length)];
const fine1=(Q,n,cols,rows,nota='Parità: non segna nessuno.')=>{const b=best(n);done(Q,cols,rows,n.map((_,i)=>i===b?1:0),b<0?nota:'')};

/* ---------- Cuori ---------- */
const hv=c=>fr(c)===1?14:fr(c), hp=c=>fu(c)===0?1:c===50?13:0; // 50 = Donna di picche
function hleg(S,s){const z=S.z,h=S.hands[s];if(z.tr.length){const f=h.filter(c=>fu(c)===fu(z.tr[0][1]));return f.length?f:h}const f=h.filter(c=>fu(c));return z.br||!f.length?h:f}
const hwin=tr=>tr.reduce((w,p)=>fu(p[1])===fu(tr[0][1])&&hv(p[1])>hv(w[1])?p:w,tr[0])[0];
EX.cuori={
 deal({S,H}){const no=S.n===3?[14]:S.n===5?[14,27]:[];H.deck=shuffle([...Array(52).keys()].filter(c=>!no.includes(c)));let i=0;while(H.deck.length)S.hands[i++%S.n].push(H.deck.pop());S.z={tr:[],br:0,pt:Array(S.n).fill(0),win:-1}},
 act({S},s,a){const z=S.z,h=S.hands[s];if(a.t!=='play'||!hleg(S,s).includes(a.c))return false;h.splice(h.indexOf(a.c),1);z.tr.push([s,a.c]);S.msg='';if(!fu(a.c)&&!z.br){z.br=1;S.msg='Cuori sbloccati'}
  if(z.tr.length===S.n){z.win=hwin(z.tr);const p=sum(z.tr.map(x=>hp(x[1])));z.pt[z.win]+=p;S.msg='Presa di '+nameOf(S,z.win)+(p?': '+p+(p===1?' punto':' punti'):'');S.turn=-1;S.w=1500}else S.turn=(s+1)%S.n;return true},
 adv(Q){const S=Q.S,z=S.z;if(S.hands.some(h=>h.length)){S.turn=z.win;z.tr=[];z.win=-1;S.msg='';return}
  const k=z.pt.indexOf(26),d=k<0?z.pt:z.pt.map((_,i)=>i===k?0:26);done(Q,['Presi'],z.pt.map(x=>[x]),d,k<0?'':nameOf(S,k)+' fa cappotto!')},
 bot({S},s){const z=S.z,o=hleg(S,s),h=S.hands[s],go=c=>({t:'play',c});if(!z.tr.length){const nq=o.filter(c=>c!==50&&!(fu(c)===3&&hv(c)>12));return go(maxBy(nq.length?nq:o,c=>-hv(c)+rnd(3)+h.filter(x=>fu(x)===fu(c)).length*-.3))}
  const u=fu(z.tr[0][1]);if(fu(o[0])!==u)return go(maxBy(o,c=>c===50?99:fu(c)===3&&hv(c)>12&&h.includes(50)===false?20+hv(c):!fu(c)?30+hv(c):hv(c)));
  const top=Math.max(...z.tr.filter(p=>fu(p[1])===u).map(p=>hv(p[1]))),pun=sum(z.tr.map(p=>hp(p[1]))),lo=o.filter(c=>hv(c)<top);if(lo.includes(50))return go(50);if(z.tr.length===S.n-1&&!pun){const x=o.filter(c=>c!==50);return go(maxBy(x.length?x:o,hv))}
  if(lo.length)return go(maxBy(lo,hv));const x=o.filter(c=>c!==50);return go(maxBy(x.length?x:o,c=>-hv(c)))}};
const seggi=(S,m)=>Array.from({length:S.n},(_,k)=>((m<0?0:m)+k)%S.n);
VX.cuori=u=>{const{S,m,my,sels,btn}=u,z=S.z,c=sels[0],L=my?hleg(S,m):[];
 return{t:`<div class="giro">${seggi(S,m).map(i=>{const p=z.tr.find(x=>x[0]===i);return`<div class="${z.win===i?'w':''}">${p?u.fcard(p[1],u.fresh&&p===z.tr[z.tr.length-1]&&z.win<0?'pop':''):'<span class="slot"></span>'}<b>${i===m?'Tu':u.nm(i)}</b></div>`}).join('')}</div><p class="note">${z.br?'Cuori sbloccati':'Non si esce ancora a cuori'}</p>`,
  q:my?c!=null?L.includes(c)?btn('Gioca '+fname(c),{t:'play',c}):`<p>${z.tr.length?'Devi rispondere a '+FS[fu(z.tr[0][1])]:'Non puoi ancora uscire a cuori'}</p>`:`<p>Tocca a te: scegli una carta</p>`:'',
  h:m<0?null:{c:S.hands[m],draw:x=>u.fcard(x),name:fname,no:x=>!L.includes(x)}}};

/* ---------- Sette in riga ---------- */
const rok=(z,c)=>{const q=z.b[fu(c)],f=fr(c);return q?f===q[0]-1||f===q[1]+1:f===7};
EX.riga={
 deal({S,H}){H.deck=shuffle([...Array(52).keys()]);let i=S.turn;while(H.deck.length){S.hands[i].push(H.deck.pop());i=(i+1)%S.n}S.z={b:[null,null,null,null],l:-1,ps:[]};const p=S.hands.findIndex(h=>h.includes(19));if(!S.hands[S.turn].some(c=>rok(S.z,c)))S.turn=p},
 act({S},s,a){const z=S.z,h=S.hands[s];if(a.t==='pass'){if(h.some(c=>rok(z,c)))return false;z.ps=[...z.ps.filter(x=>x!==s),s];S.msg=nameOf(S,s)+' passa';S.turn=(s+1)%S.n;return true}
  if(a.t!=='play'||!h.includes(a.c)||!rok(z,a.c))return false;h.splice(h.indexOf(a.c),1);const u=fu(a.c),f=fr(a.c),q=z.b[u];z.b[u]=q?[Math.min(q[0],f),Math.max(q[1],f)]:[7,7];z.l=a.c;z.ps=z.ps.filter(x=>x!==s);S.msg='';if(!h.length){S.msg=nameOf(S,s)+' ha finito!';S.turn=-1;S.w=2200;z.end=s}else S.turn=(s+1)%S.n;return true},
 adv(Q){const S=Q.S;done(Q,['Carte'],S.hands.map(h=>[h.length]),S.sc.map((_,i)=>i===S.z.end?1:0))},
 bot({S},s){const z=S.z,h=S.hands[s],o=h.filter(c=>rok(z,c));if(!o.length)return{t:'pass'};return{t:'play',c:maxBy(o,c=>{const u=fu(c),f=fr(c),su=h.filter(x=>fu(x)===u&&x!==c),dopo=su.filter(x=>f<=7&&fr(x)<f||f>=7&&fr(x)>f);return dopo.length*2+sum(dopo.map(x=>Math.abs(fr(x)-7)))*.5+(f===1||f===13?3:0)-(dopo.length?0:Math.abs(6.5-Math.abs(f-7))*.4)+rnd(10)/20})}}};
VX.riga=u=>{const{S,m,my,sels,btn}=u,z=S.z,c=sels[0],can=my&&S.hands[m].some(x=>rok(z,x)),cc=(s,f)=>s*13+f-1;
 return{t:`<div class="righe">${[0,1,2,3].map(s=>{const q=z.b[s];return`<div>${q?`${q[0]<7?u.fcard(cc(s,q[0]),z.l===cc(s,q[0])?'ult':''):'<span class="slot">6</span>'}${q[0]<6?`<i>${6-q[0]}</i>`:''}${u.fcard(cc(s,7),z.l===cc(s,7)?'ult':'')}${q[1]>8?`<i>${q[1]-8}</i>`:''}${q[1]>7?u.fcard(cc(s,q[1]),z.l===cc(s,q[1])?'ult':''):'<span class="slot">8</span>'}`:`<span class="slot x"></span><span class="slot x">7 ${suitI(s)}</span><span class="slot x"></span>`}</div>`}).join('')}</div>`,
  q:my?!can?`<p>${S.msg?u.esc(S.msg)+'. ':''}Non puoi giocare</p>${btn('Passo',{t:'pass'})}`:c!=null?rok(z,c)?btn('Gioca '+fname(c),{t:'play',c}):`<p>${fname(c)} non si attacca ancora</p>`:`<p>${S.msg?u.esc(S.msg)+'. ':''}Tocca a te: scegli una carta</p>`:'',
  h:m<0?null:{c:S.hands[m],draw:x=>u.fcard(x),name:fname,no:x=>!rok(z,x)}}};

/* ---------- Quartetto ---------- */
EX.quart={
 giu(S,s){for(let r=1;r<11;r++)if(S.hands[s].filter(c=>R(c)===r).length===4){S.hands[s]=S.hands[s].filter(c=>R(c)!==r);S.z.q[s].push(r);S.z.mem=S.z.mem.filter(x=>x[1]!==r);S.msg+='. Quartetto di '+RANK[r]+'!'}},
 riempi(Q){const{S,H}=Q;for(let i=0;i<S.n;i++)if(!S.hands[i].length&&H.deck.length)S.hands[i].push(H.deck.pop());S.z.dk=H.deck.length},
 deal(Q){const{S,H}=Q;H.deck=shuffle([...Array(40).keys()]);for(let i=0;i<S.n*5;i++)S.hands[i%S.n].push(H.deck.pop());S.z={q:S.hands.map(()=>[]),dk:0,mem:[],l:null};for(let i=0;i<S.n;i++)this.giu(S,i);S.msg='';this.riempi(Q)},
 act(Q,s,a){const{S,H}=Q,z=S.z,h=S.hands[s];if(a.t!=='ask'||!int(a.p,0,S.n-1)||a.p===s||!S.hands[a.p].length||!h.some(c=>R(c)===a.r))return false;
  const g=S.hands[a.p].filter(c=>R(c)===a.r);let ancora=false;z.l=[s,a.p,a.r,g.length];z.mem=[...z.mem.filter(x=>!(x[1]===a.r&&(x[0]===s||x[0]===a.p))),[s,a.r]].slice(-14);
  if(g.length){S.hands[a.p]=S.hands[a.p].filter(c=>R(c)!==a.r);h.push(...g);S.msg=nameOf(S,a.p)+' dà '+g.length+' × '+RANK[a.r]+' a '+nameOf(S,s);ancora=true}
  else{S.msg=nameOf(S,s)+' chiede '+RANK[a.r]+' a '+nameOf(S,a.p)+': niente';if(H.deck.length){const c=H.deck.pop();h.push(c);if(R(c)===a.r){ancora=true;S.msg+=', ma lo pesca'}else S.msg+=', pesca'}}
  this.giu(S,s);this.riempi(Q);if(S.hands.every(x=>!x.length)){S.turn=-1;S.w=2200;return true}
  if(!ancora||!S.hands[s].length)S.turn=nextWith(S,s);return true},
 adv(Q){const S=Q.S,n=S.z.q.map(x=>x.length);done(Q,['Quartetti'],n.map(x=>[x]),n)},
 bot({S},s){const z=S.z,h=S.hands[s],o=[];for(const r of new Set(h.map(R)))for(let p=0;p<S.n;p++)if(p!==s&&S.hands[p].length){const no=z.l&&z.l[0]===s&&z.l[1]===p&&z.l[2]===r&&!z.l[3];o.push({t:'ask',p,r,v:h.filter(c=>R(c)===r).length*2+(z.mem.some(x=>x[0]===p&&x[1]===r)&&(S.lv||rnd(3))?9:0)+rnd(40)/10-(no?6:0)})}const a=maxBy(o,x=>x.v);return{t:'ask',p:a.p,r:a.r}}};
VX.quart=u=>{const{S,m,my,sels,btn}=u,z=S.z,c=sels[0];
 return{t:`<div class="pile2">${z.dk?`<div>${u.card(null)}</div>`:''}<div><b>${z.dk?z.dk+' nel mazzo':'Mazzo finito'}</b><p class="note">${10-sum(z.q.map(x=>x.length))} quartetti da fare</p></div></div><div class="qrt">${seggi(S,m).map(i=>`<div><b>${i===m?'Tu':u.nm(i)}</b><span>${z.q[i].map(r=>`<i>${RANK[r]}</i>`).join('')||'<small class="note">nessun quartetto</small>'}</span></div>`).join('')}</div>`,
  q:my?c!=null?`<p>${S.n>2?'A chi chiedi '+RANK[R(c)]+'?':''}</p>${S.hands.map((h,i)=>i!==m&&h.length?btn(S.n>2?u.nm(i):'Chiedi '+RANK[R(c)]+' a '+u.nm(i),{t:'ask',p:i,r:R(c)}):'').join('')}`:`<p>${S.msg?u.esc(S.msg)+'. ':''}Tocca a te: scegli il valore da chiedere</p>`:'',
  h:m<0?null:{c:S.hands[m],draw:x=>u.card(x),name:cname}}};

/* ---------- Mercante in fiera ---------- */
const LOT=[2,3,4];
EX.mercante={
 deal(Q){const{S,H}=Q;H.deck=shuffle([...Array(40).keys()]);for(let i=0;i<S.n*5;i++)S.hands[i%S.n].push(H.deck.pop());S.z={ch:Array(S.n).fill(80),pot:20*S.n,f:'asta',lot:0,cur:0,who:-1,out:[],top:null,sc:0,tot:0,pr:null}},
 chiudi(Q){const{S,H}=Q,z=S.z,k=LOT[z.lot];if(z.who>=0){z.ch[z.who]-=z.cur;z.pot+=z.cur;for(let i=0;i<k;i++)S.hands[z.who].push(H.deck.pop());S.msg=nameOf(S,z.who)+' compra il lotto per '+z.cur}else S.msg='Nessuno compra: il lotto torna al mercante';z.st=(z.who>=0?z.who:S.turn>=0?S.turn:0);S.turn=-1;S.w=1700},
 act(Q,s,a){const S=Q.S,z=S.z;if(z.f!=='asta')return false;if(a.t==='pass'){z.out.push(s);S.msg=nameOf(S,s)+' passa'}else if(a.t==='bid'){if(!int(a.v,5,z.ch[s])||a.v%5||a.v<=z.cur)return false;z.cur=a.v;z.who=s;S.msg=nameOf(S,s)+' offre '+a.v}else return false;
  for(let i=1;i<=S.n;i++){const p=(s+i)%S.n;if(p===z.who||z.out.includes(p))continue;if(z.ch[p]<z.cur+5){z.out.push(p);continue}S.turn=p;return true}this.chiudi(Q);return true},
 adv(Q){const{S,H}=Q,z=S.z;if(z.f==='asta'){z.lot++;if(z.lot<LOT.length){Object.assign(z,{cur:0,who:-1,out:[]});S.turn=(z.st+1)%S.n;const p=Array.from({length:S.n},(_,i)=>(S.turn+i)%S.n).find(i=>z.ch[i]>=5);if(p!=null){S.turn=p;S.msg='';return}}
   const t=shuffle(S.hands.flat());z.f='scopri';z.tot=t.length;H.pr=t.slice(0,3);H.ord=t.slice(3);z.res=H.ord.length;S.turn=-1;S.w=2200;S.msg='Il mercante ha scelto le tre carte premio';return}
  if(z.f==='scopri'){if(H.ord.length){const k=H.ord.length>14?2:1,g=[];z.top=[];for(let i=0;i<k;i++){const c=H.ord.pop(),p=S.hands.findIndex(h=>h.includes(c));S.hands[p]=S.hands[p].filter(x=>x!==c);z.top.push(c);g.push(nameOf(S,p))}z.res=H.ord.length;S.w=z.res<5?1500:950;S.msg=[...new Set(g)].join(' e ')+(new Set(g).size>1?' perdono una carta':k>1?' perde due carte':' perde '+cname(z.top[0]));return}
   const a=Math.round(z.pot*.3),b=Math.round(z.pot*.2),v=[z.pot-a-b,a,b];z.pr=H.pr.map((c,i)=>[c,S.hands.findIndex(h=>h.includes(c)),v[i]]);z.pr.forEach(([,p,x])=>z.ch[p]+=x);z.pot=0;z.f='fine';S.rev=1;S.w=5000;S.msg='Ecco le tre carte premio!';return}
  const mx=Math.max(...z.ch);done(Q,['Monete'],z.ch.map(x=>[x]),z.ch.map(x=>x===mx?1:0),'')},
 bot({S},s){const z=S.z,k=LOT[z.lot],n=sum(S.hands.map(h=>h.length))+k,v=k*(z.pot+z.cur)/n*(.65+((s*7+z.lot*3+S.r)%6)*.13);const o=z.cur+(z.cur<v*.5&&rnd(2)?10:5);const x=o<=z.ch[s]?o:z.cur+5;return x<=v&&x<=z.ch[s]*.7?{t:'bid',v:x}:{t:'pass'}}};
const mon=x=>`<b class="mon">${x}</b>`;
VX.mercante=u=>{const{S,m,my,btn}=u,z=S.z,pre=['Primo premio','Secondo premio','Terzo premio'];
 const t=z.f==='asta'?`<p><b>Lotto ${z.lot+1} di 3</b><br><span class="note">${LOT[z.lot]} carte coperte</span></p><div class="pile2"><div class="fanx">${Array(LOT[z.lot]).fill(u.card(null)).join('')}</div></div><p style="font-size:18px">${z.who>=0?`${u.nm(z.who)} offre ${mon(z.cur)}`:'Nessuna offerta'}</p>`
  :z.f==='scopri'?`<div class="pile2"><div class="fanx sep">${(z.top||[null,null,null]).map(c=>u.card(c,'pop')).join('')}</div></div><p style="font-size:18px"><b>${z.top?z.res?`Ancora ${z.res} da scoprire`:'Restano solo i premi!':'Tre carte premio, coperte'}</b></p>`
  :`<div class="prm">${z.pr.map(([c,p,v],i)=>`<div>${u.card(c,'pop')}<b>${u.nm(p)}</b><span>${pre[i]}<br>${mon(v)}</span></div>`).join('')}</div>`;
 const off=my?[5,10,20].map(k=>z.cur+k).filter(v=>v<=z.ch[m]):[];
 return{t:t+(z.pot?`<p>Piatto ${mon(z.pot)}</p>`:''),q:my?`<p>${S.msg?u.esc(S.msg)+'. ':''}Hai ${z.ch[m]} monete</p>${off.map(v=>btn('Offri '+v,{t:'bid',v})).join('')}${btn('Passo',{t:'pass'})}`:'',
  h:m<0||!S.hands[m].length?null:{c:S.hands[m],bar:false,draw:x=>u.card(x),name:cname,cap:z.f==='scopri'?'Le tue carte ancora in gioco':'Le tue carte'}}};

/* ---------- Chiudi la scatola ---------- */
const scomb=(t,k)=>{const o=[],go=(i,l,q)=>{if(q===k){o.push(l);return}for(let j=i;j<10&&q+j<=k;j++)if(t[j])go(j+1,[...l,j],q+j)};go(1,[],0);return o};
const aperti=t=>t.reduce((x,v,i)=>x+(v?i:0),0);
EX.scatola={
 deal({S}){S.z={t:[0,1,1,1,1,1,1,1,1,1],d:null,res:Array(S.n).fill(null),g:S.turn}},
 act({S},s,a){const z=S.z;if(a.t==='roll'){if(z.d)return false;z.d=roll(aperti(z.t)<=6?1:2);const k=sum(z.d);S.msg='';if(!scomb(z.t,k).length){z.res[s]=aperti(z.t);S.msg=nameOf(S,s)+' fa '+k+' e si ferma a '+z.res[s];z.st=s;S.turn=-1;S.w=2300}return true}
  if(a.t!=='shut'||!z.d||!Array.isArray(a.x)||!a.x.length||new Set(a.x).size!==a.x.length||!a.x.every(i=>int(i,1,9)&&z.t[i])||sum(a.x)!==sum(z.d))return false;a.x.forEach(i=>z.t[i]=0);z.d=null;S.msg=nameOf(S,s)+' chiude '+a.x.join(' e ');
  if(!aperti(z.t)){z.res[s]=0;z.win=s;S.msg=nameOf(S,s)+' chiude la scatola!';S.turn=-1;S.w=2600}return true},
 adv(Q){const S=Q.S,z=S.z,p=(z.st+1)%S.n;if(z.win!=null||p===z.g){const n=z.win!=null?z.res.map((_,i)=>i===z.win?1:0):z.res.map(x=>-x);return fine1(Q,n,['Aperti'],z.res.map(x=>[x==null?'–':x]))}
  z.t=[0,1,1,1,1,1,1,1,1,1];z.d=null;S.turn=p;S.msg=''},
 bot({S},s){const z=S.z;if(!z.d)return{t:'roll'};return{t:'shut',x:maxBy(scomb(z.t,sum(z.d)),x=>-x.length*3+Math.max(...x)+rnd(2))}}};
VX.scatola=u=>{const{S,m,my,sels,btn}=u,z=S.z,k=z.d?sum(z.d):0,x=sels.filter(i=>z.t[i]),q=sum(x),chi=S.turn>=0?S.turn:z.st??0;
 return{t:`<p><b>${chi===m?'La tua scatola':'Scatola di '+u.nm(chi)}</b></p><div class="sct">${[1,2,3,4,5,6,7,8,9].map(i=>`<button ${my&&z.d&&z.t[i]?`data-a="pick" data-v="${i}"`:'disabled'} class="${z.t[i]?x.includes(i)?'sel':'':'giu'}" aria-label="${i}${z.t[i]?'':', chiuso'}">${i}</button>`).join('')}</div><div class="dr ${u.fresh&&z.d?'go':''}">${(z.d||(aperti(z.t)<=6?[0]:[0,0])).map(v=>die(v)).join('')}</div><p class="note">${z.d?'Totale '+k:'Aperti: '+aperti(z.t)}</p>${z.res.some(r=>r!=null)?`<p>${z.res.map((r,i)=>r==null?'':`${u.nm(i)} <b style="color:var(--gold)">${r}</b>`).filter(Boolean).join(' · ')}</p>`:''}`,
  q:my?z.d?q===k?btn('Chiudi '+x.sort().join(' + '),{t:'shut',x}):`<p>${x.length?q>k?`${q} è troppo: serve ${k}`:`Hai ${q}, mancano ${k-q}`:`Tocca i numeri che fanno ${k}`}</p>`:`<p>${S.msg?u.esc(S.msg)+'. ':''}Tocca a te</p>${btn('Tira',{t:'roll'})}`:''}};

/* ---------- Nave, capitano, ciurma ---------- */
EX.ciurma={
 deal({S}){S.z={k:0,d:null,left:3,res:Array(S.n).fill(null),g:S.turn}},
 stop(S,s){const z=S.z;z.res[s]=z.k===3?sum(z.d):0;S.msg=nameOf(S,s)+(z.k===3?' porta un carico di '+z.res[s]:' resta in porto');z.st=s;S.turn=-1;S.w=2300},
 act({S},s,a){const z=S.z;if(a.t==='stop'){if(z.k<3||!z.d)return false;this.stop(S,s);return true}if(a.t!=='roll'||!z.left)return false;let d=roll(z.k===3?2:5-z.k);z.nw=[];z.left--;S.msg='';while(z.k<3){const i=d.indexOf(6-z.k);if(i<0)break;d.splice(i,1);z.nw.push(6-z.k);z.k++}z.d=d;if(!z.left)this.stop(S,s);return true},
 adv(Q){const S=Q.S,z=S.z,p=(z.st+1)%S.n;if(p===z.g)return fine1(Q,z.res,['Carico'],z.res.map(x=>[x]));Object.assign(z,{k:0,d:null,left:3,nw:[]});S.turn=p;S.msg=''},
 bot({S},s){const z=S.z;if(z.k<3||!z.d)return{t:'roll'};const q=sum(z.d),b=Math.max(0,...z.res.map(x=>x||0));return q>b&&q>6||q>8?{t:'stop'}:{t:'roll'}}};
VX.ciurma=u=>{const{S,m,my,btn}=u,z=S.z,chi=S.turn>=0?S.turn:z.st??0;
 return{t:`<p><b>${chi===m?'La tua nave':'Nave di '+u.nm(chi)}</b></p><div class="cium">${['Nave','Capitano','Ciurma'].map((n,i)=>`<div class="${z.k>i?'si':''}">${die(z.k>i?6-i:0)}<b>${n}</b></div>`).join('')}</div><p class="note">${z.k===3?'Carico':'Altri dadi'}</p><div class="dr ${u.fresh&&z.d?'go':''}">${(z.d||[0,0]).map(v=>die(v)).join('')}</div><p class="note">${z.left} ${z.left===1?'tiro rimasto':'tiri rimasti'}</p>${z.res.some(r=>r!=null)?`<p>${z.res.map((r,i)=>r==null?'':`${u.nm(i)} <b style="color:var(--gold)">${r}</b>`).filter(Boolean).join(' · ')}</p>`:''}`,
  q:my?`<p>${S.msg?u.esc(S.msg)+'. ':''}${z.k===3&&z.d?'Carico '+sum(z.d):'Serve '+['un 6','un 5','un 4','il carico'][z.k]}</p>${btn(z.d?z.k===3?'Ritira il carico':'Ritira':'Tira i dadi',{t:'roll'})}${z.k===3&&z.d?btn('Mi fermo',{t:'stop'}):''}`:''}};

/* ---------- Gioco dell'oca ---------- */
const OCHE=[5,9,14,18,23,27,32,36,41,45,50,54,59], SPE={6:'Ponte',19:'Locanda',31:'Pozzo',42:'Labirinto',52:'Prigione',58:'Scheletro',63:'Arrivo'};
const SPIR=(()=>{const g=Array(63).fill(0);let t=0,b=6,l=0,r=8,n=1;while(n<64){for(let x=l;x<=r&&n<64;x++)g[b*9+x]=n++;b--;for(let y=b;y>=t&&n<64;y--)g[y*9+r]=n++;r--;for(let x=r;x>=l&&n<64;x--)g[t*9+x]=n++;t++;for(let y=t;y<=b&&n<64;y++)g[y*9+l]=n++;l++}return g})();
const PED=['#e8553c','#f9c846','#3f8fe0','#35a85a','#a45bd0','#fffaf0'];
EX.oca={
 deal({S}){S.z={p:Array(S.n).fill(0),st:Array(S.n).fill(0),d:null,l:-1,pr:Array(S.n).fill(1)}},
 act({S},s,a){const z=S.z;if(a.t!=='roll')return false;const d=roll(2),k=sum(d),N=nameOf(S,s);z.d=d;z.l=s;let p=z.p[s],t=N+' fa '+k,ind=false;const primo=z.pr[s];z.pr[s]=0;
  if(primo&&k===9){p=d.includes(6)?26:53;t+=' e vola alla '+p}
  else{const muovi=()=>{p+=k;if(p>63){p=126-p;ind=true}};muovi();for(let i=0;i<13&&OCHE.includes(p)&&!ind;i++){muovi();if(!i)t+=', oca'}if(ind)t+=', torna indietro alla '+p}
  if(p===6){p=12;t+=': ponte, va alla 12'}else if(p===42){p=39;t+=': labirinto, torna alla 39'}else if(p===58){p=1;t+=': scheletro, torna alla 1'}else if(p===19){z.st[s]=1;t+=': locanda, fermo un turno'}else if(p===31||p===52){z.st[s]=2;t+=': '+(p===31?'pozzo':'prigione')+', fermo due turni'}
  z.p[s]=p;S.msg=t;if(p===63){S.msg=N+' arriva alla 63!';S.turn=-1;S.w=2800;z.win=s;return true}
  let q=(s+1)%S.n;while(z.st[q]>0){z.st[q]--;q=(q+1)%S.n}S.turn=q;return true},
 adv(Q){const S=Q.S,z=S.z;done(Q,['Casella'],z.p.map(x=>[x]),z.p.map((_,i)=>i===z.win?1:0))},
 bot(){return{t:'roll'}}};
const OI={oca:'<path d="M20 64c4 16 22 22 40 18 16-3 24-16 20-30-8 8-18 8-26 4 6-10 6-24-2-32-7-7-18-5-21 4l-13 6 13 3c4 8 0 14-6 18-5 3-6 6-5 9z" fill="#fffdf4" stroke="#33211a" stroke-width="4" stroke-linejoin="round"/><path d="M31 28l-13 6 13 3z" fill="#f08a24"/><circle cx="40" cy="27" r="3.500" fill="#33211a"/>',
 6:'<path d="M8 70V50q42-34 84 0v20H76q-26-30-52 0z" fill="#c98a4a" stroke="#33211a" stroke-width="4" stroke-linejoin="round"/>',19:'<path d="M22 84V44l28-24 28 24v40z" fill="#e3b26a" stroke="#33211a" stroke-width="4"/><path d="M42 84V60h16v24z" fill="#7b3a1a"/>',31:'<path d="M22 52h56v32H22z" fill="#9aa5ad" stroke="#33211a" stroke-width="4"/><path d="M28 52V28M72 52V28M20 30l30-16 30 16z" fill="#b3271a" stroke="#33211a" stroke-width="4"/>',
 42:'<path d="M50 50h10v12H38V38h34v36H26V26h58v60" fill="none" stroke="#2c7f4d" stroke-width="7"/>',52:'<path d="M18 20h64v64H18z" fill="#6f7c86" stroke="#33211a" stroke-width="4"/><path d="M34 20v64M50 20v64M66 20v64" stroke="#1c2328" stroke-width="6"/>',58:'<path d="M50 14c-22 0-32 14-32 30 0 12 6 18 14 22v14h36V66c8-4 14-10 14-22 0-16-10-30-32-30z" fill="#fffdf4" stroke="#33211a" stroke-width="4"/><circle cx="38" cy="46" r="8" fill="#33211a"/><circle cx="62" cy="46" r="8" fill="#33211a"/><path d="M42 80V68M50 80V68M58 80V68" stroke="#33211a" stroke-width="4"/>',
 63:'<path d="M28 90V12M28 14h46l-12 15 12 15H28z" fill="#e8553c" stroke="#33211a" stroke-width="5" stroke-linejoin="round"/>'};
VX.oca=u=>{const{S,m,my,btn}=u,z=S.z;
 return{t:`${board(9,7,SPIR.map(n=>{const o=OCHE.includes(n),q=OI[o?'oca':n],w=z.p.map((p,i)=>p===n?i:-1).filter(i=>i>=0);return`<button disabled class="oc ${o?'o':SPE[n]?'s':n%2?'a':'b'} ${z.l>=0&&z.p[z.l]===n?'la':''}" aria-label="${n}${SPE[n]?' '+SPE[n]:o?' oca':''}${w.length?': '+w.map(u.nm).join(', '):''}"><small>${n}</small>${q?`<svg viewBox="0 0 100 100">${q}</svg>`:''}${w.length?`<span class="pdn n${w.length}">${w.map(i=>`<i style="background:${PED[i]}"></i>`).join('')}</span>`:''}</button>`}).join(''))}<div class="dr ${u.fresh&&z.d?'go':''}" style="min-height:48px">${(z.d||[0,0]).map(v=>die(v)).join('')}</div>`,
  q:my?`<p>${S.msg?u.esc(S.msg)+'. ':''}Tocca a te</p>${btn('Tira i dadi',{t:'roll'})}`:''}};

/* ---------- Memoria ---------- */
EX.memoria={
 deal({S,H}){const x=shuffle([...Array(52).keys()]).slice(0,15);H.m=shuffle([...x,...x]);S.z={f:Array(30).fill(null),up:[],k:{},n:Array(S.n).fill(0),l:[]}},
 act({S,H},s,a){const z=S.z;if(a.t!=='flip'||!int(a.i,0,29)||z.f[a.i]!=null)return false;const c=H.m[a.i];z.f[a.i]=c;z.k[a.i]=c;z.up.push(a.i);S.msg='';if(z.up.length<2)return true;const[i,j]=z.up;
  if(z.f[i]===z.f[j]){z.n[s]++;S.msg=nameOf(S,s)+' trova la coppia!';z.ok=1}else z.ok=0;z.s=s;S.turn=-1;S.w=z.ok?1000:1700;return true},
 adv(Q){const S=Q.S,z=S.z;for(const i of z.up){z.f[i]=z.ok?-1:null;if(z.ok)delete z.k[i]}z.up=[];S.msg='';if(z.f.every(x=>x===-1))return fine1(Q,z.n,['Coppie'],z.n.map(x=>[x]));S.turn=z.ok?z.s:(z.s+1)%S.n},
 bot({S},s){const z=S.z,p=S.lv?.85:.4,lib=z.f.map((x,i)=>x==null?i:-1).filter(i=>i>=0),ric=lib.filter(i=>z.k[i]!=null&&Math.random()<p),ign=lib.filter(i=>z.k[i]==null);
  if(z.up.length){const c=z.f[z.up[0]],j=ric.find(i=>z.k[i]===c);return{t:'flip',i:j??caso(ign.length?ign:lib)}}
  for(const i of ric)if(ric.some(j=>j!==i&&z.k[j]===z.k[i]))return{t:'flip',i};return{t:'flip',i:caso(ign.length?ign:lib)}}};
VX.memoria=u=>{const{S,m,my}=u,z=S.z;return{t:`<div class="bdw"><div class="mem">${z.f.map((c,i)=>c===-1?'<i></i>':`<button ${my&&c==null?`data-a="x" data-v='{"t":"flip","i":${i}}'`:'disabled'} class="${c!=null?'su':''}" aria-label="Carta ${i+1}">${c==null?u.card(null):u.fcard(c,u.fresh&&z.up[z.up.length-1]===i?'gira':'')}</button>`).join('')}</div></div>`,q:my?`<p>${z.up.length?'Scopri la seconda carta':'Tocca a te: scopri una carta'}</p>`:''}};

/* ---------- Cinque in fila ---------- */
const N5=11,L5=[],S5=Array.from({length:N5*N5},()=>[]);for(let r=0;r<N5;r++)for(let c=0;c<N5;c++)for(const[a,b]of[[0,1],[1,0],[1,1],[1,-1]]){const l=[0,1,2,3,4].map(k=>[r+a*k,c+b*k]);if(l.every(([y,x])=>y<N5&&x>=0&&x<N5)){const v=l.map(([y,x])=>y*N5+x);v.forEach(i=>S5[i].push(v));L5.push(v)}}
EX.cinque={
 deal({S}){S.z={b:Array(N5*N5).fill(0),l:-1,w:null,ne:S.turn}},
 act({S},s,a){const z=S.z;if(a.t!=='put'||!int(a.i,0,N5*N5-1)||z.b[a.i])return false;z.b[a.i]=s+1;z.l=a.i;S.msg='';const w=S5[a.i].filter(l=>l.every(i=>z.b[i]===s+1));if(w.length||z.b.every(Boolean)){z.w=[...new Set(w.flat())];S.turn=-1;S.w=2600;S.msg=w.length?nameOf(S,s)+' ne fa cinque!':'Griglia piena'}else S.turn=1-s;return true},
 adv(Q){const S=Q.S,w=S.z.w.length?S.z.b[S.z.w[0]]-1:-1;done(Q,[],[[],[]],[0,1].map(i=>i===w?1:0),w<0?'Parità: non segna nessuno.':'')},
 bot({S},s){const b=S.z.b,me=s+1;if(b.every(x=>!x))return{t:'put',i:60};const A=[1,10,70,700,1e5],B=[1,9,60,520,2e4],lib=b.map((x,i)=>x?-1:i).filter(i=>i>=0),v=i=>{let t=0;for(const l of S5[i]){let a=0,o=0;for(const j of l)if(b[j]===me)a++;else if(b[j])o++;if(!o)t+=A[a];else if(!a)t+=B[o]}return t};
  return{t:'put',i:maxBy(lib,i=>{const x=v(i);return x*(S.lv?1:.55+Math.random()*.45)+Math.random()})}}};
VX.cinque=u=>{const{S,m,my}=u,z=S.z,C=[['#22303a','#0b1318'],['#fffaf0','#bfb194']];return{t:board(N5,N5,z.b.map((v,i)=>xb(my&&!v?{t:'put',i}:null,z.w?.includes(i)?'hi':i===z.l?'la':'',v?disc(...C[v-1===z.ne?0:1]):'',`Riga ${(i/N5|0)+1}, colonna ${i%N5+1}`)).join('')),q:my?`Tocca a te: hai le ${m===z.ne?'nere':'bianche'}`:''}};

/* ---------- Punti e quadrati: 30 lati orizzontali, poi 30 verticali ---------- */
const QL=i=>{const r=i/5|0,c=i%5;return[r*5+c,(r+1)*5+c,30+r*6+c,30+r*6+c+1]}, QE=Array.from({length:60},(_,e)=>[...Array(25).keys()].filter(q=>QL(q).includes(e)));
EX.quadri={
 deal({S}){S.z={e:Array(60).fill(0),b:Array(25).fill(0),l:-1}},
 act({S},s,a){const z=S.z;if(a.t!=='lato'||!int(a.i,0,59)||z.e[a.i])return false;z.e[a.i]=s+1;z.l=a.i;let k=0;for(const q of QE[a.i])if(QL(q).every(e=>z.e[e])){z.b[q]=s+1;k++}S.msg=k?nameOf(S,s)+(k>1?' chiude due quadrati!':' chiude un quadrato!'):'';if(z.b.every(Boolean)){S.turn=-1;S.w=2400}else if(!k)S.turn=(s+1)%S.n;return true},
 adv(Q){const S=Q.S,n=S.hands.map((_,i)=>S.z.b.filter(x=>x===i+1).length);fine1(Q,n,['Quadrati'],n.map(x=>[x]))},
 bot({S},s){const e=S.z.e,lib=e.map((x,i)=>x?-1:i).filter(i=>i>=0),lati=(q,f)=>QL(q).filter(i=>f[i]).length,ch=lib.find(i=>QE[i].some(q=>lati(q,e)===3));if(ch!=null&&(S.lv||rnd(6)))return{t:'lato',i:ch};
  const sic=lib.filter(i=>QE[i].every(q=>lati(q,e)<2));if(sic.length&&(S.lv||rnd(5)))return{t:'lato',i:caso(sic)};
  const costo=i=>{const f=[...e];f[i]=1;let n=0;for(;;){const j=f.findIndex((x,k)=>!x&&QE[k].some(q=>lati(q,f)===3));if(j<0)return n;n+=QE[j].filter(q=>lati(q,f)===3).length;f[j]=1}};return{t:'lato',i:maxBy(shuffle(lib),i=>-costo(i))}}};
VX.quadri=u=>{const{S,m,my}=u,z=S.z,cel=[];for(let y=0;y<11;y++)for(let x=0;x<11;x++){const r=y>>1,c=x>>1;if(y%2===0&&x%2===0)cel.push('<i class="pu"></i>');else if(y%2&&x%2){const v=z.b[r*5+c];cel.push(`<i class="qd" ${v?`style="background:${PED[v-1]}"`:''}></i>`)}else{const i=y%2===0?r*5+c:30+r*6+c,v=z.e[i];cel.push(`<button ${my&&!v?`data-a="x" data-v='{"t":"lato","i":${i}}'`:'disabled'} class="lt ${y%2?'v':'o'} ${v?'si':''} ${z.l===i?'la':''}" ${v?`style="--p:${PED[v-1]}"`:''} aria-label="Lato ${i+1}"></button>`)}}
 return{t:`<div class="bdw"><div class="qdr">${cel.join('')}</div></div>`,q:my?`<p>${S.msg?u.esc(S.msg)+' ':''}Tocca a te: scegli un lato</p>`:''}};

/* ---------- Mulino ---------- */
const MP=[[0,0],[0,3],[0,6],[1,1],[1,3],[1,5],[2,2],[2,3],[2,4],[3,0],[3,1],[3,2],[3,4],[3,5],[3,6],[4,2],[4,3],[4,4],[5,1],[5,3],[5,5],[6,0],[6,3],[6,6]],
 MM=[[0,1,2],[3,4,5],[6,7,8],[9,10,11],[12,13,14],[15,16,17],[18,19,20],[21,22,23],[0,9,21],[3,10,18],[6,11,15],[1,4,7],[16,19,22],[8,12,17],[5,13,20],[2,14,23]], MA=MP.map((_,i)=>[...new Set(MM.flatMap(l=>{const k=l.indexOf(i);return k<0?[]:k===1?[l[0],l[2]]:[l[1]]}))]);
const mfila=(b,i)=>MM.some(l=>l.includes(i)&&l.every(j=>b[j]===b[i])), mcnt=(b,p)=>b.filter(x=>x===p).length;
const mtog=(b,p)=>{const o=b.map((x,i)=>x===p?i:-1).filter(i=>i>=0),f=o.filter(i=>!mfila(b,i));return f.length?f:o};
const mmos=(z,s)=>{const p=s+1,b=z.b;if(z.h[s])return b.map((x,i)=>x?null:{t:'put',i}).filter(Boolean);const o=[],v=mcnt(b,p)===3;b.forEach((x,a)=>{if(x===p)(v?[...b.keys()]:MA[a]).forEach(i=>{if(!b[i])o.push({t:'mv',a,i})})});return o};
const mfai=(z,s,a)=>{const n={b:[...z.b],h:[...z.h]};if(a.t==='put')n.h[s]--;else n.b[a.a]=0;n.b[a.i]=s+1;return n};
EX.mulino={
 deal({S}){S.z={b:Array(24).fill(0),h:[9,9],tk:0,l:[],q:0}},
 fine(S,s){const z=S.z,o=1-s;if(!z.h[o]&&(mcnt(z.b,o+1)<3||!mmos(z,o).length)){z.win=s;S.msg=nameOf(S,s)+' vince la partita!';S.turn=-1;S.w=2600}else if(z.q>=100){z.win=-1;S.msg='Patta';S.turn=-1;S.w=2400}else S.turn=o},
 act({S},s,a){const z=S.z;if(z.tk){if(a.t!=='take'||!mtog(z.b,2-s).includes(a.i))return false;z.b[a.i]=0;z.tk=0;z.l=[a.i];z.q=0;S.msg=nameOf(S,s)+' toglie una pedina';this.fine(S,s);return true}
  if(!mmos(z,s).some(m=>m.t===a.t&&m.i===a.i&&m.a===a.a))return false;const n=mfai(z,s,a);z.b=n.b;z.h=n.h;z.l=a.t==='mv'?[a.a,a.i]:[a.i];z.q=a.t==='put'?0:z.q+1;S.msg='';if(mfila(z.b,a.i)&&mtog(z.b,2-s).length){z.tk=1;S.msg=nameOf(S,s)+' fa mulino!'}else this.fine(S,s);return true},
 adv(Q){const S=Q.S,w=S.z.win;done(Q,['Pedine'],[0,1].map(i=>[mcnt(S.z.b,i+1)]),[0,1].map(i=>i===w?1:0),w<0?'Patta: non segna nessuno.':'')},
 bot({S},s){const z=S.z,p=s+1,o=2-s;const val=(b,h)=>{let v=(mcnt(b,p)+h[s]-mcnt(b,o)-h[1-s])*30;for(const l of MM){const a=l.filter(i=>b[i]===p).length,q=l.filter(i=>b[i]===o).length;if(!q)v+=[0,1,5,9][a];if(!a)v-=[0,1,6,9][q]}b.forEach((x,i)=>{if(x)v+=(x===p?1:-1)*MA[i].filter(j=>!b[j]).length*.6});return v};
  const cattura=(n,q,g)=>{const t=mtog(n.b,3-q);let m=null;for(const i of t){const b=[...n.b];b[i]=0;const v=val(b,n.h)*g;if(!m||v>m.v)m={v,b}}return m?{b:m.b,h:n.h}:n};
  if(z.tk)return{t:'take',i:maxBy(shuffle(mtog(z.b,o)),i=>{const b=[...z.b];b[i]=0;return val(b,z.h)})};
  return maxBy(shuffle(mmos(z,s)),a=>{let n=mfai(z,s,a);if(mfila(n.b,a.i))n=cattura(n,p,1);if(!S.lv)return val(n.b,n.h)+rnd(14);if(!n.h[1-s]&&mcnt(n.b,o)<3)return 9999;let w=1e9;const R0=mmos(n,1-s);if(!R0.length)return 9999;for(const r of R0){let k=mfai(n,1-s,r);if(mfila(k.b,r.i))k=cattura(k,o,-1);w=Math.min(w,val(k.b,k.h))}return w})}};
VX.mulino=u=>{const{S,m,my,sels}=u,z=S.z,C=[['#fffaf0','#b9a888'],['#a32a1a','#5c1208']],a=sels[0],M=my&&!z.tk?mmos(z,m):[],tog=my&&z.tk?mtog(z.b,2-m):[],da=new Set(M.filter(x=>x.t==='mv').map(x=>x.a)),verso=new Map(M.filter(x=>x.t==='put'||x.a===a).map(x=>[x.i,x]));
 const cel=Array(49).fill('<i></i>');MP.forEach(([r,c],i)=>{const v=z.b[i],t=verso.get(i);cel[r*7+c]=xb(tog.includes(i)?{t:'take',i}:t?t:da.has(i)?{sel:a===i?[]:[i]}:null,(tog.includes(i)?'cap ':'')+(t?z.h[m]?'put ':'to ':'')+(a===i?'hi ':z.l.includes(i)?'la ':''),v?disc(...C[v-1]):'',`Incrocio ${i+1}`)});
 return{t:`<div class="bdw"><div class="bd" style="--c:7;--q:7"><svg class="ln" viewBox="0 0 70 70"><path d="M5 5h60v60H5zM15 15h40v40H15zM25 25h20v20H25zM35 5v20M35 45v20M5 35h20M45 35h20"/></svg>${cel.join('')}</div></div>${z.h[0]+z.h[1]?`<p class="note">Da mettere: ${[0,1].map(i=>u.nm(i)+' '+z.h[i]).join(', ')}</p>`:''}`,
  q:my?`${S.msg?u.esc(S.msg)+' ':''}${z.tk?'Togli una pedina all’altro':z.h[m]?`Tocca a te: metti una pedina ${m?'rossa':'bianca'}`:a==null?'Tocca a te: scegli una pedina':'Scegli dove spostarla'}`:''}};

{const old=VX.chip,pl=(n,a,b)=>n+' '+(n===1?a:b);VX.chip=(S,s)=>{const z=S.z;switch(S.g){
 case'cuori':return pl(z.pt[s],'punto','punti');case'riga':return pl(S.hands[s].length,'carta','carte')+(z.ps.includes(s)?'<br>passa':'');case'quart':return pl(S.hands[s].length,'carta','carte')+'<br>'+pl(z.q[s].length,'quart.','quart.');
 case'mercante':return z.ch[s]+' mon.<br>'+pl(S.hands[s].length,'carta','carte');case'scatola':return z.res[s]==null?S.turn===s?'gioca':'aspetta':z.res[s]===0?'chiusa!':z.res[s]+' aperti';case'ciurma':return z.res[s]==null?S.turn===s?'gioca':'aspetta':z.res[s]?'carico '+z.res[s]:'in porto';
 case'oca':return`<span class="pdi" style="background:${PED[s]}"></span>${z.p[s]||'via'}${z.st[s]?' · fermo':''}`;case'memoria':return pl(z.n[s],'coppia','coppie');case'cinque':return s===z.ne?'nere':'bianche';case'quadri':return`<span class="pdi" style="background:${PED[s]}"></span>`+z.b.filter(x=>x===s+1).length;case'mulino':return pl(mcnt(z.b,s+1)+z.h[s],s?'rossa':'bianca',s?'rosse':'bianche')}return old(S,s)}}
Object.assign(VX.art,{cuori:(c,f)=>[1,50,12].map(x=>f(x)).join(''),riga:(c,f)=>[18,19,20].map(x=>f(x)).join(''),quart:c=>[6,16,26].map(x=>c(x)).join(''),mercante:c=>[9,29,19].map(x=>c(x)).join(''),
 scatola:()=>bmini([1,2,3,4,5].map((n,i)=>`<rect x="${6+i*22}" y="${i%2?16:4}" width="19" height="32" rx="4" fill="${i%2?'#7c5230':'#f0c98a'}" stroke="#33211a" stroke-width="1.500"/><text x="${15.500+i*22}" y="${i%2?38:27}" text-anchor="middle" font-family="Caprasimo,serif" font-size="17" fill="#2a1a10">${n}</text>`).join('')),ciurma:()=>[6,5,4].map(v=>die(v)).join(''),
 oca:()=>`<svg viewBox="0 0 100 100">${OI.oca}</svg>`,memoria:(c,f)=>f(23)+c(null)+f(23),cinque:()=>bmini([0,1,2,3,4].map(i=>`<circle cx="${20+i*20}" cy="22" r="9" fill="${i===2?'#fffaf0':'#22303a'}" stroke="#0006"/>`).join('')),
 quadri:()=>bmini('<path d="M30 6h30v30H30z" fill="#e8553c"/><path d="M60 6h30v30H60z" fill="#3f8fe0"/><path d="M30 6h60M30 36h60M30 6v30M60 6v30M90 6v30" stroke="#fffaf0" stroke-width="4" stroke-linecap="round"/>'),mulino:()=>bmini('<path d="M38 2h44v40H38zM48 11h24v22H48zM60 2v9M60 33v9M38 22h10M72 22h10" fill="none" stroke="#f3e2be" stroke-width="2"/><circle cx="38" cy="2" r="5" fill="#fffaf0"/><circle cx="60" cy="11" r="5" fill="#a32a1a"/><circle cx="82" cy="22" r="5" fill="#fffaf0"/>')});
