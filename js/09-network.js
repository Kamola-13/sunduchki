/* Связь телефонов через PeerJS: создание комнаты, вход, переподключение */
/* ---------- networking ---------- */
let lastSeen=0,connAt=0,seen=new Map(),wd=null,wakeLock=null,hostStarting=false,notFound=0;
function wake(){try{if(navigator.wakeLock&&document.visibilityState==='visible'&&(!wakeLock||wakeLock.released))navigator.wakeLock.request('screen').then(l=>{wakeLock=l}).catch(()=>{})}catch(e){}}
function setPause(on){$('pause').classList.toggle('hidden',!on)}
function startWatch(){clearInterval(wd);wd=setInterval(tick,2000)}
function tick(){if(leaving||!roomCode)return;
  if(isHost){
    if(!peer||peer.destroyed){openHostPeer();return}
    if(peer.disconnected){setNet('bad',t('net_reconn'));try{peer.reconnect()}catch(e){}}
    const now=Date.now();let ch=false;
    conns.forEach(c=>{try{if(c.open)c.send({t:'ping'})}catch(e){}});
    G.players.forEach(p=>{if(p.token===me.token||p.bot)return;const on=conns.has(p.token)&&now-(seen.get(p.token)||0)<9000;if(p.online!==on){p.online=on;ch=true}if(!on&&!p.offAt){p.offAt=now;ch=true}if(on&&p.offAt){delete p.offAt;ch=true}});
    if(ch)sync();
  }else{
    const ok=hostConn&&hostConn.open&&Date.now()-lastSeen<7000;
    setPause(!ok&&!!V);
    if(ok)return;
    if(hostConn&&!hostConn.open&&Date.now()-connAt<5000)return;
    if(!peer||peer.destroyed){openClientPeer();return}
    if(peer.disconnected){try{peer.reconnect()}catch(e){}return}
    if(peer.open)connect()}}

function startHost(code,restore){isHost=true;roomCode=code;G=restore||newGame(code);
  if(!G.st.mode)G.st.mode='online';
  if(restore)G.players.forEach(p=>p.online=p.token===me.token);
  if(!hp(me.token))G.players.unshift({token:me.token,name:me.name,cards:[],chests:[],online:true});
  hp(me.token).name=me.name;G.avs=G.avs||{};G.avs[me.token]=me.avatar;avDirty=true;
  store.set('sd-session',{code,host:true});
  if(G.q&&G.q.wait==='to')pose(G.q);
  hostStarting=false;openHostPeer();startWatch();wake();
  clearInterval(hostClock);hostClock=setInterval(()=>{if(!G||!G.started||hostOver())return;
    const cur=G.players[G.turn],now=Date.now(),q=G.q;
    const stuck=q&&q.wait==='from'?hp(q.from):(!q?cur:null);
    if(stuck&&!stuck.bot&&stuck.token!==me.token&&!stuck.online&&now-Math.max(stuck.offAt||now,G.turnAt||0)>15000){
      const nm=stuck.name;clearTimeout(qTimer);G.q=null;G.flash=null;G.streak=null;advance();G.tkey='';
      log('L_offskip',nm,G.players[G.turn].name);fx('timeout',{name:nm,off:1});sync();return}
    if(G.st.mode==='online'){let ch=false;G.players.forEach(p=>{if(!p.bot&&p.token!==me.token&&p.offAt&&now-p.offAt>60000){subBot(p,'L_sub_min');ch=true}});if(ch){sync();return}}
    if(!G.st.timer||!G.turnEnds)return;
    if(now<G.turnEnds||(q&&q.wait==='to'))return;
    const nm=G.players[G.turn].name;clearTimeout(qTimer);G.q=null;G.flash=null;G.streak=null;advance();G.tkey='';
    log('L_timeout',nm,G.players[G.turn].name);fx('timeout',{name:nm});sync()},1000);
  render()}
function openHostPeer(){if(hostStarting||leaving)return;hostStarting=true;
  try{peer&&peer.destroy()}catch(e){}
  setNet('',G.opened?t('net_restore'):t('net_creating'));
  const p=peer=new Peer(PREFIX+roomCode,{debug:0});
  p.on('open',()=>{hostStarting=false;G.opened=true;setNet('on',t('net_open'));history.replaceState(null,'','?room='+roomCode);sync()});
  p.on('connection',conn=>{let tok=null;
    conn.on('data',m=>{if(!m||typeof m!=='object')return;
      if(tok)seen.set(tok,Date.now());
      if(m.t==='pong')return;
      if(m.t==='hello'){tok=String(m.token||'').slice(0,40);if(!tok)return;seen.set(tok,Date.now());const old=conns.get(tok);if(old&&old!==conn)try{old.close()}catch(e){}conns.set(tok,conn);
        const r=handle(tok,m);if(r&&r.err){conn.send({t:'err',msg:r.err});return}avDirty=true;sync();return}
      if(tok){handle(tok,m);sync()}});
    conn.on('close',()=>{if(tok&&conns.get(tok)===conn){conns.delete(tok);const pl=hp(tok);if(pl){pl.online=false;sync()}}})});
  p.on('disconnected',()=>{if(!leaving)setNet('bad',t('net_reconn'))});
  p.on('error',e=>{
    if(e.type==='unavailable-id'){hostStarting=false;try{p.destroy()}catch(x){}
      if(!G.opened){roomCode=rndCode();G.code=roomCode;store.set('sd-session',{code:roomCode,host:true});openHostPeer()}
      else setNet('bad',t('net_restore'));return}
    if(p.destroyed)hostStarting=false;
    if(e.type==='network'||e.type==='server-error'||e.type==='socket-error')setNet('bad',t('net_retry'))});
  p.on('close',()=>{hostStarting=false})}

function startClient(code){isHost=false;roomCode=code;store.set('sd-session',{code,host:false});
  setNet('',t('net_connecting'));show('lobby');$('lCode').textContent=code;notFound=0;V=null;
  ['lHost','startBar','botRow','lHint','lPlayersBox'].forEach(id=>$(id).classList.add('hidden'));$('lWait').classList.remove('hidden');$('lWait').textContent=t('connecting_room');$('lCount').textContent='';$('lPlayers').innerHTML='';
  $('lLink').classList.toggle('hidden',TG);$('copyLink').classList.toggle('hidden',TG);
  openClientPeer();startWatch();wake()}
function openClientPeer(){try{peer&&peer.destroy()}catch(e){}
  const p=peer=new Peer({debug:0});
  p.on('open',connect);
  p.on('error',e=>{if(e.type==='peer-unavailable'){
      if(!V){if(++notFound>=2){const c=roomCode;leave(true);homeErr(t('room_nf',c))}else setNet('bad',t('net_search'))}
      else setNet('bad',t('net_wait_host'))}
    else if(e.type==='network'||e.type==='server-error'||e.type==='socket-error'){setNet('bad',t('net_noinet'))}})}
function connect(){if(leaving||!peer||peer.destroyed||!peer.open)return;
  if(hostConn)try{hostConn.close()}catch(e){}
  connAt=Date.now();const c=hostConn=peer.connect(PREFIX+roomCode,{reliable:true});
  c.on('open',()=>{if(c!==hostConn)return;lastSeen=Date.now();notFound=0;setNet('on',t('net_in'));setPause(false);history.replaceState(null,'','?room='+roomCode);c.send({t:'hello',token:me.token,name:me.name,av:me.avatar})});
  c.on('data',m=>{if(c!==hostConn)return;lastSeen=Date.now();if(m&&m.t==='ping'){try{c.send({t:'pong'})}catch(e){}return}onMsg(m)});
  c.on('close',()=>{if(c===hostConn&&!leaving)setNet('bad',t('net_lost'))})}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){wake();tick()}});
window.addEventListener('online',()=>tick());

function onMsg(m){if(!m||typeof m!=='object')return;
  if(m.t==='avs'){const o={};for(const k in (m.m||{})){const a=avOk(m.m[k]);if(a)o[k]=a}AVS=o;if(V)render()}
  if(m.t==='state'){V=m.v;render()}
  if(m.t==='err'){leave(true);homeErr(m.k?t(m.k,MAXP):m.msg)}
  if(m.t==='closed'){leave(true);homeErr(t('closed_room'))}
  if(m.t==='warn'){toast(m.k?t(m.k):m.msg)}
  if(m.t==='drew'){setTimeout(()=>toast(t('from_deck',vName(m.card)),true),900)}
  if(m.t==='got'){toast(t('gave_you',m.from,m.cards.map(c=>vName(c)).join(' ')),true)}}
function vName(c){const d=V?V.st.deck:36,{r,s}=cardInfo(c,d);return ranksOf(d)[r]+SUITS[s]}

function leave(silent){leaving=true;vq=[];turnTok=null;shownFlashId=null;pendFlashId=null;tgCloseGuard(false);tgColors();clearInterval(wd);clearInterval(hostClock);lastFx=null;roomCode='';setPause(false);hostStarting=false;try{peer&&peer.destroy()}catch(e){}peer=null;hostConn=null;conns.clear();
  if(isHost)store.del('sd-host');store.del('sd-session');isHost=false;G=null;V=null;sel.clear();la=null;
  ['ask','ans','giveSheet','menu','confirm','avSheet','chatSheet'].forEach(x=>$(x).classList.add('hidden'));
  history.replaceState(null,'',location.pathname);setNet('','');setTimeout(()=>leaving=false,50);show('home');initHome()}
function homeErr(t){const e=$('homeErr');e.textContent=t;e.classList.remove('hidden')}
