/* Запуск */
/* ---------- start ---------- */
function initHome(){applyLang();$('name').value=me.name||'';renderAvBtn();const q=urlRoom();if(q)$('joinCode').value=q;
  const cw=$('createWrap'),jr=$('joinRow');
  if(q){jr.after(cw);cw.prepend($('orTxt'));$('orTxt').textContent=t('or_create');$('create').classList.remove('gold','big');$('join').classList.add('gold');$('join').textContent=t('join_room')}
  else{jr.before(cw);cw.append($('orTxt'));$('orTxt').textContent=t('or_join');$('create').classList.add('gold','big');$('join').classList.remove('gold');$('join').textContent=t('join')}
  const s=store.get('sd-session');const r=$('resume');
  if(s){r.textContent=t('resume',s.code);r.classList.remove('hidden');r.onclick=()=>{if(!me.name&&!getName())return;s.host?startHost(s.code,store.get('sd-host')):startClient(s.code)}}else r.classList.add('hidden')}
if(typeof Peer==='undefined'){homeErr(t('net_fail'))}
initHome();
const s0=store.get('sd-session'),q0=urlRoom();
if(s0&&me.name&&(!q0||q0===s0.code)){s0.host?startHost(s0.code,store.get('sd-host')):startClient(s0.code)}
else if(q0&&me.name){$('joinCode').value=q0;if(TG&&typeof Peer!=='undefined')startClient(q0)}
