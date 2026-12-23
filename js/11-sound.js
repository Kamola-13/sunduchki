/* Звуки и вибрация */
/* ---------- sound & vibration ---------- */
let AC=null,muted=!!store.get('sd-mute'),backStyle=store.get('sd-back')||'chest',lastFx=null,wasMine=false;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});return AC}
document.addEventListener('pointerdown',()=>{ac()},{passive:true});
function tone(f,t0,dur,type,vol,f2){const a=ac();if(!a||muted)return;try{const t=a.currentTime+t0,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.16,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.05)}catch(e){}}
const SFX={yes:()=>{tone(660,0,.12,'triangle');tone(990,.11,.2,'triangle')},no:()=>{tone(200,0,.35,'sawtooth',.07,120);tone(150,.02,.35,'square',.04,100)},
  chest:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.08,.3,'triangle',.14)),turn:()=>{tone(880,0,.14);tone(1320,.12,.22)},
  pop:()=>tone(900,0,.07,'square',.04,1400),whoosh:()=>tone(300,0,.35,'sine',.08,1100),fire:()=>[440,554,659,880].forEach((f,i)=>tone(f,i*.06,.18,'sawtooth',.05)),tick:()=>tone(520,0,.08,'square',.05)};
function buzz(p){try{if(TG&&tgv('6.1')){TGW.HapticFeedback.notificationOccurred(p.length>3?'success':'warning');return}navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
