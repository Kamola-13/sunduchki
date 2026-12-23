// Сундучки — маленький сервер для бота @sunduchki_s21_bot (Cloudflare Worker).
// Что делает:
//  • Inline-режим: в любом чате пишешь @sunduchki_s21_bot КОД  → карточка «Новая партия» с кнопкой «Играть».
//    Игра сама вызывает этот режим кнопкой «Пригласить в Telegram».
//  • Команды /start и /play (в личке и в группах) → сообщение с кнопкой «Играть».
// Секреты (задаются в настройках Worker, НЕ в коде): BOT_TOKEN, HOOK_SECRET.

const APP = 'https://t.me/sunduchki_s21_bot/sunduchki';

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    // Один раз открыть в браузере: https://<твой-worker>.workers.dev/setup
    if (req.method === 'GET' && url.pathname === '/setup') {
      const r = await tg(env, 'setWebhook', {
        url: url.origin + '/hook',
        secret_token: env.HOOK_SECRET,
        allowed_updates: ['inline_query', 'message'],
      });
      return json(r);
    }

    if (req.method === 'POST' && url.pathname === '/hook') {
      if (req.headers.get('X-Telegram-Bot-Api-Secret-Token') !== env.HOOK_SECRET) {
        return new Response('forbidden', { status: 403 });
      }
      const u = await req.json();
      try {
        if (u.inline_query) await onInline(env, u.inline_query);
        else if (u.message) await onMessage(env, u.message);
      } catch (e) { /* не роняем webhook */ }
      return new Response('ok');
    }

    return new Response('Сундучки: бот работает 🎁');
  },
};

function cleanCode(s) {
  return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
}

function playButton(code) {
  return { inline_keyboard: [[{ text: '🃏 Играть', url: code ? `${APP}?startapp=${code}` : APP }]] };
}

async function onInline(env, q) {
  const code = cleanCode(q.query);
  const name = (q.from && q.from.first_name) || 'Игрок';
  const results = [];
  if (code.length >= 4) {
    results.push({
      type: 'article',
      id: 'room-' + code,
      title: `Позвать в комнату ${code}`,
      description: 'Карточка с кнопкой «Играть» — друзья сразу попадут в твою комнату',
      input_message_content: {
        message_text: `🎁 Новая партия в Сундучки!\nСоздатель: ${name}\nКомната: ${code}\n\nЖмите «Играть», чтобы войти.`,
      },
      reply_markup: playButton(code),
    });
  }
  results.push({
    type: 'article',
    id: 'open',
    title: 'Сыграть в Сундучки',
    description: 'Кнопка, чтобы открыть игру и создать комнату',
    input_message_content: {
      message_text: '🎁 Сыграем в Сундучки?\nЖмите «Играть», создайте комнату и позовите друзей.',
    },
    reply_markup: playButton(''),
  });
  await tg(env, 'answerInlineQuery', { inline_query_id: q.id, results, cache_time: 0, is_personal: true });
}

async function onMessage(env, m) {
  const text = (m.text || '').trim();
  if (!/^\/(start|play|help)(@\w+)?(\s|$)/i.test(text)) return;
  const arg = cleanCode(text.split(/\s+/)[1]);
  await tg(env, 'sendMessage', {
    chat_id: m.chat.id,
    text: arg.length >= 4
      ? `🎁 Комната ${arg}. Жмите «Играть», чтобы войти.`
      : '🎁 Сундучки — карточная игра для компании.\nЖмите «Играть», создайте комнату и позовите друзей кнопкой «Пригласить в Telegram».',
    reply_markup: playButton(arg.length >= 4 ? arg : ''),
  });
}

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  return r.json();
}

function json(o) {
  return new Response(JSON.stringify(o, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
