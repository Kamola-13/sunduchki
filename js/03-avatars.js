/* Аватары игроков */
/* ---------- avatars ---------- */
const AV_E=['🦊','🐱','🐼','🐸','🐰','🦁','🐵','🐨','🐯','🐻','🦄','🐧'],AV_C=['#fde4e8','#e2effc','#e0f5ea','#fff1cc','#ece4fb','#ffe6d5'];
let AVS={};
function avOk(a){if(!a||typeof a!=='object')return null;
  if(a.t==='e'&&AV_E.concat(['🤖']).includes(a.e))return{t:'e',e:a.e,c:Math.abs(a.c|0)%AV_C.length};
  if(a.t==='tg'&&typeof a.u==='string'&&/^https:\/\/[^\s"'<>]{5,400}$/.test(a.u))return{t:'tg',u:a.u};
  if(a.t==='img'&&typeof a.d==='string'&&a.d.length<16000&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(a.d))return{t:'img',d:a.d};return null}
function avHTML(tok,name,px){const a=tok===me.token?me.avatar:AVS[tok];const sz=`width:${px}px;height:${px}px`;
  if(a&&(a.t==='tg'||a.t==='img'))return `<span class="av" style="${sz};background:#ece4fb;color:#2a1439;font-size:${Math.round(px*.5)}px;font-weight:700;position:relative">${esc((name||'?').replace(/^🤖 /,'')[0]||'?')}<img src="${esc(a.t==='tg'?a.u:a.d)}" alt="" style="position:absolute;inset:0" onerror="this.remove()"></span>`;
  const e=a&&a.t==='e'?a.e:(String(tok).startsWith('bot-')?'🤖':(name||'?').replace(/^🤖 /,'')[0]||'?'),c=a&&a.t==='e'?AV_C[a.c]:'#ece4fb';
  return `<span class="av" style="${sz};background:${c};color:#2a1439;font-size:${Math.round(px*.55)}px;font-weight:700">${esc(e)}</span>`}
if(!me.avatar){me.avatar={t:'e',e:AV_E[Math.floor(Math.random()*AV_E.length)],c:Math.floor(Math.random()*AV_C.length)};store.set('sd-me',me)}
