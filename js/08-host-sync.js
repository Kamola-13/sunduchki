/* Создатель комнаты: синхронизация, выход и замена игроков */
function setAv(tok,a){G.avs=G.avs||{};if(JSON.stringify(G.avs[tok])===JSON.stringify(a))return;G.avs[tok]=a;avDirty=true}
let avDirty=true;
function sendAvs(force){if(!avDirty&&!force)return;avDirty=false;AVS=Object.assign({},G.avs||{});G.players.forEach(p=>{if(!p.bot&&p.token!==me.token)sendTo(p.token,{t:'avs',m:G.avs||{}})})}
function removePlayer(k,why){if(G.q&&(G.q.from===k.token||G.q.to===k.token)){clearTimeout(qTimer);G.q=null;G.flash=null}
  const cur=G.players[G.turn];G.players=G.players.filter(q=>q.token!==k.token);
  if(G.started){G.pile.push(...k.cards);shuffle(G.pile);const i=G.players.indexOf(cur);G.turn=i>=0?i:Math.min(G.turn,G.players.length-1);if(i<0)advance(true);log(k.name+' '+why)}
  conns.delete(k.token)}
function subBot(k,why){if(k.bot)return;k.bot=true;k.subbed=true;k.online=false;k.name='🤖 '+k.name.replace(/^🤖 /,'');log(k.name+': '+why);fx('subbed',{name:k.name});
  if(G.q&&G.q.from===k.token&&G.q.wait==='from')botKey=''}
function hostOver(){return deckClosed()?G.players.filter(p=>p.cards.length).length<2&&!G.pile.length:G.players.every(p=>!p.cards.length)}
function sync(){if(G.started){const k=G.turn+'|'+(G.q?G.q.step+G.q.wait:'')+'|'+G.started;if(k!==G.tkey){G.tkey=k;G.turnAt=Date.now();G.turnEnds=G.st.timer&&!hostOver()?Date.now()+G.st.timer*1000:0}}else G.tkey='';
  sendAvs();store.set('sd-host',G);G.players.forEach(p=>{if(!p.bot)sendTo(p.token,{t:'state',v:viewFor(p.token)})});scheduleBot()}
function act(m){if(isHost){const r=handle(me.token,m);sync();return r}if(hostConn&&hostConn.open)hostConn.send(m);else toast('Нет связи с комнатой…')}
