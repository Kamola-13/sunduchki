/* Рисунки чиби: валет, дама, король и стикеры */
/* ---------- card art: chibi court cards ---------- */
const CHIBI=(()=>{
const SK='#ffe6d5',SKS='#f9d2bd',INK='#4a3440';
const PAL=[{c:'#8e94c9',l:'#e4e6f6',d:'#6b71a8'},{c:'#f4909f',l:'#fde4e8',d:'#d96b7c'},{c:'#86b9ee',l:'#e2effc',d:'#5f97d1'},{c:'#7fcfa8',l:'#e0f5ea',d:'#57ad85'}];
const GOLD='#ffc95c',GOLDD='#e5a93a';
function face(st,x=30,y=30){const blush=`<ellipse cx="${x-9.5}" cy="${y+4.5}" rx="3.4" ry="2" fill="#ff9fb2" opacity=".6"/><ellipse cx="${x+9.5}" cy="${y+4.5}" rx="3.4" ry="2" fill="#ff9fb2" opacity=".6"/>`;
  if(st==='dot')return `<ellipse cx="${x-6}" cy="${y}" rx="1.7" ry="2.3" fill="${INK}"/><ellipse cx="${x+6}" cy="${y}" rx="1.7" ry="2.3" fill="${INK}"/><circle cx="${x-6.5}" cy="${y-.8}" r=".6" fill="#fff"/><circle cx="${x+5.5}" cy="${y-.8}" r=".6" fill="#fff"/>${blush}<path d="M${x-2.2} ${y+3.2} Q${x-1.1} ${y+4.6} ${x} ${y+3.2} Q${x+1.1} ${y+4.6} ${x+2.2} ${y+3.2}" stroke="${INK}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
  if(st==='shine')return `<circle cx="${x-6.5}" cy="${y}" r="3.2" fill="${INK}"/><circle cx="${x+6.5}" cy="${y}" r="3.2" fill="${INK}"/><circle cx="${x-7.6}" cy="${y-1.2}" r="1.2" fill="#fff"/><circle cx="${x+5.4}" cy="${y-1.2}" r="1.2" fill="#fff"/><circle cx="${x-5.6}" cy="${y+1.3}" r=".6" fill="#fff"/><circle cx="${x+7.4}" cy="${y+1.3}" r=".6" fill="#fff"/>${blush}<path d="M${x-1.8} ${y+4} Q${x} ${y+6.2} ${x+1.8} ${y+4}Z" fill="#e0677c"/>`;
  if(st==='cry')return `<path d="M${x-9} ${y-1} Q${x-6.5} ${y+1.8} ${x-4} ${y-1} M${x+4} ${y-1} Q${x+6.5} ${y+1.8} ${x+9} ${y-1}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M${x-7} ${y+2} q-1.6 3 0 4.4 q1.6 -1.4 0 -4.4Z M${x+7} ${y+2} q-1.6 3 0 4.4 q1.6 -1.4 0 -4.4Z" fill="#7cc4f5"/>${blush}<path d="M${x-2.6} ${y+6.2} Q${x} ${y+3.6} ${x+2.6} ${y+6.2}" stroke="${INK}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  if(st==='shock')return `<circle cx="${x-6.5}" cy="${y}" r="3.4" fill="#fff" stroke="${INK}" stroke-width="1.2"/><circle cx="${x+6.5}" cy="${y}" r="3.4" fill="#fff" stroke="${INK}" stroke-width="1.2"/><circle cx="${x-6.5}" cy="${y}" r="1.2" fill="${INK}"/><circle cx="${x+6.5}" cy="${y}" r="1.2" fill="${INK}"/>${blush}<ellipse cx="${x}" cy="${y+5.4}" rx="2" ry="2.6" fill="#c9566b"/>`;
  if(st==='cool')return `<rect x="${x-11}" y="${y-3}" width="9" height="5.5" rx="2.4" fill="#1f1f2b"/><rect x="${x+2}" y="${y-3}" width="9" height="5.5" rx="2.4" fill="#1f1f2b"/><path d="M${x-2} ${y-1} L${x+2} ${y-1}" stroke="#1f1f2b" stroke-width="1.4"/><path d="M${x-9} ${y-1.6} L${x-6.5} ${y-1.6}" stroke="#fff" stroke-width="1" opacity=".6"/>${blush}<path d="M${x-2.4} ${y+4.4} Q${x+1} ${y+6.4} ${x+3.4} ${y+3.6}" stroke="${INK}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  if(st==='grin')return `<ellipse cx="${x-6}" cy="${y}" rx="1.8" ry="2.4" fill="${INK}"/><ellipse cx="${x+6}" cy="${y}" rx="1.8" ry="2.4" fill="${INK}"/><circle cx="${x-6.5}" cy="${y-.9}" r=".65" fill="#fff"/><circle cx="${x+5.5}" cy="${y-.9}" r=".65" fill="#fff"/>${blush}<path d="M${x-4} ${y+3.4} Q${x} ${y+8.6} ${x+4} ${y+3.4}Z" fill="#c9566b"/><path d="M${x-3.4} ${y+3.6} L${x+3.4} ${y+3.6}" stroke="#fff" stroke-width="1.2"/>`;
  if(st==='wink')return `<circle cx="${x-6.5}" cy="${y}" r="3.2" fill="${INK}"/><circle cx="${x-7.6}" cy="${y-1.2}" r="1.2" fill="#fff"/><circle cx="${x-5.6}" cy="${y+1.3}" r=".6" fill="#fff"/><path d="M${x+3.8} ${y} L${x+9.2} ${y}" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>${blush}<path d="M${x-3.4} ${y+3.6} Q${x+.4} ${y+8.6} ${x+3.6} ${y+3.2}Z" fill="#c9566b"/><path d="M${x-3} ${y+3.8} L${x+3.2} ${y+3.4}" stroke="#fff" stroke-width="1.1"/><path d="M${x-.4} ${y+6.6} Q${x+.8} ${y+5.4} ${x+2} ${y+6}" fill="#ff8fa3"/>`;
  return `<path d="M${x-9} ${y+.8} Q${x-6.5} ${y-2.6} ${x-4} ${y+.8} M${x+4} ${y+.8} Q${x+6.5} ${y-2.6} ${x+9} ${y+.8}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>${blush}<path d="M${x-2.4} ${y+3.6} Q${x} ${y+6.8} ${x+2.4} ${y+3.6}Z" fill="#e0677c"/>`}
const svg=b=>`<svg viewBox="0 0 60 60" aria-hidden="true">${b}</svg>`;
const body=(p,extra='')=>`<path d="M15 60 Q15 46 30 46 Q45 46 45 60Z" fill="${p.c}"/>${extra}`;
function J(p,st){return svg(`${body(p,`<path d="M25 47 L30 52 L35 47" fill="#fff"/><circle cx="30" cy="56" r="1.3" fill="${GOLD}"/>`)}
<circle cx="30" cy="29" r="17" fill="${SK}"/>
<path d="M13.2 29 Q12 13 30 12 Q48 13 46.8 29 Q44 21 38 19 Q36 24 30 22 Q24 24 21 20 Q16 22 13.2 29Z" fill="#6b4a3a"/>
<path d="M17 18 Q18 7 30 6.5 Q42 7 43 18 Q30 14.5 17 18Z" fill="${p.d}"/><path d="M23 9.5 q2.2 2.6 0 5.2 q-2.2 -2.6 0 -5.2Z M30 8.5 q2.2 2.6 0 5.2 q-2.2 -2.6 0 -5.2Z M37 9.5 q2.2 2.6 0 5.2 q-2.2 -2.6 0 -5.2Z" fill="#fff" opacity=".9"/>
${face(st,30,31)}`)}
function Q(p,st){return svg(`${body(p,`<path d="M24 48 Q30 52 36 48" stroke="#fff" stroke-width="1.6" fill="none"/><circle cx="30" cy="51" r="1.6" fill="${GOLD}"/>`)}
<circle cx="14" cy="14" r="7" fill="#5b3b33"/><circle cx="46" cy="14" r="7" fill="#5b3b33"/>
<path d="M12 36 Q10 22 16 16 L44 16 Q50 22 48 36 Q47 46 44 48 L16 48 Q13 46 12 36Z" fill="#5b3b33"/>
<circle cx="30" cy="30" r="16.5" fill="${SK}"/>
<path d="M13.5 30 Q13 14 30 13 Q47 14 46.5 30 Q42 20 34 19 Q31 23 26 21 Q19 21 13.5 30Z" fill="#5b3b33"/>
<path d="M21 14.5 L22.5 8.5 L26 12 L30 6.5 L34 12 L37.5 8.5 L39 14.5 Q30 12 21 14.5Z" fill="${GOLD}" stroke="${GOLDD}" stroke-width=".8" stroke-linejoin="round"/><circle cx="30" cy="10.4" r="1.5" fill="${p.c}"/>
${face(st,30,31)}`)}
function K(p,st){return svg(`${body(p,`<path d="M16 50 Q30 44 44 50 L43 54 Q30 49 17 54Z" fill="#fff"/><circle cx="23" cy="50" r=".8" fill="#555"/><circle cx="30" cy="48.4" r=".8" fill="#555"/><circle cx="37" cy="50" r=".8" fill="#555"/>`)}
<circle cx="30" cy="29" r="16.5" fill="${SK}"/>
<path d="M14 31 Q13 47 30 48 Q47 47 46 31 Q42 38 30 38.5 Q18 38 14 31Z" fill="#fff" stroke="#ece6ef" stroke-width="1"/>
<path d="M22.5 37 Q26 34.5 30 36.2 Q34 34.5 37.5 37" stroke="#ece6ef" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<g transform="rotate(-8 30 12)"><path d="M18 17 L18 7 L23.5 11.5 L30 4 L36.5 11.5 L42 7 L42 17Z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="1" stroke-linejoin="round"/><circle cx="30" cy="12" r="2.2" fill="${p.c}" stroke="#fff" stroke-width=".7"/><circle cx="18" cy="7" r="1.2" fill="${GOLD}"/><circle cx="30" cy="4" r="1.3" fill="${GOLD}"/><circle cx="42" cy="7" r="1.2" fill="${GOLD}"/></g>
${face(st,30,28.5)}`)}

const bgOf=p=>x=>x.replace('<svg viewBox="0 0 60 60" aria-hidden="true">','<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="'+p.l+'"/>');
const draw=(who,si,st)=>bgOf(PAL[si])(({J,Q,K})[who](PAL[si],st));
return {draw,court:function(r,s,R){const p=PAL[s],L=R[r],bg=`<rect width="60" height="60" fill="${p.l}"/>`;
  const add=x=>x.replace('<svg viewBox="0 0 60 60" aria-hidden="true">','<svg viewBox="0 0 60 60" aria-hidden="true">'+bg);
  if(L==='В')return add(J(p,'grin'));if(L==='Д')return add(Q(p,'shine'));if(L==='К')return add(K(p,'smile'));return ''}}})();
const courtArt=CHIBI.court;
const stickerHead=i=>{const st=STICKERS[i];return st?CHIBI.draw(st.w,st.s,st.f).replace('viewBox="0 0 60 60"','viewBox="11 9 38 38"'):''};
