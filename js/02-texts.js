/* Тексты игры на русском и узбекском: фразы, стикеры, комментарии, ачивки */
/* =====================================================================
   ТЕКСТЫ ИГРЫ — [русский, o‘zbekcha]. Свои фразы добавляй в конец PHRASES.
   ===================================================================== */
const PHRASES=[
  ['Ну давай, давай 😏','Qani, qani 😏'],
  ['Отдавай мои карты!','Kartalarimni ber!'],
  ['Я так и знал(а)','Bilgandim!'],
  ['Не моя игра 😭','Bugun omadim yo‘q 😭'],
  ['Огонь! 🔥','Zo‘r! 🔥'],
  ['Думаю… 🤔','O‘ylayapman… 🤔'],
  ['Быстрее! ⏰','Tezroq! ⏰'],
  ['Сундук будет мой!','Sandiq meniki bo‘ladi!'],
];
const STICKERS=[
  {w:'K',s:0,f:'smile',t:['Я всё вижу','Hammasini ko‘ryapman']},
  {w:'Q',s:1,f:'shine',t:['Ну-ну 💅','Xo‘sh-xo‘sh 💅']},
  {w:'J',s:2,f:'grin',t:['Хе-хе, мои!','He-he, meniki!']},
  {w:'K',s:1,f:'cry',t:['Верните сундук!','Sandig‘imni qaytaring!']},
  {w:'Q',s:3,f:'shock',t:['Как?!','Qanaqasiga?!']},
  {w:'J',s:0,f:'cool',t:['Изи','Oson']},
  {w:'Q',s:2,f:'cry',t:['Я всё запомню…','Hammasini eslab qolaman…']},
  {w:'K',s:3,f:'cool',t:['Король игры','O‘yin qiroli']},
];
const COMMENTS={
  no:[['Мимо кассы!','Bo‘lmadi!'],['Почти!','Sal qoldi!'],['Холодно ❄','Sovuq ❄'],['Не угадал(а) 🙈','Topolmadi 🙈'],['В следующий раз!','Keyingi safar!']],
  take:[['Есть! 🎉','Bor! 🎉'],['Точно в цель 🎯','Aynan nishonga 🎯'],['Вот это чутьё!','Mana bu sezgi!']],
  big:[['Ограбление века 💰','Asr o‘g‘irligi 💰'],['Забрал(а) всё подчистую!','Hammasini supurib oldi!']],
  miss3:[['Может, сменить тактику? 😅','Taktikani almashtirsa-chi? 😅'],['Не твой день…','Bugun sening kuning emas…']],
  chest:[['Сундук открыт!','Sandiq ochildi!'],['Богатеем! 💰','Boyiyapmiz! 💰'],['Ещё один в копилку','Yana bittasi xazinaga']],
};
const ACH={
  snipe:['🎯',['Снайпер','Snayper'],['угадал(а) с первого вопроса хода','yurishning birinchi savolidan topdi']],
  luck:['🍀',['Везунчик','Omadli'],['сундук сразу после добора','kartani olib, darhol sandiq yig‘di']],
  wall:['🧊',['Ледяная стена','Muz devor'],['спрашивали 5+ раз — не отдал(а) ни карты','5+ marta so‘rashdi — bitta ham karta bermadi']],
  fire:['🔥',['В ударе','Zo‘r formada'],['3 удачи подряд','ketma-ket 3 omad']],
  rich:['💰',['Магнат','Magnat'],['3 сундука и больше','3 va undan ko‘p sandiq']],
};
// Стикеры в ряду под рукой (номера из STICKERS) и эмодзи для вкладки 💬
const QUICK_STICKERS=[0,4,1,2,5];
const EMOJIS=['😂','😱','👏','🤔','🔥','😭','❤️','😎'];
let LANG='ru';
const L=pair=>Array.isArray(pair)?(pair[LANG==='uz'?1:0]||pair[0]):'';
/* ===================================================================== */

/* =====================================================================
   ИНТЕРФЕЙС — [русский, o‘zbekcha]. {0}, {1} — подстановки (имена, числа).
   ===================================================================== */
const UI={
  // главная
  tagline:['Играйте в сундучки без колоды','Sunduchkini kartasiz o‘ynang'],
  home_sub:['Один создаёт комнату, остальные входят по коду. У каждого своя рука, карты передаются в одно касание.','Bittasi xona ochadi, qolganlar kod orqali kiradi. Har kimning o‘z kartalari bor, kartalar bir bosishda o‘tadi.'],
  your_name:['Твоё имя','Isming'], name_ph:['Например, Камола','Masalan, Kamola'],
  create:['Создать комнату','Xona ochish'], or_join:['или войти в комнату друга','yoki do‘stingning xonasiga kir'], or_create:['или создать свою комнату','yoki o‘z xonangni och'],
  join:['Войти','Kirish'], join_room:['Войти в комнату','Xonaga kirish'], code_ph:['КОД','KOD'], resume:['Вернуться в комнату {0}','{0} xonasiga qaytish'],
  need_name1:['Сначала напиши своё имя','Avval ismingni yoz'], need_code:['Введи код комнаты','Xona kodini kirit'],
  net_fail:['Не удалось загрузить сетевой модуль. Проверь интернет и обнови страницу.','Tarmoq moduli yuklanmadi. Internetni tekshirib, sahifani yangila.'],
  rules_t:['Правила коротко','Qisqacha qoidalar'], rules:['Правила','Qoidalar'],
  r1:['Все карты раздаются поровну, остаток лежит открыто. Если у тебя 3 карты одного достоинства, а четвёртая открыта — она сама переходит к тебе.','Barcha kartalar teng tarqatiladi, qolgani ochiq turadi. Senda bir xil 3 ta karta bo‘lsa va to‘rtinchisi ochiq bo‘lsa — u o‘zi senga o‘tadi.'],
  r2:['В свой ход спрашиваешь любого игрока о любом достоинстве: «У тебя есть короли?»','Navbating kelganda istalgan o‘yinchidan istalgan kartani so‘raysan: «Senda qirollar bormi?»'],
  r3:['Если есть — угадываешь, сколько их, потом масти. Угадал всё — забираешь карты и ходишь снова. Ошибся — ход переходит дальше.','Bo‘lsa — nechta ekanini, keyin mastlarini topasan. Hammasini topsang — kartalarni olib, yana yurasan. Xato qilsang — navbat keyingisiga o‘tadi.'],
  r4:['Четыре карты одного достоинства — сундучок, он выкладывается сам.','Bir xil to‘rtta karta — sandiq, u o‘zi yig‘iladi.'],
  r5:['Карты кончились — ты всё равно ходишь и спрашиваешь других. Игра заканчивается, когда все карты в сундучках.','Kartalar tugasa ham yurasan va boshqalardan so‘raysan. Hamma kartalar sandiqqa tushganda o‘yin tugaydi.'],
  r6:['Побеждает тот, у кого больше сундучков. Мало игроков — добавь ботов (онлайн).','Eng ko‘p sandiq yig‘gan g‘olib. O‘yinchi kam bo‘lsa — bot qo‘sh (onlayn).'],
  // комната
  room_code:['Код комнаты','Xona kodi'], invite_tg:['Пригласить в Telegram','Telegramda chaqirish'], copy_link:['Скопировать ссылку','Havolani nusxalash'],
  players_n:['Игроки: {0} из {1}','O‘yinchilar: {0} / {1}'], kick_hint:['Нажми ✕ у имени, чтобы удалить игрока.','O‘yinchini chiqarish uchun ismi yonidagi ✕ ni bos.'],
  kick_q:['Удалить?','Chiqarilsinmi?'], add_bot:['+ Бот','+ Bot'],
  bots_off:['Боты играют только онлайн.','Botlar faqat onlayn o‘ynaydi.'], bots_n:['Ботов: {0} из 5','Botlar: {0} / 5'], bots_hint:['Мало игроков? Добавь бота.','O‘yinchi kammi? Bot qo‘sh.'],
  format:['Формат','Format'], table:['Стол','Stol'], online:['Онлайн','Onlayn'], offline:['Оффлайн','Oflayn'],
  mode_on:['Вопросы и ответы — в приложении.','Savol-javoblar ilovada.'], mode_off:['Спрашиваете вслух, карты отдаёте кнопкой.','Ovoz chiqarib so‘raysiz, kartalarni tugma bilan berasiz.'],
  th_violet:['Классика','Klassik'], th_felt:['Сукно','Movut'], th_winter:['Новый год','Yangi yil'],
  deck1:['Колода 52 карты','52 talik koloda'], deckN:['{0} колоды по 52','{0} ta 52 talik koloda'], deck_each:['{0} · каждому по {1}','{0} · har kimga {1} tadan'], deck_open:[', открытыми {0}',', ochiq: {0}'],
  start:['Раздать карты','Kartalarni tarqatish'], remove_bots:['Убери ботов для оффлайна','Oflayn uchun botlarni olib tashla'], need2:['Нужно хотя бы 2 игрока','Kamida 2 o‘yinchi kerak'],
  host_note:['Игра живёт на твоём телефоне — не закрывай её.','O‘yin sening telefoningda — uni yopma.'],
  wait_host:['Ждём, пока создатель раздаст карты…','Xona egasi kartalarni tarqatishini kutyapmiz…'], connecting_room:['Подключаюсь к комнате…','Xonaga ulanyapman…'],
  leave:['Выйти из комнаты','Xonadan chiqish'],
  // игра
  your_turn:['Твой ход','Sening navbating'], your_turn_x:['Твой ход!','Sening navbating!'], tap_player_s:['нажми на игрока','o‘yinchini bos'], tap_player:['нажми на игрока, чтобы спросить','so‘rash uchun o‘yinchini bos'],
  turn_of:['Ходит {0}','Navbat: {0}'], asks:['{0} спрашивает {1}','{0} → {1}'], waiting_ans:['ждём ответа','javob kutilmoqda'], yes_next:['ответ «да» — вопрос {0} из 3','javob «ha» — {0}/3-savol'],
  you:[' (ты)',' (sen)'], chests_n:['сундучков {0}','sandiq: {0}'], my_chests:['Мои сундучки:','Sandiqlarim:'], opened:['Открыто:','Ochiq:'],
  empty_hand:['Карт нет — но ты всё равно ходишь и можешь спрашивать других','Karta yo‘q — lekin baribir yurasan va boshqalardan so‘ray olasan'],
  give:['Отдать','Berish'], give_n:['Отдать ({0})','Berish ({0})'], next:['Следующий ход','Keyingi yurish'], draw:['Взять из колоды','Kolodadan olish'], deck_empty:['Колода пуста','Koloda bo‘sh'],
  ask:['Спросить','So‘rash'], asking:['Идёт вопрос…','Savol ketyapti…'], ask_n:['Спросить ({0}/{1})','So‘rash ({0}/{1})'],
  deck_n:['Колода · {0}','Koloda · {0}'], deck_hint:['{0} карт в закрытой колоде. Ошибся — берёшь одну.','Yopiq kolodada {0} ta karta. Xato qilsang — bittasini olasan.'],
  history:['История ▾','Tarix ▾'], collapse:['Свернуть ▴','Yig‘ish ▴'], fmin:['Свернуть ▾','Yig‘ish ▾'],
  cancel_q:['Отменить вопрос','Savolni bekor qilish'], show_big:['Показывать вопросы крупно','Savollarni katta ko‘rsatish'], card_back_a:['карта рубашкой вверх','yopiq karta'],
  you_have:['У тебя:','Senda:'], you_none:['У тебя таких нет','Senda bunaqasi yo‘q'],
  q1_title:['Вопрос 1 из 3 для {0}','{0} uchun 1/3-savol'], q1_p:['Какое достоинство спросить?','Qaysi kartani so‘raysan?'], q1_hint:['Золотым — то, что есть у тебя, под ними твои масти.','Oltin rangda — sendagi kartalar, ostida mastlaring.'],
  q2_title:['{0}: «да»! Вопрос 2 из 3','{0}: «ha»! 2/3-savol'], q2_p:['Сколько у него {0}?','Unda nechta {0}?'],
  q3_title:['Снова «да»! Вопрос 3 из 3','Yana «ha»! 3/3-savol'], q3_p:['Выбери масти: ровно {0} шт.','Mastlarni tanla: aynan {0} ta'],
  reset:['Сбросить выбор','Tanlovni tozalash'], who:['Кого спросить?','Kimdan so‘raysan?'], cards_n:['{0} карт','{0} ta karta'],
  back:['Назад','Orqaga'], back_q:['Вернуться к вопросу ▴','Savolga qaytish ▴'], peek:['👀 Посмотреть руку','👀 Kartalarimni ko‘rish'],
  asks_step:['{0} спрашивает · вопрос {1} из 3','{0} so‘rayapti · {1}/3-savol'], ans_hint:['Посмотри на свои карты (подсвечены зелёным). Через 30 секунд приложение ответит за тебя.','Kartalaringga qara (yashil rangda). 30 soniyadan keyin ilova sen uchun javob beradi.'],
  yes:['Да','Ha'], no:['Нет','Yo‘q'], YES:['ДА!','HA!'], NO:['НЕТ','YO‘Q'], q_step:['вопрос {0} из 3','{0}/3-savol'],
  x_draw:['{0} берёт карту из колоды. ','{0} kolodadan karta oladi. '], x_next:['Ход переходит к {0}','Navbat: {0}'], x_take:['{0} забирает {1}','{0} oladi: {1}'],
  // окна
  give_to:['Кому отдать {0}?','{0} kimga berasan?'], give_hint:['Карты сразу появятся у выбранного игрока.','Kartalar tanlangan o‘yinchiga darhol o‘tadi.'], nobody:['В комнате больше никого нет','Xonada boshqa hech kim yo‘q'],
  cancel:['Отмена','Bekor qilish'], close:['Закрыть','Yopish'], save:['Сохранить','Saqlash'],
  profile:['Мой профиль','Mening profilim'], name:['Имя','Ism'], language:['Язык','Til'], card_back:['Рубашка карт','Karta orqasi'], pick_avatar:['Выбери аватар:','Avatar tanla:'],
  tg_photo:['Фото из Telegram','Telegram rasmi'], upload:['Загрузить фото','Rasm yuklash'],
  b_chest:['Сундук','Sandiq'], b_ikat:['Атлас','Atlas'], b_stars:['Ночь','Tun'],
  tg_photo_sel:['Выбрано фото из Telegram','Telegram rasmi tanlandi'], photo_ok:['Фото загружено','Rasm yuklandi'], photo_bad:['Не удалось открыть картинку','Rasmni ochib bo‘lmadi'], need_name:['Напиши имя','Ismingni yoz'],
  close_room_q:['Закрыть комнату?','Xonani yopasanmi?'], close_room_p:['Игра хранится на твоём телефоне. Если выйдешь, она закончится для всех.','O‘yin sening telefoningda. Chiqsang, hamma uchun tugaydi.'],
  close_yes:['Да, закрыть комнату','Ha, xonani yopish'], stay:['Остаться','Qolish'],
  menu:['Меню','Menyu'],
  mi_copy:['🔗 Ссылка','🔗 Havola'], mi_pass:['⏭ Передать ход','⏭ Navbatni berish'], mi_rules:['📖 Правила','📖 Qoidalar'], mi_prof:['👤 Профиль','👤 Profil'],
  mi_new:['🔄 Новая партия','🔄 Yangi o‘yin'], mi_leave:['🚪 Выйти','🚪 Chiqish'], mi_q_off:['🔕 Тихий режим','🔕 Jim rejim'], mi_q_on:['🔔 Показать чат','🔔 Chatni ko‘rsatish'],
  mi_auto_on:['🤖 Автоответы: вкл','🤖 Avto-javob: yoqiq'], mi_auto_off:['🤖 Автоответы: выкл','🤖 Avto-javob: o‘chiq'], m_copy:['Скопировать ссылку на комнату','Xona havolasini nusxalash'], m_pass:['Передать ход следующему','Navbatni keyingisiga berish'],
  m_prof:['Мой профиль: имя и аватар','Profil: ism va avatar'], m_new:['Новая партия','Yangi o‘yin'],
  ans_auto:['Ответы: автоматически → пусть отвечают сами','Javoblar: avtomatik → o‘yinchilar o‘zi javob bersin'], ans_manual:['Ответы: отвечают сами → сделать автоматически','Javoblar: o‘yinchilar o‘zi → avtomatik qilish'],
  m_quiet_off:['🔕 Тихий режим — спрятать чат','🔕 Jim rejim — chatni yashirish'], m_quiet_on:['🔔 Снова показывать чат','🔔 Chatni yana ko‘rsatish'], quiet_on_t:['Тихий режим: чужие фразы и стикеры спрятаны','Jim rejim: boshqalarning iboralari va stikerlari yashirildi'],
  menu_info:['Комната {0} · игроков: {1} · по {2} карт','Xona {0} · o‘yinchilar: {1} · {2} tadan karta'],
  tabs_s:['Стикеры','Stikerlar'], tabs_p:['Фразы','Iboralar'], tabs_e:['Эмодзи','Emoji'],
  pause_t:['Связь с комнатой прервалась','Xona bilan aloqa uzildi'], pause_s:['Скорее всего, создатель свернул игру. Всё продолжится, как только он вернётся.','Ehtimol, xona egasi o‘yinni yig‘ib qo‘ydi. U qaytishi bilan hammasi davom etadi.'],
  tips_t:['Как играть','Qanday o‘ynaladi'], tip1:['Нажми на игрока вверху и задай вопрос: какое достоинство, сколько, какие масти.','Tepadagi o‘yinchini bos va savol ber: qaysi karta, nechta, qaysi mastlar.'],
  tip2:['Угадал все три — забираешь карты и ходишь снова. Четыре одинаковые — сундучок.','Uchalasini topsang — kartalarni olib, yana yurasan. To‘rtta bir xil — sandiq.'],
  tip3:['Стикеры — в ряду над кнопкой, фразы и эмодзи — в 💬, правила — в меню ☰.','Stikerlar — tugma ustidagi qatorda, iboralar va emoji — 💬 da, qoidalar — ☰ menyuda.'], tips_ok:['Понятно!','Tushunarli!'],
  // уведомления и связь
  copied:['Ссылка скопирована','Havola nusxalandi'], invite_txt:['Заходи играть в Сундучки! Комната {0}','Sunduchki o‘ynashga kel! Xona {0}'],
  no_conn:['Нет связи с комнатой…','Xona bilan aloqa yo‘q…'], net_reconn:['Переподключаюсь…','Qayta ulanyapman…'], net_restore:['Восстанавливаю комнату…','Xonani tiklayapman…'],
  net_creating:['Создаю комнату…','Xona ochilyapti…'], net_open:['Комната открыта','Xona ochiq'], net_retry:['Нет интернета, пробую снова…','Internet yo‘q, qayta urinyapman…'],
  net_connecting:['Подключаюсь…','Ulanyapman…'], room_nf:['Комната {0} не найдена. Проверь код или попроси создателя открыть игру.','{0} xonasi topilmadi. Kodni tekshir yoki xona egasidan o‘yinni ochishni so‘ra.'],
  net_search:['Ищу комнату…','Xonani qidiryapman…'], net_wait_host:['Ждём создателя комнаты…','Xona egasini kutyapmiz…'], net_noinet:['Нет интернета','Internet yo‘q'],
  net_in:['В комнате','Xonada'], net_lost:['Связь потеряна, переподключаюсь…','Aloqa uzildi, qayta ulanyapman…'],
  closed_room:['Создатель закрыл комнату. Игра окончена.','Xona egasi xonani yopdi. O‘yin tugadi.'], from_deck:['Из колоды: {0}','Kolodadan: {0}'], gave_you:['{0} отдаёт тебе: {1}','{0} senga berdi: {1}'],
  err_full:['В комнате уже {0} игроков','Xonada allaqachon {0} o‘yinchi bor'], err_kicked:['Создатель комнаты удалил тебя из игры.','Xona egasi seni o‘yindan chiqardi.'], warn_check:['Проверь свои карты ещё раз 🙂','Kartalaringni yana bir tekshir 🙂'],
  sub_banner:['🤖 Вместо игрока играет бот: {0}','🤖 {0} o‘rniga bot o‘ynaydi'], streak:['🔥 {0} в ударе! {1} подряд','🔥 {0} zo‘r formada! Ketma-ket {1}'],
  off_skip:['📵 {0} не в сети, ход дальше','📵 {0} tarmoqda yo‘q, navbat keyingisiga'], time_up:['⏰ {0}: время вышло','⏰ {0}: vaqt tugadi'],
  chest_got:['собирает сундучок: {0}!','sandiq yig‘di: {0}!'],
  // итоги
  game_over:['Игра окончена!','O‘yin tugadi!'], again:['Сыграть ещё раз','Yana o‘ynash'], achs:['Ачивки','Yutuqlar'],
  nom_best:['Самый меткий','Eng mergan'], nom_best_d:['угадал(а) {0} раз','{0} marta topdi'], nom_loser:['Главный неудачник','Eng omadsiz'], nom_loser_d:['промахов: {0}','xatolar: {0}'],
  nom_gen:['Самый щедрый','Eng saxiy'], nom_gen_d:['отдал(а) карт: {0}','bergan kartalari: {0}'],
  // история ходов
  L_open:['{0} берёт из открытых: {1}','{0} ochiq kartalardan oladi: {1}'], L_chest:['{0} собирает сундучок: {1}!','{0} sandiq yig‘di: {1}!'],
  L_dealt:['Карты розданы. Первым ходит {0}','Kartalar tarqatildi. Birinchi bo‘lib {0} yuradi'], L_draw:['{0} берёт карту из колоды','{0} kolodadan karta oladi'],
  L_draw_e:['{0} берёт карту из колоды (кончились карты)','{0} kolodadan karta oladi (kartalari tugadi)'],
  L_no:['{0}: нет','{0}: yo‘q'], L_yes:['{0}: да','{0}: ha'], L_take:['{0}: да! {1} забирает {2}','{0}: ha! {1} oladi: {2}'], L_next:['Ход переходит к {0}','Navbat: {0}'],
  L_rename:['{0} теперь {1}','{0} endi {1}'], L_back:['{0} возвращается в игру — бот отдаёт место','{0} o‘yinga qaytdi — bot joyini bo‘shatdi'], L_join:['{0} присоединяется к игре','{0} o‘yinga qo‘shildi'],
  L_give:['{0} → {1}: {2}','{0} → {1}: {2}'], L_ask:['{0} спрашивает {1}: {2}','{0} → {1}: {2}'], L_askn:['{0}: {1}','{0}: {1}'], L_cancel:['Вопрос отменён','Savol bekor qilindi'],
  L_auto:['Создатель включил автоответы','Xona egasi avtomatik javoblarni yoqdi'], L_manual:['Теперь игроки отвечают сами','Endi o‘yinchilar o‘zi javob beradi'],
  L_kicked:['{0} удалён(а) из игры','{0} o‘yindan chiqarildi'], L_left:['{0} выходит','{0} chiqib ketdi'], L_left_off:['{0} выходит — карты ушли в открытые','{0} chiqdi — kartalari ochiqqa o‘tdi'],
  L_sub_off:['{0}: бот играет вместо отключившегося игрока','{0}: uzilgan o‘yinchi o‘rniga bot o‘ynaydi'], L_sub_left:['{0}: игрок вышел — дальше играет бот','{0}: o‘yinchi chiqdi — bot davom ettiradi'],
  L_sub_min:['{0}: не в сети больше минуты — играет бот','{0}: bir daqiqadan ko‘p tarmoqda yo‘q — bot o‘ynaydi'],
  L_offskip:['📵 {0} не в сети — ход переходит к {1}','📵 {0} tarmoqda yo‘q — navbat: {1}'], L_timeout:['⏰ {0} не успел(а). Ход переходит к {1}','⏰ {0} ulgurmadi. Navbat: {1}'],
};
function t(k,...a){const p=UI[k];const s=p?(p[LANG==='uz'?1:0]||p[0]):k;return s.replace(/\{(\d)\}/g,(_,i)=>a[i]!==undefined?a[i]:'')}
function logText(e){if(typeof e==='string')return e;if(!e||!e.k)return '';return t(e.k,...(e.a||[]).map(x=>x&&typeof x==='object'&&x.q?qTextL(x.q,V?V.st.deck:52):x))}
const RULE_KEYS=['r1','r2','r3','r4','r5','r6'];
function applyLang(){document.documentElement.lang=LANG;
  document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=t(e.dataset.t)});
  document.querySelectorAll('[data-tp]').forEach(e=>{e.placeholder=t(e.dataset.tp)});
  document.querySelectorAll('[data-ta]').forEach(e=>{e.setAttribute('aria-label',t(e.dataset.ta))});
  document.querySelectorAll('.rulelist').forEach(o=>{o.innerHTML=RULE_KEYS.map(k=>`<li>${esc(t(k))}</li>`).join('')});
  const lb=document.getElementById('langBtn');if(lb)lb.textContent=LANG==='uz'?'RU':'UZ'}
