/* Обработчики кнопок и профиль */
/* ---------- UI events ---------- */
let avPick=null,langPick='ru',backPick='chest';
function drawBack(){$('backSeg').innerHTML=['chest','ikat','stars'].map(k=>`<button type="button" data-b="${k}" aria-pressed="${backPick===k}"><i class="bsw back-${k}"></i>${t('b_'+k)}</button>`).join('')}
function drawLang(){$('langSeg').innerHTML=[['ru','Русский'],['uz','O‘zbekcha']].map(([k,n])=>`<button type="button" data-l="${k}" aria-pressed="${langPick===k}">${n}</button>`).join('')}
function renderAvBtn(){$('avBtn').innerHTML=avHTML(me.token,me.name||$('name').value,58)}
function openProfile(){avPick=Object.assign({},me.avatar);langPick=LANG;drawLang();backPick=backStyle;drawBack();$('pName').value=me.name||$('name').value||'';
  $('avTg').classList.toggle('hidden',!TG_PHOTO);drawAvGrid();$('avSheet').classList.remove('hidden')}
function drawAvGrid(){const sv=me.avatar;me.avatar=avOk(avPick)||sv;$('avPrev').innerHTML=avHTML(me.token,$('pName').value,84);me.avatar=sv;$('avGrid').innerHTML=AV_E.map((e,i)=>`<button type="button" data-i="${i}" style="background:${AV_C[i%AV_C.length]}" aria-pressed="${avPick&&avPick.t==='e'&&avPick.e===e}">${e}</button>`).join('')}
$('avBtn').onclick=openProfile;
$('backSeg').onclick=e=>{const b=e.target.closest('button');if(b){backPick=b.dataset.b;drawBack()}};
$('langSeg').onclick=e=>{const b=e.target.closest('button');if(b){langPick=b.dataset.l;drawLang()}};$('mProf').onclick=()=>{$('menu').classList.add('hidden');openProfile()};
$('avGrid').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;avPick={t:'e',e:AV_E[i],c:i%AV_C.length};drawAvGrid()};
$('avTg').onclick=()=>{avPick={t:'tg',u:TG_PHOTO};drawAvGrid();toast(t('tg_photo_sel'))};
$('avFile').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const img=new Image(),url=URL.createObjectURL(f);
  img.onload=()=>{const c=document.createElement('canvas'),S=96;c.width=c.height=S;const k=Math.min(img.width,img.height),x=(img.width-k)/2,y=(img.height-k)/2;
    c.getContext('2d').drawImage(img,x,y,k,k,0,0,S,S);let q=.8,d=c.toDataURL('image/jpeg',q);while(d.length>15000&&q>.3){q-=.15;d=c.toDataURL('image/jpeg',q)}
    URL.revokeObjectURL(url);avPick={t:'img',d};drawAvGrid();toast(t('photo_ok'))};img.onerror=()=>toast(t('photo_bad'));img.src=url;e.target.value=''};
$('avSave').onclick=()=>{const n=$('pName').value.trim().slice(0,16);if(!n){toast(t('need_name'));return}const a=avOk(avPick);
  me.name=n;if(a){me.avatar=a;me.avSet=true}store.set('sd-me',me);setLang(langPick);backStyle=backPick;store.set('sd-back',backStyle);if(V)render();$('name').value=n;renderAvBtn();$('avSheet').classList.add('hidden');
  if(roomCode){if(isHost){const p=hp(me.token);if(p){if(p.name!==n)log('L_rename',p.name,n);p.name=n}setAv(me.token,me.avatar);sync()}else act({t:'profile',name:n,av:me.avatar})}};
['avSheet','chatSheet'].forEach(id=>{const s=$(id);s.addEventListener('click',e=>{if(e.target===s||e.target.hasAttribute('data-close'))s.classList.add('hidden')})});
$('name').addEventListener('input',renderAvBtn);
function getName(){const n=$('name').value.trim();if(!n){homeErr(t('need_name1'));$('name').focus();return null}me.name=n.slice(0,16);store.set('sd-me',me);$('homeErr').classList.add('hidden');return me.name}
$('create').onclick=()=>{if(getName())startHost(rndCode())};
$('join').onclick=()=>{const c=$('joinCode').value.trim().toUpperCase();if(!getName())return;if(c.length<4){homeErr(t('need_code'));return}startClient(c)};
$('joinCode').onkeydown=e=>{if(e.key==='Enter')$('join').click()};
$('copyLink').onclick=()=>copy(roomLink());$('tgInvite').onclick=invite;$('tgInvite').classList.toggle('hidden',!TG);$('mCopy').onclick=()=>copy(roomLink());
$('startBtn').onclick=()=>act({t:'start'});
$('addBot').onclick=()=>act({t:'addbot'});
$('hAlert').onclick=e=>{const b=e.target.closest('button');if(b)act({t:'sub',who:b.dataset.sub})};
$('lPlayers').onclick=e=>{const b=e.target.closest('.kick');if(!b)return;const t=b.dataset.k;clearTimeout(kickT);
  if(kickArm===t){kickArm=null;act({t:'kick',who:t})}else{kickArm=t;kickT=setTimeout(()=>{kickArm=null;renderLobby()},3000);renderLobby()}};
$('leave1').onclick=()=>askLeave();
$('hand').onclick=e=>{const b=e.target.closest('.card');if(!b)return;
  if(flipped){flipped=false;renderGame();return}
  if(V.st.mode==='online'){const st=b.closest('.stk');if(st&&+st.dataset.k>1)peekStack(st);return}
  const c=+b.dataset.c;sel.has(c)?sel.delete(c):sel.add(c);b.classList.toggle('sel');
  $('give').disabled=!sel.size;$('give').textContent=sel.size?t('give_n',sel.size):t('give')};
$('give').onclick=()=>{if(!sel.size)return;$('giveTitle').textContent=t('give_to',[...sel].map(vName).join(' '));
  $('giveList').innerHTML=V.players.filter(p=>p.token!==me.token).map(p=>`<button class="opt" data-t="${esc(p.token)}">${esc(p.name)}<small>${t('cards_n',p.n)}</small></button>`).join('')||`<p>${t('nobody')}</p>`;
  $('giveSheet').classList.remove('hidden')};
$('giveList').onclick=e=>{const b=e.target.closest('button');if(!b)return;act({t:'give',to:b.dataset.t,cards:[...sel]});sel.clear();$('giveSheet').classList.add('hidden')};
$('next').onclick=()=>act({t:'pass'});
$('draw').onclick=()=>act({t:'draw'});
$('reacts').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.chat){openChat();return}if(b.dataset.st!==undefined){act({t:'say',k:'s',i:+b.dataset.st});return}act({t:'react',e:b.dataset.e})};
let chatTab='s';
function openChat(){drawChat();$('chatSheet').classList.remove('hidden')}
function drawChat(){$('chatTabs').innerHTML=['s','p','e'].map(k=>`<button data-tab="${k}" aria-pressed="${chatTab===k}">${t('tabs_'+k)}</button>`).join('');
  $('chatBody').className=chatTab==='s'?'stkgrid':chatTab==='e'?'emgrid':'phgrid';
  $('chatBody').innerHTML=chatTab==='s'?STICKERS.map((st,i)=>`<button data-i="${i}"><span class="sv">${CHIBI.draw(st.w,st.s,st.f)}</span><small>${esc(L(st.t))}</small></button>`).join('')
    :chatTab==='e'?EMOJIS.map(e=>`<button data-e="${e}">${e}</button>`).join('')
    :PHRASES.map((p,i)=>`<button data-i="${i}">${esc(L(p))}</button>`).join('')}
$('chatTabs').onclick=e=>{const b=e.target.closest('button');if(b){chatTab=b.dataset.tab;drawChat()}};
$('chatBody').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.e)act({t:'react',e:b.dataset.e});else act({t:'say',k:chatTab,i:+b.dataset.i});$('chatSheet').classList.add('hidden')};
$('muteBtn').onclick=()=>{muted=!muted;store.set('sd-mute',muted);$('muteBtn').textContent=muted?'🔇':'🔊';if(!muted)SFX.pop()};
$('askBtn').onclick=()=>{la={step:'who'};renderAsk()};
$('players').onclick=e=>{const pl=e.target.closest('.pl');if(!pl||!V||V.st.mode!=='online'||V.meIdx!==V.turn||V.q)return;const t=pl.dataset.tok,p=V.players.find(x=>x.token===t);
  if(!p||t===me.token||!p.n)return;la={step:'rank',to:t};renderAsk()};
$('hideBtn').onclick=()=>{flipped=!flipped;sel.clear();renderGame()};
$('menuBtn').onclick=()=>{$('mQuiet').textContent=t(quiet?'m_quiet_on':'m_quiet_off');$('mAns').textContent=t(V.st.answers==='auto'?'ans_auto':'ans_manual');$('mAns').classList.toggle('hidden',!isHost||V.st.mode!=='online');$('mPass').classList.toggle('hidden',!(V.meIdx===V.turn||isHost));$('menuInfo').textContent=t('menu_info',V.code,V.players.length,V.per||V.st.hand);$('menu').classList.remove('hidden')};
$('mQuiet').onclick=()=>{quiet=!quiet;store.set('sd-quiet',quiet);$('menu').classList.add('hidden');toast(quiet?t('quiet_on_t'):t('m_quiet_on').replace('🔔 ',''))};
$('mPass').onclick=()=>{act({t:'pass'});$('menu').classList.add('hidden')};
$('mAns').onclick=()=>{act({t:'ansmode'});$('menu').classList.add('hidden')};
$('mLobby').onclick=()=>{act({t:'lobby'});$('menu').classList.add('hidden')};
$('mLeave').onclick=()=>{$('menu').classList.add('hidden');askLeave()};
function askLeave(){if(!isHost){if(hostConn&&hostConn.open){try{hostConn.send({t:'bye'})}catch(e){}setTimeout(()=>leave(),250)}else leave();return}const others=G.players.filter(p=>p.token!==me.token&&!p.bot).length;if(!others){leave();return}$('confirm').classList.remove('hidden')}
$('cYes').onclick=()=>{$('confirm').classList.add('hidden');conns.forEach(c=>{try{c.send({t:'closed'})}catch(e){}});setTimeout(()=>leave(),300)};
$('cNo').onclick=()=>$('confirm').classList.add('hidden');
['giveSheet','menu','rulesSheet','tipsSheet'].forEach(id=>{const s=$(id);s.addEventListener('click',e=>{if(e.target===s||e.target.hasAttribute('data-close'))s.classList.add('hidden')})});
$('ask').addEventListener('click',e=>{if(e.target===$('ask')&&la){la=null;$('ask').classList.add('hidden')}});

/* правила, подсказки первой игры, язык, кнопка «Назад» Telegram */
$('mRules').onclick=()=>{$('menu').classList.add('hidden');$('rulesSheet').classList.remove('hidden')};
function maybeTips(){if(store.get('sd-tips'))return;store.set('sd-tips',1);setTimeout(()=>$('tipsSheet').classList.remove('hidden'),1600)}
function setLang(l){LANG=l==='uz'?'uz':'ru';store.set('sd-lang',LANG);applyLang();if(V)render();else initHome()}
$('langBtn').onclick=()=>setLang(LANG==='uz'?'ru':'uz');
const SHEETS=['confirm','avSheet','chatSheet','rulesSheet','tipsSheet','giveSheet','menu','ans','ask'];
function closeTopSheet(){for(const id of SHEETS){const s=$(id);if(s.classList.contains('hidden'))continue;
    if(id==='ask'){if(la){la=null;s.classList.add('hidden')}else{askPeek=!askPeek;renderAsk()}return true}
    s.classList.add('hidden');return true}return false}
if(TG&&tgv('6.1')&&TGW.BackButton){try{TGW.BackButton.onClick(()=>closeTopSheet());
  new MutationObserver(()=>{const open=SHEETS.some(id=>!$(id).classList.contains('hidden')&&!(id==='ask'&&askPeek));try{open?TGW.BackButton.show():TGW.BackButton.hide()}catch(e){}})
    .observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']})}catch(e){}}
