/* Calendario movimenti + obiettivi di risparmio */
(function(){
const TXT={
 it:['Mesi passati','Nessun mese passato','Risparmi','Obiettivi di risparmio','Conto risparmio','Attiva','Disattiva','A fine mese quello che avanza dal budget finisce qui','Questo mese (previsto)','Importo','Versa','Preleva','Nome obiettivo','Aggiungi obiettivo'],
 en:['Past months','No past months','Savings','Savings goals','Savings account','Turn on','Turn off','At month end, what is left of your budget goes here','This month (expected)','Amount','Deposit','Withdraw','Goal name','Add goal'],
 es:['Meses anteriores','Sin meses anteriores','Ahorros','Metas de ahorro','Cuenta de ahorro','Activar','Desactivar','A fin de mes lo que sobra del presupuesto llega aquí','Este mes (previsto)','Importe','Ingresar','Retirar','Nombre de la meta','Añadir meta'],
 fr:['Mois passés','Aucun mois passé','Épargne','Objectifs d’épargne','Compte épargne','Activer','Désactiver','En fin de mois, le reste du budget arrive ici','Ce mois (prévu)','Montant','Verser','Retirer','Nom de l’objectif','Ajouter un objectif'],
 de:['Frühere Monate','Keine früheren Monate','Erspartes','Sparziele','Sparkonto','Aktivieren','Deaktivieren','Am Monatsende landet der Rest des Budgets hier','Dieser Monat (erwartet)','Betrag','Einzahlen','Abheben','Name des Ziels','Ziel hinzufügen'],
 pt:['Meses anteriores','Nenhum mês anterior','Poupança','Metas de poupança','Conta poupança','Ativar','Desativar','No fim do mês, o que sobra do orçamento vem para cá','Este mês (previsto)','Valor','Depositar','Retirar','Nome da meta','Adicionar meta']
};
const tr=i=>(TXT[currentLang]||TXT.en)[i];

/* ── Calendario ── */
let sel=null;
const day=()=>sel&&sel.key===viewingKey?sel.d:0;
const short=n=>n>=1000?fmtShort(n):String(Math.round(n*100)/100).replace('.',',');
renderBreakdown=function(all){
  const [y,m]=viewingKey.split('-').map(Number),now=new Date(),by={};
  all.forEach(x=>{if(typeFilter!=='all'&&isIn(x)!==(typeFilter==='in'))return;
    const d=new Date(x.date).getDate();by[d]=by[d]||{in:0,out:0};by[d][isIn(x)?'in':'out']+=x.amount});
  let h='<div class="cal">';
  for(let i=0;i<7;i++)h+=`<b>${new Date(2024,0,1+i).toLocaleDateString(currentLang,{weekday:'narrow'})}</b>`;
  h+='<span></span>'.repeat((new Date(y,m-1,1).getDay()+6)%7);
  for(let d=1,n=new Date(y,m,0).getDate();d<=n;d++){
    const v=by[d]||{},today=viewingKey===curKey()&&d===now.getDate();
    h+=`<button class="${today?'today ':''}${day()===d?'on':''}" data-d="${d}"><i>${d}</i>${v.in?`<small class="in">+${short(v.in)}</small>`:''}${v.out?`<small>−${short(v.out)}</small>`:''}</button>`;
  }
  $('calendar').innerHTML=h+'</div>';
};
$('calendar').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;
  const d=+b.dataset.d;sel=day()===d?null:{key:viewingKey,d};haptic(6);renderActivity()};
const baseVisible=visibleTx;
visibleTx=all=>baseVisible(all).filter(x=>!day()||new Date(x.date).getDate()===day());
const baseActivity=renderActivity;
renderActivity=function(){
  baseActivity();
  $('lbl-tx-title').textContent=T.txTitle+(day()?` · ${day()} ${T.months[+viewingKey.slice(5)-1]}`:'');
};
renderTrend=function(){
  $('lbl-monthly-trend').textContent=tr(0);
  const keys=allKeys().filter(k=>k<curKey()&&getExp(k).length).reverse();
  $('monthlyBars').innerHTML=keys.map(k=>{
    const e=getExp(k),i=sumAmt(e.filter(isIn)),o=sumAmt(e.filter(x=>!isIn(x)));
    return `<div class="tx-line" role="button" tabindex="0" style="align-items:center" onclick="pickMonth('${k}')"><div class="tx-info"><div class="tx-cat">${T.months[+k.slice(5)-1]} ${k.slice(0,4)}</div></div><b class="st-val ${i<o?'neg':'pos'}">${fmtSigned(i-o)}</b></div>`;
  }).join('')||`<div class="empty">${tr(1)}</div>`;
};

/* ── Risparmio ── */
const MORE={it:['Totale risparmiato','Il tuo obiettivo'],en:['Total saved','Your goal'],es:['Total ahorrado','Tu meta'],fr:['Total épargné','Votre objectif'],de:['Insgesamt gespart','Dein Ziel'],pt:['Total poupado','Sua meta']};
const more=i=>(MORE[currentLang]||MORE.en)[i];
const cents=n=>Math.round(n*100)/100;
const get=()=>Object.assign({on:false,goals:[]},readJSON('savings',{}));
const put=s=>lsSet('savings',JSON.stringify(s));
const left=k=>{const b=getBudget(k);return b?cents(Math.max(0,b-sumAmt(getExp(k).filter(x=>!isIn(x))))):0};
// tutti i mesi conclusi con un budget; da spento si ferma al mese della disattivazione
const months=s=>{const end=s.on?curKey():s.off;if(!end)return[];
  return DB.keys().filter(k=>/^b_\d{4}-\d{2}$/.test(k)).map(k=>k.slice(2)).filter(k=>k<end&&left(k)>0).sort().reverse()};
const total=s=>Math.max(0,cents(months(s).reduce((a,k)=>a+left(k),0)-(s.done||[]).reduce((a,g)=>a+g.t,0)));
const DONE={it:'Completa',en:'Complete',es:'Completar',fr:'Terminer',de:'Abschließen',pt:'Concluir'};
// l'obiettivo è uno solo e si riempie da sé con il totale risparmiato
const progress=s=>{const g=s.goals[0];if(!g)return null;const have=Math.min(total(s),g.t);return{g,have,p:Math.floor(have/g.t*100)}};

const page=document.createElement('div');page.id='savingsPage';page.className='page';
document.body.insertBefore(page,document.querySelector('.nav'));
function render(){
  const s=get(),o=progress(s);
  page.innerHTML=`<header class="top compact"><div class="top-bar"><button class="icon-btn" data-a="back" aria-label="Home"><i class="fas fa-chevron-left"></i></button><div class="page-title">${tr(2)}</div><span class="ob-spacer"></span></div></header>
  <main class="body tight">
   <div class="card amount-card"><div class="field-label">${more(0)}</div><div class="sav-total">${fmtMoney(total(s))}</div>
    <div class="settings-sub">${s.on?`${tr(8)}: +${fmtMoney(left(curKey()))}`:tr(7)}</div>
    ${months(s).map(k=>`<div class="tx-line"><div class="tx-info">${T.months[+k.slice(5)-1]} ${k.slice(0,4)}</div><b class="st-val pos">+${fmtMoney(left(k))}</b></div>`).join('')}
    ${(s.done||[]).map(g=>`<div class="tx-line"><div class="tx-info">✓ ${esc(g.n)}</div><b class="st-val neg">−${fmtMoney(g.t)}</b></div>`).join('')}
    <button class="btn-primary" data-a="toggle">${tr(s.on?6:5)}</button></div>
   <div class="section-head"><div class="section-title">${more(1)}</div></div>
   ${o?`<div class="card"><div class="settings-row"><div><div class="settings-label">${esc(o.g.n)}</div><div class="settings-sub">${fmtMoney(o.have)} / ${fmtMoney(o.g.t)} · ${o.p}%</div></div><button class="tx-edit-btn del" data-a="del" aria-label="${esc(T.deleteBtn)}"><i class="fas fa-xmark"></i></button></div><div class="bar-track"><div class="bar-fill" style="width:${o.p}%;background:var(--ok)"></div></div>${o.have>=o.g.t?`<button class="btn-primary" data-a="done">${DONE[currentLang]||DONE.en}</button>`:''}</div>`
   :`<div class="card"><input class="input" id="goalName" maxlength="40" placeholder="${tr(12)}"><input class="input" id="goalAmt" type="number" inputmode="decimal" min="0" placeholder="€" style="margin-top:8px"><button class="btn-soft" data-a="goal" style="margin-top:10px">${tr(13)}</button></div>`}
  </main>`;
}
page.onclick=e=>{
  const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a,s=get();
  if(a==='back')return show('home','nav-home');
  if(a==='toggle'){s.off=s.on?curKey():null;s.on=!s.on}
  else if(a==='goal'){
    const n=$('goalName').value.trim(),t=parseFloat($('goalAmt').value);if(!n||!(t>0))return;
    s.goals=[{n,t}];
  }else if(a==='done'){
    const o=progress(s);if(!o||o.have<o.g.t||!confirm(`${DONE[currentLang]||DONE.en} “${o.g.n}”? −${fmtMoney(o.g.t)}`))return;
    s.done=[...(s.done||[]),{n:o.g.n,t:o.g.t}];s.goals=[];showConfirm();
  }else if(a==='del'){
    if(!confirm(T.deleteBtn+'?'))return;
    s.goals=[];
  }
  put(s);haptic(10);load();render();
};

/* ── Pulsante in Home ── */
const baseLoad=load;
load=function(){
  const s=get();
  // con il conto attivo, un mese nuovo eredita l'ultimo budget impostato
  if(s.on&&DB.get('b_'+curKey())===null){
    const last=DB.keys().filter(k=>/^b_\d{4}-\d{2}$/.test(k)&&k<'b_'+curKey()).sort().pop();
    if(last)lsSet('b_'+curKey(),DB.get(last));
  }
  baseLoad();
  document.querySelectorAll('#insight .mini').forEach(m=>m.remove());
  const btn=$('insight'),alert=/warn|danger/.test(btn.className)?$('insightTitle').textContent:'';
  btn.className='insight idle';
  $('insightIcon').className='fas fa-piggy-bank';
  const o=progress(s),sub=$('insightSub');sub.style.display='block';
  $('insightTitle').textContent=o?o.g.n:tr(3);
  sub.textContent=alert||(o?`${fmtMoney(o.have)} / ${fmtMoney(o.g.t)} · ${o.p}%`:s.on?`${tr(4)}: ${fmtMoney(total(s))}`:tr(7));
  if(o)sub.insertAdjacentHTML('afterend',`<div class="mini" style="height:4px;border-radius:9px;background:rgba(255,255,255,.2);margin-top:6px;overflow:hidden"><div style="height:100%;width:${o.p}%;background:#4ADE80"></div></div>`);
};
$('insight').onclick=()=>{render();show('savingsPage',null)};
addEventListener('load',()=>{if($('homeMonth').textContent)load()});
})();