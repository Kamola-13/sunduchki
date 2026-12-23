/* Раскладка руки стопками */
/* ---------- fan layout ---------- */
let peekT=null;
function peekStack(st){clearTimeout(peekT);document.querySelectorAll('.hand .stk.peek').forEach(x=>x.classList.remove('peek'));layoutHand();
  const cs=[...st.querySelectorAll('.card')],cw=cs[0].offsetWidth;st.classList.add('peek');cs.forEach((c,k)=>c.style.left=(k*cw*.62)+'px');st.style.width=(cw+(cs.length-1)*cw*.62)+'px';
  const r=st.getBoundingClientRect(),hw=$('hand').getBoundingClientRect();if(r.right>hw.right-4)st.style.left=(parseFloat(st.style.left)-(r.right-hw.right+8))+'px';
  peekT=setTimeout(()=>{st.classList.remove('peek');layoutHand()},2600)}
function layoutHand(){const h=$('hand'),ss=[...h.querySelectorAll('.stk')];if(!ss.length){h.style.height='';return}if(h.clientWidth<100){requestAnimationFrame(layoutHand);return}
  const W=h.clientWidth-24,ks=ss.map(s=>+s.dataset.k||1),S=ks.reduce((a,k)=>a+1+.3*(k-1),0),maxR=ss.length<=6?1:ss.length<=11?2:3;
  let cw=Math.max(50,Math.min(90,W/4.3,W*1.4*maxR/S)),ws,rows;
  const pack=()=>{ws=ks.map(k=>cw+(k-1)*cw*.3);rows=[];let row=[],sum=0;ss.forEach((s,i)=>{if(row.length&&sum+ws[i]>W*1.4){rows.push(row);row=[];sum=0}row.push(i);sum+=ws[i]});if(row.length)rows.push(row)};
  pack();for(let t=0;t<8&&rows.length>maxR&&cw>50;t++){cw=Math.max(50,cw*.92);pack()}
  const ch=cw*1.4,off=cw*.3;h.style.setProperty('--cw',cw+'px');
  rows.forEach((r,ri)=>{const tot=r.reduce((a,i)=>a+ws[i],0),n=r.length,gap=n>1?Math.min(8,(W-tot)/(n-1)):0,full=tot+gap*(n-1);let x=12+(W-full)/2;const mid=(n-1)/2;
    r.forEach((i,j)=>{const s=ss[i],rel=mid?(j-mid)/mid:0;s.style.left=x+'px';s.style.top=(ri*ch*.8+16+rel*rel*8)+'px';s.style.width=ws[i]+'px';s.style.height=ch+'px';
      s.style.setProperty('--a',((j-mid)*Math.min(3,18/n))+'deg');s.style.zIndex=ri*50+j+1;
      [...s.querySelectorAll('.card')].forEach((c,k)=>{c.style.left=(k*off)+'px';c.style.top='0px';c.style.width=cw+'px';c.style.height=ch+'px';c.style.zIndex=k+1});x+=ws[i]+gap})});
  h.style.height=((rows.length-1)*ch*.8+ch+34)+'px'}
window.addEventListener('resize',()=>{if(V&&V.started)layoutHand()});
try{document.fonts.ready.then(()=>{if(V&&V.started)layoutHand()})}catch(e){}
