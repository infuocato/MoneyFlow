/* Gesti in stile iOS + backup dei dati */
(function(){
const TXT={
 it:['Elimina','Eliminato','Annulla','Backup dei dati','Salva una copia o ripristinala','Salva','Ripristina','Sostituire i dati attuali con il backup?','File non valido'],
 en:['Delete','Deleted','Undo','Data backup','Save a copy or restore it','Save','Restore','Replace current data with the backup?','Invalid file'],
 es:['Eliminar','Eliminado','Deshacer','Copia de seguridad','Guarda una copia o restáurala','Guardar','Restaurar','¿Sustituir los datos actuales por la copia?','Archivo no válido'],
 fr:['Supprimer','Supprimé','Annuler','Sauvegarde','Enregistrez ou restaurez une copie','Enregistrer','Restaurer','Remplacer les données actuelles par la sauvegarde ?','Fichier non valide'],
 de:['Löschen','Gelöscht','Rückgängig','Datensicherung','Kopie speichern oder wiederherstellen','Speichern','Laden','Aktuelle Daten durch die Sicherung ersetzen?','Ungültige Datei'],
 pt:['Excluir','Excluído','Desfazer','Backup dos dados','Salve uma cópia ou restaure','Salvar','Restaurar','Substituir os dados atuais pelo backup?','Arquivo inválido']
};
const tr=i=>(TXT[currentLang]||TXT.en)[i];
const el=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;if(html)e.innerHTML=html;return e};

/* ── Annulla ── */
const toast=el('div','toast','<span></span><button type="button"></button>');
toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');document.body.appendChild(toast);
let timer,undo;
function notify(fn){
  undo=fn;toast.firstChild.textContent=tr(1);toast.lastChild.textContent=tr(2);
  toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),5000);
}
toast.lastChild.onclick=()=>{if(undo)undo();undo=null;toast.classList.remove('show');refresh()};
function refresh(){load();refreshActivityIfVisible();if($('settingsPage').classList.contains('active'))renderSettings()}

/* ── Eliminazione ── */
function removeFrom(read,write,find){
  const list=read(),i=find(list);if(i<0)return;
  const [item]=list.splice(i,1);write(list);haptic(15);refresh();
  notify(()=>{const l=read();l.splice(i,0,item);write(l)});
}
function target(node){
  const row=node.closest('.tx-row');if(!row)return null;
  const box=row.parentElement.id;
  if(box==='recurringList'){const n=[...row.parentElement.children].indexOf(row);
    return{row,del:()=>removeFrom(()=>getRecurring(),l=>lsSet('recurring',JSON.stringify(l)),()=>n)}}
  // i mesi passati restano in sola lettura, come per la matita
  if(box==='last3'||(box==='historyList'&&row.querySelector('.tx-edit-btn'))){
    const key=box==='last3'?curKey():viewingKey,date=+row.dataset.date;
    return{row,del:()=>removeFrom(()=>getExp(key),l=>saveExp(l,key),l=>l.findIndex(x=>x.date===date))}}
  return null;
}

/* ── Swipe sulle righe ── */
let s=null,open=null,blockUntil=0;
function move(row,x){
  [...row.children].forEach(c=>{if(!c.classList.contains('swipe-act'))c.style.transform=x?`translateX(${x}px)`:''});
  let a=row.querySelector('.swipe-act');
  if(!x){if(a)a.remove();return}
  if(!a){a=el('button','swipe-act');a.type='button';row.appendChild(a)}
  a.innerHTML='<i class="fas fa-trash-can"></i>';a.setAttribute('aria-label',tr(0));
}
function close(){if(open){move(open.row,0);open=null}}
document.addEventListener('pointerdown',e=>{
  if(e.target.closest('.swipe-act'))return;
  const t=target(e.target);
  if(open){if(!t||t.row!==open.row)close()}
  if(t)s={...t,x:e.clientX,y:e.clientY,base:open?-84:0,dx:0,on:false,id:e.pointerId};
});
document.addEventListener('pointermove',e=>{
  if(!s||e.pointerId!==s.id)return;
  const dx=e.clientX-s.x,dy=e.clientY-s.y;
  if(!s.on){
    if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){s=null;return}
    if(Math.abs(dx)<10)return;
    s.on=true;
  }
  s.dx=s.base+dx;if(s.dx>0)s.dx=0;
  move(s.row,s.dx);
});
function end(e){
  if(!s)return;const g=s;s=null;if(!g.on)return;
  blockUntil=Date.now()+350;
  const w=g.row.offsetWidth,ok=e.type==='pointerup';
  if(ok&&g.dx<-w*.55){open=null;g.del()}
  else if(g.dx<-45){move(g.row,-84);open=g}
  else{move(g.row,0);open=null}
}
document.addEventListener('pointerup',end);
document.addEventListener('pointercancel',end);
document.addEventListener('click',e=>{
  if(Date.now()<blockUntil){e.preventDefault();e.stopPropagation();return}
  if(e.target.closest('.swipe-act')&&open){e.stopPropagation();const g=open;open=null;g.del()}
},true);

/* ── Trascina giù per chiudere i pannelli ── */
[['sheet',()=>closeSheet()],['discSheet',()=>closeDisclaimer()]].forEach(([id,shut])=>{
  const sh=$(id);
  sh.querySelectorAll('.sheet-handle,.sheet-title').forEach(h=>{
    let y=null,d=0;
    h.addEventListener('pointerdown',e=>{y=e.clientY;d=0;h.setPointerCapture(e.pointerId);sh.style.transition='none'});
    h.addEventListener('pointermove',e=>{if(y===null)return;d=Math.max(0,e.clientY-y);sh.style.transform=`translate(-50%,${d}px)`});
    const up=()=>{if(y===null)return;y=null;sh.style.transition='';sh.style.transform='';if(d>80)shut()};
    h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
  });
});

/* ── Backup ── */
const MINE=/^(e_|b_|rec_applied_)\d{4}-\d{1,2}$|^(recurring|shopping|warnThreshold|setupDone|lang|theme|accent|savings)$/;
const card=el('div','card','<div class="settings-label"></div><div class="settings-sub"></div><div class="budget-row" style="margin-top:12px"><button class="btn-soft"></button><button class="btn-soft"></button></div><input type="file" accept=".json,application/json" hidden>');
const main=document.querySelector('#settingsPage main');main.insertBefore(card,main.lastElementChild);
const [title,sub,row,file]=card.children,[save,restore]=row.children;
const label=()=>{title.textContent=tr(3);sub.textContent=tr(4);save.textContent=tr(5);restore.textContent=tr(6)};
new MutationObserver(label).observe(document.documentElement,{attributeFilter:['lang']});label();
save.onclick=async()=>{
  const data={};DB.keys().filter(k=>MINE.test(k)).forEach(k=>data[k]=DB.get(k));
  const f=new File([JSON.stringify({app:'MoneyFlow',data})],'moneyflow-backup.json',{type:'application/json'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){
    try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}
  }
  const a=el('a','');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();
};
restore.onclick=()=>file.click();
// controlla e ripulisce ogni voce del backup: un file manomesso non deve poter inserire codice o numeri non validi
function clean(k,v){
  let a;try{a=JSON.parse(v)}catch(e){a=undefined}
  if(/^e_/.test(k))return Array.isArray(a)&&a.length<=50000?JSON.stringify(a.map(cleanTx).filter(Boolean)):null;
  if(/^b_/.test(k)){const n=clampMoney(v);return isNaN(n)?null:String(n)}
  if(/^rec_applied_/.test(k))return'1';
  if(k==='recurring')return Array.isArray(a)?JSON.stringify(cleanRecurring(a)):null;
  if(k==='savings')return a&&typeof a==='object'?JSON.stringify(cleanSavings(a)):null;
  if(k==='warnThreshold'){const n=Math.round(+v);return n>=40&&n<=95?String(n):null}
  if(k==='setupDone')return'1';
  if(k==='lang')return TRANSLATIONS[v]?v:null;
  if(k==='theme')return['light','dark','auto'].includes(v)?v:null;
  if(k==='accent')return/^#[0-9a-f]{6}$/i.test(v)?v.toUpperCase():null;
  if(k==='shopping')return a!==undefined&&v.length<1e6?v:null;
  return null;
}
file.onchange=async()=>{
  try{
    const f=file.files[0];if(!f||f.size>10e6)throw 0;
    const j=JSON.parse(await f.text());
    if(j.app!=='MoneyFlow'||!j.data||typeof j.data!=='object')throw 0;
    const list=Object.entries(j.data).filter(([k,v])=>MINE.test(k)&&typeof v==='string').map(([k,v])=>[k,clean(k,v)]).filter(([k,v])=>v!==null);
    if(!list.length)throw 0;
    if(confirm(tr(7))){
      DB.keys().filter(k=>MINE.test(k)).forEach(k=>DB.remove(k));
      list.forEach(([k,v])=>DB.set(k,v));
      const ac=DB.get('accent');if(ac)setAccent(ac);   // ricalcola i colori dal solo valore validato
      await DB.flush();location.reload();
    }
  }catch(e){alert(tr(8))}
  file.value='';
};
})();
