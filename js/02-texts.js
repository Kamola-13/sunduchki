/* Тексты игры на русском и узбекском: фразы, стикеры, комментарии, ачивки */
/* =====================================================================
   ТЕКСТЫ ИГРЫ — [русский, o‘zbekcha]. Свои фразы добавляй в конец PHRASES.
   ===================================================================== */
const PHRASES=[
  ['Ну давай, давай 😏','Qani, qani 😏'],
  ['Отдавай мои карты!','Kartalarimni ber!'],
  ['Я так и знал(а)','Bilgandim!'],
  ['Блефую? 🤫','Aldayapmanmi? 🤫'],
  ['Это была ловушка','Bu tuzoq edi'],
  ['Не моя игра 😭','Bugun omadim yo‘q 😭'],
  ['Ой! 😱','Voy! 😱'],
  ['Огонь! 🔥','Zo‘r! 🔥'],
  ['Думаю… 🤔','O‘ylayapman… 🤔'],
  ['Быстрее! ⏰','Tezroq! ⏰'],
  ['Спасибо за карты 😇','Kartalar uchun rahmat 😇'],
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
const QUICK_STICKERS=[0,4,2,3,5];
const EMOJIS=['😂','😱','👏','🤔','🔥','😭','❤️','😎'];
let LANG='ru';
const L=pair=>Array.isArray(pair)?(pair[LANG==='uz'?1:0]||pair[0]):'';
/* ===================================================================== */
