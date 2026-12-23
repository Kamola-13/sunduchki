/* Отрисовка комнаты, игры, окна вопроса и ответа */
/* ---------- render ---------- */
function render(){if(isHost&&G)V=viewFor(me.token);if(!V)return;
  document.body.dataset.table=V.st.theme||'violet';tgColors(V.st.theme);tgCloseGuard(isHost&&V.players.some(p=>p.token!==me.token&&!p.bot));
  if(!V.started){renderLobby();show('lobby')}else{show('game');renderGame();requestAnimationFrame(layoutHand)}}

function seg(el,opts,cur,lab,fn){el.innerHTML=opts.map(v=>`<button type="button" data-v="${v}" aria-pressed="${cur===v}">${lab(v)}</button>`).join('');
  el.onclick=e=>{const b=e.target.closest('button');if(b)fn(b.dataset.v)}}
function renderLobby(){
  $('lCode').textContent=V.code;$('lLink').textContent=roomLink().replace(/^https?:\/\//,'');
  $('lCount').textContent='Игроки: '+V.players.length+' из '+MAXP;
  $('lPlayers').innerHTML=V.players.map(p=>{const can=isHost&&p.token!==me.token,arm=kickArm===p.token;
    return `<span class="${p.token===me.token?'me':''} ${p.online?'':'off'} ${arm?'arm':''}">${avHTML(p.token,p.name,26)}${esc(p.name)}${p.token===V.hostToken?' 👑':''}${can?`<button class="kick" data-k="${esc(p.token)}" aria-label="Удалить ${esc(p.name)}">${arm?'Удалить?':'✕'}</button>`:''}</span>`}).join('');
  $('lHint').classList.toggle('hidden',!isHost||V.players.length<2);
  $('botRow').classList.toggle('hidden',!isHost);
  if(isHost){const nb=V.players.filter(p=>p.bot).length,on=G.st.mode==='online';
    $('addBot').disabled=!on||nb>=5||V.players.length>=MAXP;
    $('botNote').textContent=!on?'Боты играют только в онлайн-режиме.':nb?'Ботов: '+nb+' из 5. Бот спрашивает наугад и отвечает честно.':'Мало игроков? Добавь бота — он спрашивает наугад и отвечает честно.'}
  const host=isHost;$('lHost').classList.toggle('hidden',!host);$('lWait').classList.toggle('hidden',host);
  if(host){Object.assign(G.st,{deck:52,hand:0,decks:0,timer:0});const st=G.st,n=G.players.length,auto=autoDecks(st,n);
    const set=o=>{act({t:'settings',st:o})};
    seg($('sMode'),['online','offline'],st.mode,v=>v==='online'?'Онлайн':'Оффлайн',v=>set({mode:v}));
    $('modeInfo').textContent=st.mode==='online'?'Вопросы задаются в приложении, отвечаешь «да» или «нет» (30 секунд, потом отвечает приложение), карты переходят сами.':'Спрашиваете вслух, карты отдаёте кнопкой «Отдать».';
    seg($('sTheme'),['violet','felt','winter'],st.theme||'violet',v=>({violet:'Классика',felt:'Сукно',winter:'Новый год'})[v],v=>set({theme:v}));
    const d=st.decks||auto,total=d*st.deck,per=perHand(st,n,total),need=n*per;
    $('lDeckInfo').textContent=`${d>1?d+' колоды по 52 карты':'Колода 52 карты'}. Каждому по ${per}`+(total-need?`, открытыми останутся ${total-need}.`:'.')+(d>1?' Одинаковые карты будут повторяться.':'');
    const botsOff=G.players.some(p=>p.bot)&&st.mode!=='online';
    $('startBtn').disabled=need>total||per<1||botsOff||n<2;$('startBtn').textContent=botsOff?'Убери ботов для оффлайна':n<2?'Нужно хотя бы 2 игрока':'Раздать карты'}}

function mini(c,d){const{r,s}=cardInfo(c,d);return `<span class="mini s${s}">${ranksOf(d)[r]}${SUITS[s]}</span>`}
function sortCards(arr,d){return [...arr].sort((a,b)=>{const x=cardInfo(a,d),y=cardInfo(b,d);return x.r-y.r||x.s-y.s||a-b})}
function nameOf(t){const p=V.players.find(p=>p.token===t);return p?p.name:'?'}

let logT=null,logTurn=null;
function renderGame(){const d=V.st.deck,R=ranksOf(d),cur=V.players[V.turn],mine=V.meIdx===V.turn,online=V.st.mode==='online',q=V.q;
  if(logOpen&&cur&&cur.token!==logTurn){logOpen=false;clearTimeout(logT)}logTurn=cur?cur.token:null;
  const over=V.closed?(V.players.filter(p=>p.n>0).length<2&&!V.pileN):V.players.every(p=>!p.n);
  $('over').classList.toggle('hidden',!over);$('qban').classList.add('hidden');document.querySelector('#game .actions').classList.toggle('hidden',over);
  if(over){const k=JSON.stringify(V.players.map(p=>[p.name,p.ch,p.s]));if($('over').dataset.k!==k){$('over').dataset.k=k;$('over').innerHTML=resultsHTML();const ab=$('againBtn');if(ab)ab.onclick=()=>act({t:'start'})}}else $('over').dataset.k='';
  $('turn').className='turn'+(mine?' mine':'')+(over?' hidden':'');
  const canCancel=q&&(q.from===me.token||isHost);
  $('turn').innerHTML=!cur?'':q?`<span class="tq">${avHTML(q.from,nameOf(q.from),26)}<span><b>${esc(nameOf(q.from))}</b> спрашивает <b>${esc(nameOf(q.to))}</b><small>${q.wait==='to'?'«'+esc(qTextL(q,d))+'» · ждём ответа':'ответ «да» — вопрос '+(q.step+1)+' из 3'}</small></span></span>`+(canCancel?'<button id="qCancel" aria-label="Отменить вопрос">✕</button>':'')+(flashMin&&q.from!==me.token&&q.to!==me.token?'<button id="fMax" aria-label="Показывать вопросы крупно">⤢</button>':'')
    :(mine?`<span><b>Твой ход</b>${online?'<small>нажми на игрока, чтобы спросить</small>':''}</span>`:`<span class="tq">${avHTML(cur.token,cur.name,26)}<span>Ходит <b>${esc(cur.name)}</b></span></span>`)+'<i class="tbar" id="tbar"></i>';
  {const cb=$('qCancel');if(cb)cb.onclick=()=>act({t:'cancelq'});const fx2=$('fMax');if(fx2)fx2.onclick=()=>{flashMin=false;store.set('sd-fmin',false);flashKey='';renderGame()}}
  const tb=$('tbar');if(tb){const tot=(V.st.timer||0)*1000;if(tot&&V.tl&&!over&&!(q&&q.wait==='to')){tb.style.transition='none';tb.style.width=(100*V.tl/tot)+'%';void tb.offsetWidth;tb.style.transition='width '+V.tl+'ms linear';tb.style.width='0%'}else tb.style.display='none'}
  if(mine&&!wasMine&&!over){SFX.turn();buzz([70,50,70])}wasMine=mine&&!over;
  const canPick=online&&mine&&!q&&!over;
  $('players').innerHTML=V.players.map((p,i)=>`<div class="pl" data-tok="${esc(p.token)}"><div class="${i===V.turn?'now':''} ${p.online?'':'off'} ${canPick&&p.token!==me.token&&p.n?'pick':''}"><b>${avHTML(p.token,p.name,24)}<span style="overflow:hidden;text-overflow:ellipsis">${esc(p.name)}${p.token===me.token?' (ты)':''}</span></b><small>🂠 ${p.n} · сундучков ${p.ch}</small></div></div>`).join('');
  $('myChests').classList.toggle('hidden',!V.chests.length);
  $('myChests').innerHTML='<span class="mut" style="font-size:14px;margin-right:4px">Мои сундучки:</span>'+V.chests.map(r=>`<span class="chip">${R[r]}</span>`).join('');
  const cards=sortCards(V.cards,d);
  [...sel].forEach(c=>{if(!V.cards.includes(c))sel.delete(c)});
  const hlRank=q&&q.to===me.token?q.rank:-1,cnt={};V.cards.forEach(c=>{const r=cardInfo(c,d).r;cnt[r]=(cnt[r]||0)+1});
  const cardBtn=c=>{const{r,s}=cardInfo(c,d),art=courtArt(r,s,R);
    const cls=flipped?'back back-'+backStyle:(('s'+s+' ')+(sel.has(c)?'sel ':'')+(r===hlRank?'hl ':'')+(art?'court ':''));
    return `<button class="card ${cls} ${lastCards.size&&!lastCards.has(c)?'new':''}" data-c="${c}" aria-label="${flipped?'карта рубашкой вверх':R[r]+' '+SUITS[s]}"><span class="t">${R[r]}<small>${SUITS[s]}</small></span><span class="c">${art?`<span class="ava">${art}</span>`:`<span class="pip">${SUITS[s]}</span>`}</span><span class="t b">${R[r]}<small>${SUITS[s]}</small></span></button>`};
  const groups=[];cards.forEach(c=>{const r=cardInfo(c,d).r,g=groups[groups.length-1];if(!flipped&&g&&g.r===r)g.cs.push(c);else groups.push({r,cs:[c]})});
  $('hand').innerHTML=cards.length?groups.map(g=>`<div class="stk${!flipped&&g.cs.length%4===3?' near':''}" data-k="${g.cs.length}">${g.cs.map(cardBtn).join('')}${!flipped&&g.cs.length>1?`<span class="cnt">×${g.cs.length}</span>`:''}</div>`).join(''):'<div class="empty">Карт нет — но ты всё равно ходишь и можешь спрашивать других</div>';
  layoutHand();
  lastCards=new Set(V.cards);
  $('hideBtn').textContent=flipped?'🙈':'👁';$('hideBtn').setAttribute('aria-pressed',flipped);
  /* actions */
  document.querySelectorAll('.off-only').forEach(b=>b.classList.toggle('hidden',online));
  if(!online){$('next').classList.toggle('hidden',!!V.closed);$('draw').classList.toggle('hidden',!V.closed)}
  $('draw').disabled=!(mine&&V.pileN)||over;$('draw').textContent=V.pileN?'Взять из колоды':'Колода пуста';
  document.querySelectorAll('.on-only').forEach(b=>b.classList.toggle('hidden',!online));
  $('give').disabled=!sel.size||flipped;$('give').textContent=sel.size?'Отдать ('+sel.size+')':'Отдать';
  $('next').disabled=!(mine||isHost)||over;
  $('askBtn').disabled=!mine||!!q||over||!V.players.some(p=>p.token!==me.token&&p.n);
  $('askBtn').textContent=mine?(q?'Идёт вопрос…':'Спросить'):'Ждём свой ход';
  /* open deck */
  if(V.closed){$('open').innerHTML=`<h4>Колода · ${V.pileN}</h4>`+(V.pileN?`<div class="pile">${[...Array(Math.min(V.pileN,6)).keys()].map(i=>`<i class="back-${backStyle}" style="left:${i*5}px;top:${-i*2}px"></i>`).join('')}<span>${V.pileN} карт в закрытой колоде. Ошибся с вопросом — берёшь одну.</span></div>`:'<span class="mut" style="font-size:14px">Колода пуста</span>')}
  else $('open').innerHTML=V.open.length?`<div class="openline"><span>Открыто:</span>${sortCards(V.open,d).map(c=>mini(c,d)).join('')}</div>`:'';
  $('open').classList.toggle('hidden',!V.closed&&!V.open.length);
  $('log').innerHTML=(logOpen?V.log:V.log.slice(0,1)).map(l=>`<div>${esc(l)}</div>`).join('')+(V.log.length>1?`<button id="logMore">${logOpen?'Свернуть ▴':'История ▾'}</button>`:'');
  {const lm=$('logMore');if(lm)lm.onclick=()=>{logOpen=!logOpen;clearTimeout(logT);if(logOpen)logT=setTimeout(()=>{logOpen=false;if(V&&V.started)renderGame()},20000);renderGame()}}

  document.querySelectorAll('.hostonly').forEach(b=>b.classList.toggle('hidden',!isHost));
  $('reacts').innerHTML=QUICK_STICKERS.map(i=>`<button data-st="${i}" class="qst" aria-label="${esc(L(STICKERS[i].t))}"><span class="sv">${stickerHead(i)}</span><small>${esc(L(STICKERS[i].t))}</small></button>`).join('')+'<button data-chat="1" class="chatb" aria-label="Фразы, стикеры, эмодзи">💬</button>';
  $('muteBtn').textContent=muted?'🔇':'🔊';
  const ha=$('hAlert'),gone=[];
  ha.classList.toggle('hidden',!gone.length);
  if(gone.length)ha.innerHTML=gone.map(p=>`<div><span><b>${esc(p.name)}</b> не в сети ${Math.floor(p.off/60000)} мин.</span><button data-sub="${esc(p.token)}">Заменить ботом</button></div>`).join('');
  renderAsk();renderAns();renderFlash();
  {const ct=cur&&!over?cur.token:null;if(ct&&ct!==turnTok)vEnq(()=>showTurn(ct));turnTok=ct}
  processFx()}

/* asker sheet: choose player → rank; then count; then suits */
function myRankCount(r,s){return V.cards.filter(c=>{const x=cardInfo(c,V.st.deck);return x.r===r&&(s===undefined||x.s===s)}).length}
function mineOf(r){return sortCards(V.cards.filter(c=>cardInfo(c,V.st.deck).r===r),V.st.deck)}
function haveLine(r){const m=mineOf(r);return m.length?`<p class="have">У тебя: ${m.map(c=>mini(c,V.st.deck)).join(' ')}</p>`:'<p class="have">У тебя таких нет</p>'}
let askPeek=false;
function renderAsk(){const sh=$('ask'),b=$('askBody'),q=V.q,d=V.st.deck,R=ranksOf(d),W=wordsOf(d);
  let html='';
  const key=q?q.step+q.wait+q.from:'';
  if(key!==qKey){qKey=key;pickCount=0;pickSuits=[0,0,0,0]}
  if(q&&q.from===me.token&&q.wait==='from'){
    const w=W[q.rank];
    if(q.step===1){const max=Math.min(12,4*V.nd-myRankCount(q.rank));
      html=`<h3>${esc(nameOf(q.to))}: «да»! Вопрос 2 из 3</h3><p>Сколько у него ${w}?</p>${haveLine(q.rank)}<div class="pickg">`+[...Array(max).keys()].map(i=>`<button data-n="${i+1}" aria-pressed="${pickCount===i+1}">${i+1}</button>`).join('')+'</div>'+
        `<button class="gold big" id="askGo" ${pickCount?'':'disabled'}>Спросить</button><button id="qCancel2">Отменить вопрос</button>`}
    else{const tot=pickSuits.reduce((a,b)=>a+b,0);
      html=`<h3>Снова «да»! Вопрос 3 из 3</h3><p>Выбери масти: ровно ${q.count} шт.</p>${haveLine(q.rank)}<div class="pickg">`+SUITS.map((s,i)=>{const lim=V.nd-myRankCount(q.rank,i);
        return `<button class="s${i}" data-s="${i}" aria-pressed="${pickSuits[i]>0}" ${lim<=0?'disabled':''}>${s}${V.nd>1?`<small>×${pickSuits[i]}</small>`:''}</button>`}).join('')+'</div>'+
        (V.nd>1?'<button id="sReset">Сбросить выбор</button>':'')+
        `<button class="gold big" id="askGo" ${tot===q.count?'':'disabled'}>Спросить (${tot}/${q.count})</button><button id="qCancel2">Отменить вопрос</button>`}
  } else if(la&&!q&&V.meIdx===V.turn){
    if(la.step==='who'){html='<h3>Кого спросить?</h3><div style="display:grid;gap:8px">'+V.players.filter(p=>p.token!==me.token&&p.n>0).map(p=>`<button class="opt" data-t="${esc(p.token)}">${esc(p.name)}<small>${p.n} карт</small></button>`).join('')+'</div><button data-x>Отмена</button>'}
    else{const ranks=R.map((_,i)=>i);
      html=`<h3>Вопрос 1 из 3 для ${esc(nameOf(la.to))}</h3><p>Какое достоинство спросить?</p><div class="pickg">`+ranks.map(r=>{const m=mineOf(r);return `<button data-r="${r}" class="${m.length?'own':''}">${R[r]}<small>${m.length?m.map(c=>`<span class="s${cardInfo(c,d).s}">${SUITS[cardInfo(c,d).s]}</span>`).join(''):W[r]}</small></button>`}).join('')+'</div><p class="have">Золотым — достоинства, которые есть у тебя, под ними твои масти.</p><button data-x>Назад</button>'}
  } else la=null;
  if(html&&askPeek)html='<button class="gold" id="askBack">Вернуться к вопросу ▴</button>';
  else if(html)html+='<button id="askPeekB">👀 Посмотреть руку</button>';
  sh.classList.toggle('peek',!!html&&askPeek);
  sh.classList.toggle('hidden',!html);if(html)b.innerHTML=html;if(!html)askPeek=false}
$('askBody').onclick=e=>{const t=e.target.closest('button');if(!t||t.disabled)return;const q=V.q;
  if(t.id==='askPeekB'){askPeek=true;renderAsk();return}if(t.id==='askBack'){askPeek=false;renderAsk();return}
  if(t.hasAttribute('data-x')){la=la&&la.step==='rank'?{step:'who'}:null;renderAsk();return}
  if(t.dataset.t){la={step:'rank',to:t.dataset.t};renderAsk();return}
  if(t.dataset.r!==undefined){act({t:'ask',to:la.to,rank:+t.dataset.r});la=null;$('ask').classList.add('hidden');return}
  if(t.dataset.n){pickCount=+t.dataset.n;renderAsk();return}
  if(t.dataset.s!==undefined){const i=+t.dataset.s,lim=V.nd-myRankCount(q.rank,i),tot=pickSuits.reduce((a,b)=>a+b,0);
    if(V.nd===1)pickSuits[i]=pickSuits[i]?0:(tot<q.count?1:0);else if(tot<q.count&&pickSuits[i]<lim)pickSuits[i]++;renderAsk();return}
  if(t.id==='qCancel2'){act({t:'cancelq'});return}
  if(t.id==='sReset'){pickSuits=[0,0,0,0];renderAsk();return}
  if(t.id==='askGo'){if(q.step===1)act({t:'ask2',count:pickCount});else{const ss=[];pickSuits.forEach((n,i)=>{for(let k=0;k<n;k++)ss.push(i)});act({t:'ask3',suits:ss})}}};

/* big question/answer for everyone */
let flashKey='',flashT=null;
let flashMin=!!store.get('sd-fmin');
function renderFlash(){const f=V.flash,el=$('flash');
  if(!f){el.classList.add('hidden');flashKey='';return}
  if(f.id!==shownFlashId){if(pendFlashId!==null){pendFlashId=f.id;return}if(overlayBusy()||vq.length){pendFlashId=f.id;vEnq(()=>{pendFlashId=null;if(!V||!V.flash||V.flash.id===shownFlashId)return;shownFlashId=V.flash.id;flashKey='';renderFlash()});return}shownFlashId=f.id}
  const key=f.id+':'+f.ans;if(key===flashKey)return;flashKey=key;
  const manualMe=f.ans===null&&V.q&&V.q.to===me.token&&V.st.answers==='manual';
  if(manualMe){el.classList.add('hidden');return}
  const spect=f.ft!==me.token&&f.tt!==me.token;
  if(spect&&flashMin){el.classList.add('hidden');
    if(f.ans!==null){vHold=Date.now()+1600;banner(`${f.to}: ${f.ans?(LANG==='uz'?'HA!':'ДА!'):(LANG==='uz'?'YO‘Q':'НЕТ')}`+(f.cm&&COMMENTS[f.cm[0]]?' · '+L(COMMENTS[f.cm[0]][f.cm[1]]):''),f.ans?'yes':'no');(f.ans?SFX.yes:SFX.no)()}return}
  el.innerHTML=`<div>${f.ft?`<div class="fav">${avHTML(f.ft,f.from,36)}<span style="color:#6b5a78">→</span>${avHTML(f.tt,f.to,36)}</div>`:''}<small>${esc(f.from)} → ${esc(f.to)} · ${LANG==='uz'?f.step+'/3-savol':'вопрос '+f.step+' из 3'}</small><div class="fq">${esc(f.qd?qTextL(f.qd,V.st.deck):f.text)}</div>`+
    (f.ans===null?'<div class="fw">…</div>':`<div class="fa ${f.ans?'y':'n'}">${f.ans?(LANG==='uz'?'HA!':'ДА!'):(LANG==='uz'?'YO‘Q':'НЕТ')}</div>`+(f.cm&&COMMENTS[f.cm[0]]?`<div class="fcm">${esc(L(COMMENTS[f.cm[0]][f.cm[1]]))}</div>`:'')+((f.xn||f.xt)&&LANG==='uz'?`<small>${esc((f.xd?f.xd+' kolodadan karta oladi. ':'')+(f.xn?'Navbat: '+f.xn:'')+(f.xt?f.xt+' oladi: '+(f.xc||[]).map(vName).join(' '):''))}</small>`:f.extra?`<small>${esc(f.extra)}</small>`:''))+'</div>';
  if(spect)el.firstElementChild.insertAdjacentHTML('beforeend',`<button class="fmin" id="fMin">${LANG==='uz'?'Yig‘ish ▾':'Свернуть ▾'}</button>`);
  {const fm=$('fMin');if(fm)fm.onclick=()=>{flashMin=true;store.set('sd-fmin',true);el.classList.add('hidden');renderGame()}}
  el.classList.remove('hidden');clearTimeout(flashT);
  if(f.ans!==null){flashT=setTimeout(()=>el.classList.add('hidden'),f.ans&&f.step<3?1100:2100);(f.ans?SFX.yes:SFX.no)()}else SFX.tick()}

/* answerer modal */
function renderAns(){const q=V.q,sh=$('ans');
  if(q&&q.to===me.token&&q.wait==='to'&&V.st.answers==='manual'){$('ansBody').innerHTML=`<p>${esc(nameOf(q.from))} спрашивает · вопрос ${q.step} из 3</p><div class="qtext">${esc(qText(q,V.st.deck))}</div><p>Посмотри на свои карты (подсвечены зелёным). Через 30 секунд приложение ответит за тебя.</p><div class="yn"><button class="red" data-a="0">Нет</button><button class="gold" data-a="1">Да</button></div>`;sh.classList.remove('hidden')}
  else sh.classList.add('hidden')}
$('ansBody').onclick=e=>{const t=e.target.closest('button');if(!t||t.dataset.a===undefined)return;act({t:'answer',yes:t.dataset.a==='1'})};
$('ans').addEventListener('click',e=>{if(e.target===$('ans'))$('ans').classList.add('hidden')});
