/* Telegram Mini App: имя, фото, приглашения, вибрация */
/* ---------- Telegram Mini App ---------- */
const TG_INLINE=false; // включить после настройки сервера бота (bot/worker.js)
const TGW=window.Telegram&&window.Telegram.WebApp,TG=!!(TGW&&TGW.initData),TG_LINK='https://t.me/sunduchki_s21_bot/sunduchki';
const tgv=v=>{try{return TGW.isVersionAtLeast(v)}catch(e){return false}};
if(TG){try{TGW.ready();TGW.expand();if(tgv('7.7'))TGW.disableVerticalSwipes()}catch(e){}}
function tgColors(theme){if(!TG||!tgv('6.1'))return;const c={violet:'#3a1d4f',felt:'#0f5a3a',winter:'#0f2a4d'}[theme||'violet'];try{TGW.setHeaderColor(c);TGW.setBackgroundColor(c)}catch(e){}}
tgColors();
function tgCloseGuard(on){if(!TG||!tgv('6.2'))return;try{on?TGW.enableClosingConfirmation():TGW.disableClosingConfirmation()}catch(e){}}
function urlRoom(){const q=new URLSearchParams(location.search).get('room');if(q)return q.toUpperCase();
  const sp=TG&&TGW.initDataUnsafe&&TGW.initDataUnsafe.start_param;return sp?String(sp).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5):''}
const TG_PHOTO=(()=>{try{const u=TG&&TGW.initDataUnsafe.user;return u&&u.photo_url&&/^https:\/\//.test(u.photo_url)?u.photo_url:''}catch(e){return ''}})();
if(TG&&!me.name){try{const u=TGW.initDataUnsafe.user;if(u&&u.first_name){me.name=u.first_name.slice(0,16)}}catch(e){}if(TG_PHOTO&&!me.avSet)me.avatar={t:'tg',u:TG_PHOTO};store.set('sd-me',me)}
LANG=store.get('sd-lang')||((()=>{try{return TG&&String(TGW.initDataUnsafe.user.language_code||'').startsWith('uz')}catch(e){return false}})()?'uz':'ru');
function roomLink(){return TG?TG_LINK+'?startapp='+roomCode:location.origin+location.pathname+'?room='+roomCode}
function invite(){const link=roomLink(),txt='Заходи играть в Сундучки! Комната '+roomCode;
  const share='https://t.me/share/url?url='+encodeURIComponent(link)+'&text='+encodeURIComponent(txt);
  if(TG&&TG_INLINE&&tgv('6.7')){try{TGW.switchInlineQuery(roomCode,['users','groups','supergroups']);return}catch(e){}}
  if(TG){try{TGW.openTelegramLink(share);return}catch(e){}}copy(link)}
