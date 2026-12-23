/* Правила игры: раздача, вопросы, ответы, сундучки (работает на телефоне создателя) */
/* ---------- HOST: game logic ---------- */
function newGame(code){return{code,st:{mode:'online',answers:'manual',deck:52,hand:0,decks:0,timer:0,theme:'violet'},fx:[],fxId:0,started:false,players:[],pile:[],turn:0,log:[],nd:1,q:null}}
function hp(token){return G.players.find(p=>p.token===token)}
function log(t){G.log.unshift(t);G.log=G.log.slice(0,40)}
function fx(type,d){G.fx=G.fx||[];G.fxId=(G.fxId||0)+1;G.fx.push(Object.assign({id:G.fxId,type},d));G.fx=G.fx.slice(-12)}
function stat(p){return p.stat||(p.stat={tk:0,ms:0,gv:0})}
const ri=a=>Math.floor(Math.random()*a.length);
function cardName(c){const{r,s}=cardInfo(c,G.st.deck);return ranksOf(G.st.deck)[r]+SUITS[s]}
function rankCards(p,r){return p.cards.filter(c=>cardInfo(c,G.st.deck).r===r)}
function takeFromOpen(p){if(!G.started||deckClosed()||!G.pile.length)return;const d=G.st.deck,cnt={};p.cards.forEach(c=>{const r=cardInfo(c,d).r;cnt[r]=(cnt[r]||0)+1});
  Object.keys(cnt).forEach(r=>{r=+r;if(cnt[r]%4!==3)return;const i=G.pile.findIndex(c=>cardInfo(c,d).r===r);if(i<0)return;
    const c=G.pile.splice(i,1)[0];p.cards.push(c);log(p.name+' берёт из открытых: '+cardName(c));fx('move',{from:'open',to:p.token,cards:[c]})})}
function checkChests(p){takeFromOpen(p);const cnt={};p.cards.forEach(c=>{const r=cardInfo(c,G.st.deck).r;(cnt[r]=cnt[r]||[]).push(c)});
  Object.keys(cnt).forEach(r=>{while(cnt[r].length>=4){const four=cnt[r].splice(0,4);p.cards=p.cards.filter(c=>!four.includes(c));p.chests.push(+r);log(p.name+' собирает сундучок: '+ranksOf(G.st.deck)[r]+'!');if(G.started)fx('chest',{name:p.name,tok:p.token,rank:+r,cm:ri(COMMENTS.chest)})}})}
function deal(){Object.assign(G.st,{deck:52,hand:0,decks:0,timer:0});const st=G.st,n=G.players.length,d=st.decks||autoDecks(st,n);G.nd=d;
  G.pile=shuffle([...Array(st.deck*d).keys()]);
  G.players.forEach(p=>{p.cards=[];p.chests=[];p.stat={tk:0,ms:0,gv:0}});G.streak=null;G.fx=[];
  const per=perHand(st,n,G.pile.length);G.per=per;
  for(let k=0;k<per;k++)G.players.forEach(p=>{if(G.pile.length)p.cards.push(G.pile.pop())});
  G.players.forEach(checkChests);
  G.started=true;G.q=null;G.flash=null;G.turn=Math.floor(Math.random()*n);advance(true);G.log=[];log('Карты розданы. Первым ходит '+G.players[G.turn].name)}
const deckClosed=()=>!!G.st.hand;
function drawFor(p,why){if(!G.pile.length)return null;const c=G.pile.pop();const ch0=p.chests.length;p.cards.push(c);fx('move',{from:'deck',to:p.token,cards:[-1]});sendTo(p.token,{t:'drew',card:c});log(p.name+' берёт карту из колоды'+(why||''));checkChests(p);if(p.chests.length>ch0)stat(p).luck=(stat(p).luck||0)+1;return c}
const canAct=p=>G.players.some(o=>o!==p&&o.cards.length);
function advance(stay){G.turnQs=0;const n=G.players.length;for(let i=stay?0:1;i<=n;i++){const k=(G.turn+i)%n,p=G.players[k];
  if(!deckClosed()){if(canAct(p)){G.turn=k;return}continue}
  if(p.cards.length){G.turn=k;return}
  if(deckClosed()&&G.pile.length){G.turn=k;drawFor(p,' (кончились карты)');if(p.cards.length)return}}}
function truthOf(q){const p=hp(q.to);if(!p)return false;const have=rankCards(p,q.rank);
  return q.step===1?have.length>0:q.step===2?have.length===q.count:have.map(c=>cardInfo(c,G.st.deck).s).sort().join()===q.suits.join()}
let qTimer=null,hostClock=null;
function pose(q){clearTimeout(qTimer);G.fid=(G.fid||0)+1;
  G.flash={id:G.fid,ft:q.from,tt:q.to,qd:{step:q.step,rank:q.rank,count:q.count,suits:q.suits},from:hp(q.from).name,to:hp(q.to).name,step:q.step,text:qText(q,G.st.deck),ans:null,extra:''};
  const auto=G.st.answers!=='manual';
  qTimer=setTimeout(()=>{if(G&&G.q===q&&q.wait==='to'){resolve(q);sync()}},auto?800:30000)}
function resolve(q){clearTimeout(qTimer);const p=hp(q.to),from=hp(q.from),truth=truthOf(q);
  if(from&&from.bot&&(!truth||q.step===3))botReact(from,truth?['😂','🔥','👏']:['😭','🤔','😱'],truth?.5:.3);
  if(G.flash)G.flash.ans=truth;
  if(!p){G.q=null;advance();return}
  if(!truth){if(from){stat(from).ms++;stat(from).run=(stat(from).run||0)+1;const cat=stat(from).run>=3?'miss3':'no';if(G.flash)G.flash.cm=[cat,ri(COMMENTS[cat])];if(from.bot&&Math.random()<.2)botSay(from,5)}G.streak=null;G.q=null;log(p.name+': нет');let ex='';
    if(from&&deckClosed()&&G.pile.length){drawFor(from);ex=from.name+' берёт карту из колоды. ';if(G.flash)G.flash.xd=from.name}
    advance();log('Ход переходит к '+G.players[G.turn].name);if(G.flash){G.flash.extra=ex+'Ход переходит к '+G.players[G.turn].name;G.flash.xn=G.players[G.turn].name}return}
  if(q.step<3){q.wait='from';log(p.name+': да');return}
  const have=rankCards(p,q.rank);
  p.cards=p.cards.filter(c=>!have.includes(c));if(from){from.cards.push(...have);stat(from).tk++;stat(from).run=0;if(G.turnQs===1)stat(from).snipe=(stat(from).snipe||0)+1;stat(p).gv+=have.length;{const cat=have.length>=3?'big':'take';if(G.flash)G.flash.cm=[cat,ri(COMMENTS[cat])]}if(from.bot&&Math.random()<.25)botSay(from,Math.random()<.5?10:11);fx('move',{from:p.token,to:from.token,cards:have});
    G.streak=G.streak&&G.streak.tok===from.token?{tok:from.token,n:G.streak.n+1}:{tok:from.token,n:1};if(G.streak.n>=3){stat(from).fire=1;fx('streak',{name:from.name,n:G.streak.n})}log(p.name+': да! '+from.name+' забирает '+have.map(cardName).join(' '));if(G.flash){G.flash.extra=from.name+' забирает '+have.map(cardName).join(' ');G.flash.xt=from.name;G.flash.xc=have}checkChests(from);sendTo(from.token,{t:'got',from:p.name,cards:have})}
  G.q=null;if(from&&!from.cards.length&&deckClosed()&&G.pile.length)drawFor(from,' (кончились карты)');else if(from&&!canAct(from))advance()}
function handle(token,m){
  let p=hp(token);
  if(m.t==='hello'||m.t==='profile'){const a=avOk(m.av);if(a)setAv(token,a)}
  if(m.t==='profile'&&p){const nm=String(m.name||'').trim().slice(0,16);if(nm&&nm!==p.name.replace(/^🤖 /,'')){log(p.name+' теперь '+nm);p.name=(p.subbed?'🤖 ':'')+nm}}
  if(m.t==='hello'){const name=String(m.name||'Игрок').slice(0,16)||'Игрок';
    if(p){if(p.subbed){p.bot=false;p.subbed=false;log(name+' возвращается в игру — бот отдаёт место');}p.name=name;p.online=true;delete p.offAt}
    else{if(G.players.length>=MAXP)return{err:'В комнате уже '+MAXP+' игроков'};
      p={token,name,cards:[],chests:[],online:true};G.players.push(p);
      if(G.started){for(let k=0;k<(G.st.hand||4)&&G.pile.length;k++)p.cards.push(G.pile.pop());checkChests(p);log(name+' присоединяется к игре')}}
    return}
  if(!p)return;
  const R=ranksOf(G.st.deck),isTurn=G.players[G.turn]===p,q=G.q;
  if(m.t==='give'&&G.started&&G.st.mode==='offline'){const to=hp(m.to);if(!to||to===p)return;const cs=(m.cards||[]).filter(c=>p.cards.includes(c));if(!cs.length)return;
    p.cards=p.cards.filter(c=>!cs.includes(c));to.cards.push(...cs);stat(p).gv+=cs.length;fx('move',{from:p.token,to:to.token,cards:cs});
    log(p.name+' → '+to.name+': '+cs.map(cardName).join(' '));checkChests(to);
    sendTo(to.token,{t:'got',from:p.name,cards:cs})}
  if(m.t==='draw'&&G.started&&deckClosed()&&isTurn&&G.pile.length){clearTimeout(qTimer);G.q=null;G.flash=null;G.streak=null;drawFor(p);advance();log('Ход переходит к '+G.players[G.turn].name)}
  if(m.t==='bye'&&token!==me.token){
    if(!G.started)removePlayer(p,'выходит');
    else if(G.st.mode==='online'&&!hostOver())subBot(p,'игрок вышел — дальше играет бот');
    else removePlayer(p,'выходит из игры — карты ушли в открытые');
    return}
  if(m.t==='say'&&G.started){const k=m.k==='s'?'s':'p',i=m.i|0,lst=k==='s'?STICKERS:PHRASES,now=Date.now();if(i>=0&&i<lst.length&&now-(p.lastS||0)>1500){p.lastS=now;fx('say',{tok:p.token,name:p.name,k,i})}}
  if(m.t==='react'&&G.started){const E=['😂','😱','👏','🤔','🔥','😭'];const now=Date.now();if(E.includes(m.e)&&now-(p.lastR||0)>700){p.lastR=now;fx('react',{e:m.e,name:p.name})}}
  if(m.t==='pass'&&G.started&&(isTurn||token===me.token)){clearTimeout(qTimer);G.q=null;G.flash=null;G.streak=null;advance();log('Ход переходит к '+G.players[G.turn].name)}
  if(G.started&&G.st.mode==='online'){
    if(m.t==='ask'&&!q&&isTurn){const to=hp(m.to),r=+m.rank;if(!to||to===p||!to.cards.length||!(r>=0&&r<R.length))return;
      G.turnQs=(G.turnQs||0)+1;stat(to).asked=(stat(to).asked||0)+1;G.q={from:p.token,to:to.token,step:1,rank:r,count:0,suits:[],wait:'to'};pose(G.q);log(p.name+' спрашивает '+to.name+': '+qText(G.q,G.st.deck))}
    if(m.t==='ask2'&&q&&q.from===token&&q.wait==='from'&&q.step===1){const c=+m.count;if(!(c>=1&&c<=4*G.nd))return;
      Object.assign(q,{step:2,count:c,wait:'to'});pose(q);log(p.name+': '+qText(q,G.st.deck))}
    if(m.t==='ask3'&&q&&q.from===token&&q.wait==='from'&&q.step===2){const ss=(m.suits||[]).map(Number).filter(s=>s>=0&&s<4);if(ss.length!==q.count)return;
      Object.assign(q,{step:3,suits:ss.sort(),wait:'to'});pose(q);log(p.name+': '+qText(q,G.st.deck))}
    if(m.t==='answer'&&q&&q.to===token&&q.wait==='to'){
      if(!!m.yes!==truthOf(q)){sendTo(token,{t:'warn',msg:'Проверь свои карты ещё раз 🙂'});return}
      resolve(q)}
    if(m.t==='cancelq'&&q&&(q.from===token||token===me.token)){clearTimeout(qTimer);G.q=null;G.flash=null;log('Вопрос отменён')}
  }
  if(token!==me.token)return;
  if(m.t==='settings'&&!G.started){Object.assign(G.st,m.st)}
  if(m.t==='ansmode'){G.st.answers=G.st.answers==='manual'?'auto':'manual';log(G.st.answers==='auto'?'Создатель включил автоответы':'Теперь игроки отвечают сами');
    if(G.q&&G.q.wait==='to'){clearTimeout(qTimer);const q=G.q;qTimer=setTimeout(()=>{if(G&&G.q===q&&q.wait==='to'){resolve(q);sync()}},G.st.answers==='auto'?800:30000)}}
  if(m.t==='start'){if(G.players.length)deal()}
  if(m.t==='addbot'&&!G.started){addBot()}
  if(m.t==='sub'&&G.started&&G.st.mode==='online'){const k=hp(m.who);if(k&&!k.online&&k.token!==me.token)subBot(k,'бот играет вместо отключившегося игрока')}
  if(m.t==='kick'&&m.who!==me.token){const k=hp(m.who);if(!k)return;const c=conns.get(k.token);
    removePlayer(k,'удалён(а) из игры');
    if(c){try{c.send({t:'err',msg:'Создатель комнаты удалил тебя из игры.'})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}},500)}}
  if(m.t==='lobby'){G.started=false;G.q=null;G.players.forEach(q=>{q.cards=[];q.chests=[]});G.pile=[];G.log=[]}
}
function viewFor(token){const i=G.players.findIndex(p=>p.token===token),p=G.players[i];
  return{code:G.code,st:G.st,nd:G.nd,per:G.per,started:G.started,turn:G.turn,open:deckClosed()?[]:G.pile,pileN:G.pile.length,closed:deckClosed(),log:G.log.slice(0,8),meIdx:i,q:G.q,flash:G.flash||null,fx:G.fx||[],tl:G.started&&G.turnEnds?Math.max(0,G.turnEnds-Date.now()):0,
    hostToken:me.token,
    players:G.players.map(q=>({bot:!!q.bot,sub:!!q.subbed,off:q.offAt?Date.now()-q.offAt:0,token:q.token,name:q.name,n:q.cards.length,ch:q.chests.length,s:q.stat||{tk:0,ms:0,gv:0},online:q.token===me.token||q.online})),
    cards:p?p.cards:[],chests:p?p.chests:[]}}
function sendTo(token,msg){if(token===me.token){onMsg(msg);return}const c=conns.get(token);if(c&&c.open)try{c.send(msg)}catch(e){}}
