/* Анимации, уведомления и очередь показов */
/* ---------- effects ---------- */
function elFor(tok){if(tok==='deck'||tok==='open')return $('open');if(tok===me.token)return $('hand');return [...document.querySelectorAll('.pl')].find(x=>x.dataset.tok===tok)}
function miniFace(c){const d=V.st.deck,{r,s}=cardInfo(c,d);return `<span class="s${s}">${ranksOf(d)[r]}<br>${SUITS[s]}</span>`}
function flyCards(f){const src=elFor(f.from),dst=elFor(f.to);if(!src||!dst)return;const a=src.getBoundingClientRect(),b=dst.getBoundingClientRect();
  const face=f.from==='open'||((f.from===me.token||f.to===me.token)&&f.from!=='deck');
  f.cards.forEach((c,i)=>{const el=document.createElement('div');el.className='flyc'+(face?'':' back back-'+backStyle);if(face)el.innerHTML=miniFace(c);document.body.appendChild(el);
    const x0=a.left+a.width/2-22,y0=a.top+Math.min(a.height,80)/2-31,x1=b.left+b.width/2-22,y1=b.top+Math.min(b.height,120)/2-31;
    if(!el.animate){el.remove();return}
    const an=el.animate([{transform:`translate(${x0}px,${y0}px) scale(.7) rotate(-12deg)`,opacity:0},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-70}px) scale(1.2) rotate(10deg)`,opacity:1,offset:.5},{transform:`translate(${x1}px,${y1}px) scale(.8) rotate(0deg)`,opacity:.2}],{duration:900,delay:i*140,easing:'cubic-bezier(.3,.7,.4,1)',fill:'both'});
    an.onfinish=()=>el.remove()});
  SFX.whoosh()}
function showChest(f){const el=$('chestFx'),w=wordsOf(V.st.deck)[f.rank]||'';
  const coins=[...Array(10)].map((_,i)=>{const a=-Math.PI*(.15+.7*i/9),r=60+(i%3)*18;return `<circle class="coin" cx="80" cy="62" r="${5+(i%2)*2}" fill="${i%3?'#f2b43a':'#ffe07a'}" stroke="#a8700f" stroke-width="1.5" style="--dx:${(Math.cos(a)*r).toFixed(1)}px;--dy:${(Math.sin(a)*r).toFixed(1)}px;animation-delay:${.35+i*.04}s"/>`}).join('');
  el.innerHTML=`<div><svg viewBox="0 0 160 140" width="190" aria-hidden="true"><ellipse class="glow" cx="80" cy="62" rx="46" ry="12" fill="#fff6c8"/>${coins}
    <rect x="20" y="62" width="120" height="66" rx="8" fill="#c98a1c" stroke="#7a4d0a" stroke-width="5"/><rect x="20" y="88" width="120" height="8" fill="#7a4d0a"/><rect x="70" y="80" width="20" height="24" rx="4" fill="#3a1d4f"/>
    <path class="lid" d="M20 64 Q20 24 80 24 Q140 24 140 64Z" fill="#f2b43a" stroke="#7a4d0a" stroke-width="5"/></svg>
    <b>${esc(f.name)}</b><span>${t('chest_got',esc(LANG==='uz'?(V.st.deck===36?U36:U52)[f.rank]||w:w))}</span>${f.cm!=null&&COMMENTS.chest[f.cm]?`<em>${esc(L(COMMENTS.chest[f.cm]))}</em>`:''}</div>`;
  el.classList.remove('hidden');el.classList.remove('go');void el.offsetWidth;el.classList.add('go');
  SFX.chest();if(f.tok===me.token)buzz([90,50,90,50,220]);
  clearTimeout(el._t);el._t=setTimeout(()=>el.classList.add('hidden'),2900)}
function floatSticker(f){const st=STICKERS[f.i];if(!st)return;const el=document.createElement('div');el.className='float fst';el.style.left=(10+Math.random()*58)+'%';
  el.innerHTML=`<span class="sv">${stickerHead(f.i)}</span><b>${esc(L(st.t))}</b><small>${esc(f.name)}</small>`;document.body.appendChild(el);SFX.pop();setTimeout(()=>el.remove(),2900)}
let quiet=!!store.get('sd-quiet');
function chipBubble(f){const txt=L(PHRASES[f.i]);if(!txt)return;
  document.querySelectorAll('.pbub').forEach(x=>{if(x.dataset.tok===f.tok)x.remove()});
  const el=document.createElement('div');el.className='pbub';el.dataset.tok=f.tok;
  const strip=$('players').getBoundingClientRect(),chip=f.tok===me.token?null:[...document.querySelectorAll('.pl')].find(x=>x.dataset.tok===f.tok);
  let r=chip&&chip.getBoundingClientRect();const visible=r&&!$('game').classList.contains('hidden')&&r.right>strip.left+20&&r.left<strip.right-20&&r.bottom>0;
  if(visible){el.innerHTML=`<b>${esc(txt)}</b>`;el.style.left=Math.max(8,Math.min(innerWidth-208,r.left+6))+'px';el.style.top=(r.bottom+4)+'px'}
  else{const rr=$('reacts').getBoundingClientRect();el.classList.add('low');el.innerHTML=`${avHTML(f.tok,f.name,22)}<span><small>${esc(f.name)}</small><b>${esc(txt)}</b></span>`;el.style.left='50%';el.style.top=Math.max(70,rr.top-52)+'px'}
  document.body.appendChild(el);SFX.pop();setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),350)},2600)}
function showSay(f){if(quiet&&f.tok!==me.token)return;if(f.k==='s'){floatSticker(f);return}if(f.k==='p'){chipBubble(f);return}const box=laneBox();
  const el=document.createElement('div');el.className='say'+(f.k==='s'?' stk':'');
  const body=f.k==='s'?(()=>{const st=STICKERS[f.i];return st?`<div class="sv">${CHIBI.draw(st.w,st.s,st.f)}</div><b>${esc(L(st.t))}</b>`:''})():`<b>${esc(L(PHRASES[f.i]))}</b>`;
  el.innerHTML=`<div class="sh">${avHTML(f.tok,f.name,28)}<small>${esc(f.name)}</small></div><div class="sb">${body}</div>`;
  box.appendChild(el);while(box.children.length>3)box.firstChild.remove();SFX.pop();setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),400)},f.k==='s'?3400:2800)}
function floatReact(f){if(quiet&&f.name!==me.name)return;const el=document.createElement('div');el.className='float';el.style.left=(8+Math.random()*72)+'%';
  el.innerHTML=`<span>${esc(f.e)}</span><small>${esc(f.name)}</small>`;document.body.appendChild(el);SFX.pop();setTimeout(()=>el.remove(),2600)}
function laneBox(){let box=$('says');if(!box){box=document.createElement('div');box.id='says';box.className='says';document.body.appendChild(box)}return box}
function banner(t,cls){const box=laneBox(),el=document.createElement('div');el.className='say ban '+(cls||'');el.innerHTML='<div class="sb"><b></b></div>';el.querySelector('b').textContent=t;box.appendChild(el);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),400)},2800)}
/* ---------- visual queue: one big overlay at a time ---------- */
let vq=[],vT=null,turnTok=null,shownFlashId=null,pendFlashId=null,vHold=0,vWas=false;
function overlayBusy(){const b=['flash','chestFx','turnFx'].some(id=>!$(id).classList.contains('hidden'));if(b)vWas=true;else if(vWas){vWas=false;vHold=Math.max(vHold,Date.now()+450)}return b||Date.now()<vHold}
function vEnq(fn){vq.push(fn);vRun()}
function vRun(){clearTimeout(vT);if(!vq.length)return;if(overlayBusy()){vT=setTimeout(vRun,200);return}const fn=vq.shift();try{fn()}catch(e){}vT=setTimeout(vRun,200)}
function showTurn(tok){if(!V)return;const p=V.players.find(x=>x.token===tok);if(!p)return;const el=$('turnFx'),mine=tok===me.token;
  el.className='turnfx'+(mine?' mine':'');el.innerHTML=`<div>${avHTML(p.token,p.name,64)}<b>${mine?t('your_turn_x'):t('turn_of',esc(p.name))}</b></div>`;
  setTimeout(()=>el.classList.add('hidden'),1250)}
function processFx(){const list=V.fx||[],max=list.reduce((m,f)=>Math.max(m,f.id),0);
  if(lastFx===null||max<lastFx){lastFx=max;return}
  list.filter(f=>f.id>lastFx).forEach(f=>{
    if(f.type==='move')flyCards(f);
    if(f.type==='chest')vEnq(()=>showChest(f));
    if(f.type==='react')floatReact(f);
    if(f.type==='subbed')banner(t('sub_banner',f.name.replace(/^🤖 /,'')));
    if(f.type==='say')showSay(f);
    if(f.type==='streak')setTimeout(()=>{banner(t('streak',f.name,f.n),'fire');SFX.fire()},1300);
    if(f.type==='timeout'){banner(t(f.off?'off_skip':'time_up',f.name));SFX.no()}});
  lastFx=max}
