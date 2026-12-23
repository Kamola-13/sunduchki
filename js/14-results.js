/* Итоги партии: пьедестал, номинации, ачивки */
/* ---------- results ---------- */
function resultsHTML(){const P=V.players,rank=[...P].sort((a,b)=>b.ch-a.ch),top=rank.slice(0,3),maxc=Math.max(1,top[0]?top[0].ch:1);
  const order=[top[1],top[0],top[2]].filter(Boolean),medal=p=>p===top[0]?'🥇':p===top[1]?'🥈':'🥉';
  const pod='<div class="podium">'+order.map(p=>`<div><span class="pm">${medal(p)}</span>${avHTML(p.token,p.name,44)}<b>${esc(p.name)}</b><i style="height:${30+70*p.ch/maxc}px">${p.ch}</i></div>`).join('')+'</div>';
  const best=(f,min)=>{const s=[...P].sort((a,b)=>f(b)-f(a))[0];return s&&f(s)>=min?s:null};
  const noms=[['🎯','Самый меткий',best(p=>p.s.tk,1),p=>'угадал(а) '+p.s.tk+' раз'],['🙈','Главный неудачник',best(p=>p.s.ms,1),p=>'промахов: '+p.s.ms],['🎁','Самый щедрый',best(p=>p.s.gv,1),p=>'отдал(а) карт: '+p.s.gv]]
    .filter(n=>n[2]).map(n=>`<div class="nom"><span>${n[0]}</span><div><small>${n[1]}</small><b>${esc(n[2].name)}</b><small>${n[3](n[2])}</small></div></div>`).join('');
  const achs=P.map(p=>{const s=p.s||{},a=[];if(s.snipe)a.push('snipe');if(s.luck)a.push('luck');if((s.asked||0)>=5&&!s.gv)a.push('wall');if(s.fire)a.push('fire');if(p.ch>=3)a.push('rich');return [p,a]}).filter(x=>x[1].length);
  const achHTML=achs.length?'<div class="achs"><h4>'+(LANG==='uz'?'Yutuqlar':'Ачивки')+'</h4>'+achs.map(([p,a])=>`<div class="ach">${avHTML(p.token,p.name,30)}<div><b>${esc(p.name)}</b><span>${a.map(k=>`<i title="${esc(L(ACH[k][2]))}">${ACH[k][0]} ${esc(L(ACH[k][1]))}</i>`).join('')}</span></div></div>`).join('')+'</div>':'';
  const rest=rank.slice(3);
  return '<h3>Игра окончена!</h3>'+pod+(noms?'<div class="noms">'+noms+'</div>':'')+achHTML+(rest.length?'<ol start="4">'+rest.map(p=>`<li>${esc(p.name)} — ${p.ch}</li>`).join('')+'</ol>':'')+(isHost?'<button class="gold big" id="againBtn" style="margin-top:12px">Сыграть ещё раз</button>':'')}
