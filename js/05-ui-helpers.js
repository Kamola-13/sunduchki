/* Мелкие помощники интерфейса и тексты вопросов */
function setNet(state,txt){$('net').className=state;$('netTxt').textContent=txt}
function toast(t,g){const el=$('toast');el.textContent=t;el.className='toast'+(g?' g':'');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.add('hidden'),3500)}
function show(id){['home','lobby','game'].forEach(x=>$(x).classList.toggle('hidden',x!==id));$('hdrBtns').classList.toggle('hidden',id!=='game');document.body.classList.toggle('ingame',id==='game')}
async function copy(t){try{await navigator.clipboard.writeText(t);toast('Ссылка скопирована')}catch(e){toast(t)}}
function qTextL(q,deck){if(LANG!=='uz')return qText(q,deck);const w=(deck===36?U36:U52)[q.rank]||'',W=w[0]?w[0].toUpperCase()+w.slice(1):w;
  if(q.step===1)return 'Senda '+w+' bormi?';if(q.step===2)return W+': roppa-rosa '+q.count+' ta?';return W+': '+q.suits.map(s=>SUITS[s]).join(' ')+'?'}
function qText(q,deck){const w=wordsOf(deck)[q.rank];
  if(q.step===1)return 'У тебя есть '+w+'?';
  if(q.step===2)return w[0].toUpperCase()+w.slice(1)+': ровно '+q.count+' шт.?';
  return w[0].toUpperCase()+w.slice(1)+': '+q.suits.map(s=>SUITS[s]).join(' ')+'?'}
