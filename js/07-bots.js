/* Боты */
/* ---------- bots (easy) ---------- */
const BOT_NAMES=['Алишер','Мадина','Тимур','Нигора','Санжар','Лола'];
let botT=null,botKey='';
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function addBot(){const used=G.players.map(p=>p.name);const nm='🤖 '+(BOT_NAMES.find(n=>!used.includes('🤖 '+n))||'Бот '+(G.players.length+1));
  if(G.players.length>=MAXP||G.players.filter(p=>p.bot).length>=5)return;
  const tk='bot-'+Math.random().toString(36).slice(2,9);G.players.push({token:tk,name:nm,cards:[],chests:[],online:true,bot:true});setAv(tk,{t:'e',e:AV_E[Math.floor(Math.random()*AV_E.length)],c:(G.players.length)%AV_C.length})}
function botSay(p,i){setTimeout(()=>{if(G&&hp(p.token)){fx('say',{tok:p.token,name:p.name,k:'p',i});sync()}},1600+Math.random()*1200)}
function botReact(p,list,chance){if(Math.random()<chance)setTimeout(()=>{if(G&&hp(p.token)){fx('react',{e:rnd(list),name:p.name});sync()}},700+Math.random()*900)}
function botStep(){botKey='';if(!G||!G.started||hostOver()||G.st.mode!=='online')return;
  const q=G.q,d=G.st.deck,cur=G.players[G.turn];
  if(q&&q.wait==='to'){const t=hp(q.to);if(t&&t.bot&&G.st.answers==='manual'){handle(t.token,{t:'answer',yes:truthOf(q)});sync()}return}
  if(q&&q.wait==='from'){const b=hp(q.from);if(!b||!b.bot)return;
    const mine=s=>b.cards.filter(c=>{const x=cardInfo(c,d);return x.r===q.rank&&(s===undefined||x.s===s)}).length;
    if(q.step===1){const max=Math.max(1,Math.min(4*G.nd-mine(),4));const opts=[...Array(max).keys()].map(i=>i+1);
      handle(b.token,{t:'ask2',count:Math.random()<.45?1:rnd(opts)})}
    else{const pool=[];for(let s=0;s<4;s++)for(let k=0;k<G.nd-mine(s);k++)pool.push(s);
      const ss=[];while(ss.length<q.count&&pool.length)ss.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
      if(ss.length<q.count){handle(b.token,{t:'pass'})}else handle(b.token,{t:'ask3',suits:ss})}
    sync();return}
  if(!q&&cur&&cur.bot){const targets=G.players.filter(p=>p!==cur&&p.cards.length);if(!targets.length)return;
    const ranks=cur.cards.length?[...new Set(cur.cards.map(c=>cardInfo(c,d).r))]:ranksOf(d).map((_,i)=>i);
    handle(cur.token,{t:'ask',to:rnd(targets).token,rank:rnd(ranks)});sync()}}
function scheduleBot(){if(!G||!G.started)return;const q=G.q,cur=G.players[G.turn];
  const need=q?(q.wait==='from'&&hp(q.from)&&hp(q.from).bot)||(q.wait==='to'&&hp(q.to)&&hp(q.to).bot&&G.st.answers==='manual'):(cur&&cur.bot);
  const k=G.turn+'|'+(q?q.step+q.wait+q.from:'none')+'|'+G.fid;
  if(!need){clearTimeout(botT);botKey='';return}
  if(k===botKey)return;botKey=k;clearTimeout(botT);
  botT=setTimeout(botStep,q?(q.wait==='to'?900+Math.random()*500:1500+Math.random()*800):3500+Math.random()*1000)}
