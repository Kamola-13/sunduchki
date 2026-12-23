/* Базовые константы, хранилище и общее состояние */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SUITS=['♠','♥','♦','♣'],RED=[0,1,1,0];
const R36=['6','7','8','9','10','В','Д','К','Т'],R52=['2','3','4','5','6','7','8','9','10','В','Д','К','Т'];
const W36=['шестёрки','семёрки','восьмёрки','девятки','десятки','валеты','дамы','короли','тузы'];
const W52=['двойки','тройки','четвёрки','пятёрки'].concat(W36);
const U36=['oltiliklar','yettiliklar','sakkizliklar','to‘qqizliklar','o‘nliklar','valetlar','damalar','qirollar','tuzlar'],U52=['ikkiliklar','uchliklar','to‘rtliklar','beshliklar'].concat(U36);
const PREFIX='sunduchki-kmm-v1-',MAXP=20;
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

let me=store.get('sd-me')||{token:Math.random().toString(36).slice(2)+Date.now().toString(36),name:''};
store.set('sd-me',me);
let peer=null,hostConn=null,isHost=false,G=null,V=null,conns=new Map(),sel=new Set(),lastCards=new Set(),roomCode='',retry=0,toastT,leaving=false;
let logOpen=false,kickArm=null,kickT=null,flipped=false,la=null,pickCount=0,pickSuits=[0,0,0,0],qKey='';

/* ---------- helpers ---------- */
const ranksOf=deck=>deck===36?R36:R52;
const wordsOf=deck=>deck===36?W36:W52;
function cardInfo(c,deck){const x=c%deck;return{r:x>>2,s:x&3}}
function rndCode(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=a[Math.floor(Math.random()*a.length)];return s}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function autoDecks(st,n){return Math.max(1,Math.ceil(Math.max(n,2)*(st.hand||5)*(st.hand?1.6:1)/st.deck))}
function perHand(st,n,total){return st.hand||Math.floor(total/Math.max(n,1))}
