/**
 * Бот Human Dog Swap (@hd_swap_bot) на Cloudflare Workers.
 * Кнопки под полем ввода: Каталог (Mini App), Как это работает, О нас, Помощь, смена языка.
 *
 * Деплой: Cloudflare Workers Builds собирает воркер hd-swap-bot из этого репозитория
 * при каждом изменении папки bot/ или wrangler.toml.
 * Секрет BOT_TOKEN задаётся в Cloudflare: Settings → Variables and Secrets.
 * После первого деплоя открыть https://hd-swap-bot.elizaveta-kutlunina.workers.dev/setup
 */

const CATALOG_URL = 'https://elizavetakutlunina-lab.github.io/human-dog-swap/';
const VERA = 'on4igh';
const SUPPORT = 'e_kutlunina';
const MAP_URL = 'https://maps.app.goo.gl/nfUF4CcqeZQHoQ6W6';
// Картинка к приветствию. Чтобы заменить: положить другой файл в assets/start.jpg в репозитории.
const START_PHOTO = 'https://elizavetakutlunina-lab.github.io/human-dog-swap/assets/start.jpg';
const ADDRESS = {
  ru: 'Тбилиси, проспект Ильи Чавчавадзе, 5, груминг-салон Tootsie groom',
  en: 'Tbilisi, 5 Ilia Chavchavadze Avenue, Tootsie groom salon'
};
const IG_URL = 'https://instagram.com/humandog_ge';

const DESCRIPTION = {
  ru: 'Собачий своп Human Dog в Тбилиси. Одежда, амуниция и вещи для груминга, которые можно забрать за донат. Все донаты идут собакам на кураторстве.\n\nЖми «Старт», чтобы открыть каталог.',
  en: "Human Dog's dog swap in Tbilisi. Clothes, walking gear and grooming items you can take for a donation. All donations go to dogs in our care.\n\nTap Start to open the catalog."
};
const SHORT_DESCRIPTION = {
  ru: 'Собачий своп в Тбилиси: вещи для собак за донат. Донаты идут собакам на кураторстве.',
  en: 'Dog swap in Tbilisi: dog things for a donation. Donations go to dogs in our care.'
};

const T = {
  ru: {
    btn: { catalog: 'Каталог', how: 'Как это работает', about: 'О нас', help: 'Помощь', lang: 'English' },
    start: [
      'Привет! Мы собачий своп Human Dog.',
      '',
      'Если ты и твой песель живёте в Тбилиси, посмотри, что у нас есть: одежда, амуниция для прогулок и вещи для груминга. Всё можно забрать за донат.',
      'А если у тебя есть ненужные собачьи вещи, мы с радостью их примем.',
      '',
      `📍 <a href="${MAP_URL}">${ADDRESS.ru}</a>`,
      `Перед визитом напиши Вере @${VERA}.`,
      '',
      'Каталог и всё остальное ищи в кнопках внизу.'
    ].join('\n'),
    how: [
      '<b>КАК ЭТО РАБОТАЕТ</b>',
      '',
      `📍 <b>Где мы:</b> <a href="${MAP_URL}">${ADDRESS.ru}</a>`,
      'Забрать вещи можно только на точке, доставки нет.',
      '',
      '<b>Как забрать вещь</b>',
      '1. Выбери вещь в каталоге и запомни её номер.',
      `2. <b>Перед визитом обязательно напиши Вере @${VERA}.</b> Вера — грумер и волонтёр, который выдаёт вещи. Она может быть занята с собакой-клиентом и не сможет тебя встретить.`,
      '3. Приходи по адресу выше, это самый центр Тбилиси. Здесь рады собакам. Если берёшь одежду, лучше приходи вместе с собакой и примерь вещь на месте.',
      '4. Оставь донат.',
      '',
      '<b>Сколько донатить</b>',
      'Фиксированных цен нет, и мы не ограничиваем, сколько вещей можно взять. Полагаемся на твою честность: оставь сумму, которую считаешь справедливой.',
      'Если у тебя волонтёрская собака на кураторстве или собака с улицы, вещи можно взять бесплатно или за минимальный донат.',
      '',
      '<b>Как задонатить</b>',
      '• наличными, любой купюрой, в бокс для донатов;',
      '• переводом на карту Human Dog по QR-коду, он есть на точке.',
      'Хочешь помочь конкретной собаке? Напиши её имя в комментарии к переводу.',
      '',
      '<b>Нет нужной вещи?</b>',
      `Послеоперационных воротников, конусов и похожих вещей может не быть ни в каталоге, ни на стеллаже. Про наличие спроси у Веры @${VERA}.`,
      '',
      '<b>Как принести вещи</b>',
      'Мы с радостью примем собачьи вещи. Если хочется, можно взять что-то взамен или просто порадоваться, что вещь кому-то пригодится.',
      '• Больше всего нужны одежда, амуниция для прогулок и вещи для груминга.',
      '• Приноси только чистые вещи в хорошем состоянии.',
      '• Если вещами пользовалась собака, которая болела тяжёлой вирусной инфекцией, обработай их перед тем, как отдать.',
      '• Не клади вещи на стеллаж, передай их Вере, чтобы она их приняла.',
      '• Если хочешь отдать что-то крупное (лежанку, стойку для мисок) или вещь, которой ещё нет в каталоге (например, миски), сначала напиши Вере.'
    ].join('\n'),
    howButtons: [[{ text: 'Написать Вере', url: `https://t.me/${VERA}` }, { text: 'Открыть на карте', url: MAP_URL }]],
    about: [
      '<b>О НАС</b>',
      '',
      'Human Dog — команда волонтёров и медиа о собаках в Тбилиси.',
      '',
      '<b>Мы не приют</b>',
      'Мы не можем забрать за тебя собаку с улицы, лечить её или где-то разместить. Но мы всегда готовы:',
      '• <b>поделиться опытом:</b> как найти передержку, в какую клинику обратиться, как увезти собаку в другую страну и не только;',
      '• <b>помочь с пристройством.</b> Если ты куратор собаки, заполни анкету (она в хайлайтсе FAQ в нашем Instagram), и мы сделаем пост. Или просто отметь нас в сторис о поиске передержки или дома, мы поделимся;',
      '• <b>поддержать сборы:</b> рассказываем о сборах на собак, которые на кураторстве у волонтёров.',
      '',
      '<b>Human Dog Swap</b>',
      'Наш проект, чтобы собачьи вещи не лежали без дела, а дальше служили другим собакам и их людям. Все донаты со свопа идут на сборы для собак на нашем кураторстве. Если по нашим собакам всё закрыто, передаём деньги другим волонтёрам: например, так мы помогли щенкам из Гори.'
    ].join('\n'),
    aboutButtons: [[{ text: 'Instagram @humandog_ge', url: IG_URL }]],
    help: [
      '<b>ПОМОЩЬ</b>',
      '',
      `Вопросы про вещи, наличие и визит: Вера @${VERA}.`,
      `Если что-то не работает в каталоге или боте, или есть идея, как сделать удобнее: @${SUPPORT}.`
    ].join('\n'),
    helpButtons: [[{ text: 'Написать Вере', url: `https://t.me/${VERA}` }], [{ text: 'Сообщить о проблеме', url: `https://t.me/${SUPPORT}` }]],
    unknown: 'Выбери раздел кнопками внизу.'
  },
  en: {
    btn: { catalog: 'Catalog', how: 'How it works', about: 'About us', help: 'Help', lang: 'Русский' },
    start: [
      "Hi! We're the Human Dog dog swap.",
      '',
      'If you and your pup live in Tbilisi, check out what we have: clothes, walking gear and grooming items. You can take anything for a donation.',
      "And if you have dog things you no longer need, we'll gladly take them.",
      '',
      `📍 <a href="${MAP_URL}">${ADDRESS.en}</a>`,
      `Message Vera @${VERA} before you come.`,
      '',
      'The catalog and everything else are in the buttons below.'
    ].join('\n'),
    how: [
      '<b>HOW IT WORKS</b>',
      '',
      `📍 <b>Where we are:</b> <a href="${MAP_URL}">${ADDRESS.en}</a>`,
      'Items can only be picked up at the spot, there is no delivery.',
      '',
      '<b>How to get an item</b>',
      '1. Pick an item in the catalog and note its number.',
      `2. <b>Be sure to message Vera @${VERA} before you come.</b> Vera is a groomer and the volunteer who hands out items. She may be busy with a dog client and unable to meet you.`,
      "3. Come to the address above, it's the very center of Tbilisi. Dogs are welcome. If you're taking clothes, it's best to bring your dog and try them on.",
      '4. Leave a donation.',
      '',
      '<b>How much to donate</b>',
      "There are no fixed prices, and we don't limit how many items you take. We rely on your honesty: leave the amount you think is fair.",
      'If you have a volunteer dog in your care or picked up a dog from the street, you can take items for free or for a minimal donation.',
      '',
      '<b>How to donate</b>',
      '• cash, any banknote, into the donation box;',
      '• bank transfer to the Human Dog card via the QR code at the spot.',
      'Want to help a specific dog? Put its name in the transfer comment.',
      '',
      "<b>Can't find what you need?</b>",
      `Post-surgery collars, cones and similar items may not be in the catalog or on the shelf. Ask Vera @${VERA} whether they're available.`,
      '',
      '<b>How to bring items</b>',
      "We're happy to take dog things. If you like, you can take something in return, or just be glad the item will be useful to someone.",
      '• We need clothes, walking gear and grooming items the most.',
      '• Bring only clean items in good condition.',
      '• If the items were used by a dog that had a serious viral infection, disinfect them before giving them away.',
      "• Don't put items on the shelf yourself; hand them to Vera so she can accept them.",
      '• If you want to give something large (a dog bed, a bowl stand) or something not yet in the catalog (like bowls), message Vera first.'
    ].join('\n'),
    howButtons: [[{ text: 'Message Vera', url: `https://t.me/${VERA}` }, { text: 'Open in Maps', url: MAP_URL }]],
    about: [
      '<b>ABOUT US</b>',
      '',
      'Human Dog is a volunteer team and media about dogs in Tbilisi.',
      '',
      "<b>We're not a shelter</b>",
      "We can't take a street dog off your hands, treat it or house it. But we're always ready to:",
      '• <b>share experience:</b> how to find a foster home, which vet clinic to go to, how to take a dog to another country, and more;',
      "• <b>help with rehoming.</b> If you're a dog's curator, fill in the form (it's in the FAQ highlights on our Instagram) and we'll make a post. Or just tag us in your stories about looking for a foster or a home, and we'll share it;",
      "• <b>support fundraisers:</b> we spread the word about fundraisers for dogs in volunteers' care.",
      '',
      '<b>Human Dog Swap</b>',
      "Our project so dog things don't sit around unused but keep serving other dogs and their people. All swap donations go to fundraisers for dogs in our care. If ours are fully covered, we pass the money on to other volunteers: that's how we helped puppies from Gori."
    ].join('\n'),
    aboutButtons: [[{ text: 'Instagram @humandog_ge', url: IG_URL }]],
    help: [
      '<b>HELP</b>',
      '',
      `Questions about items, availability and visits: Vera @${VERA}.`,
      `If something doesn't work in the catalog or the bot, or you have an idea how to make it better: @${SUPPORT}.`
    ].join('\n'),
    helpButtons: [[{ text: 'Message Vera', url: `https://t.me/${VERA}` }], [{ text: 'Report a problem', url: `https://t.me/${SUPPORT}` }]],
    unknown: 'Choose a section with the buttons below.'
  }
};

/* =====================================================================
 * Режим волонтёра: приёмка и выкуп вещей прямо в боте.
 * Данные: база D1 (binding DB). Фото новых вещей хранит Telegram,
 * воркер отдаёт их по /photo/<file_id>. Фото старых 45 вещей лежат на GitHub Pages.
 * Каталог для Mini App: /catalog.json. Копия для Google Таблицы: /export.csv.
 * Публикация по расписанию (cron в wrangler.toml, каждые 3 часа):
 * новые вещи (pending) появляются в каталоге, выкупленные (sold_pending) исчезают.
 * ===================================================================== */

// Кто видит режим волонтёра: Telegram-ники без @, в нижнем регистре
const ADMINS = ['on4igh', 'e_kutlunina'];
const PAGES = 'https://elizavetakutlunina-lab.github.io/human-dog-swap/';
// Категории и типы вещей для выбора кнопками. Новые можно добавить сюда.
const CATALOG = {
  'Аксессуары': ['Держатель для пакетов', 'Кнопка для дрессировки', 'Патч на амуницию', 'Шапка'],
  'Груминг': ['Когтерез', 'Зубная щётка', 'Щётка для шерсти'],
  'Комбинезоны': ['Комбинезон'],
  'Костюмы': ['Костюм'],
  'Поводки': ['Поводок']
};
const CATS = Object.keys(CATALOG);
const SCHEDULE_NOTE = 'Каталог обновляется каждые 3 часа (в 00, 03, 06, 09, 12, 15, 18, 21 по Тбилиси).';

const A = {
  add: '➕ Принять вещь', sold: '✅ Выкуплено', publish: '🔄 Обновить каталог сейчас', list: '📋 Что ждёт публикации'
};

const isAdmin = msgFrom => !!(msgFrom && msgFrom.username && ADMINS.includes(msgFrom.username.toLowerCase()));
const num = id => String(id).padStart(3, '0');

function keyboard(lang, admin) {
  const b = T[lang].btn;
  const rows = [
    [{ text: b.catalog, web_app: { url: CATALOG_URL } }],
    [{ text: b.how }, { text: b.about }],
    [{ text: b.help }, { text: b.lang }]
  ];
  if (admin) rows.unshift([{ text: A.add }, { text: A.sold }], [{ text: A.list }, { text: A.publish }]);
  return { keyboard: rows, resize_keyboard: true, is_persistent: true };
}

async function secretFor(token) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hd-swap:' + token));
  return [...new Uint8Array(hash)].slice(0, 24).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body)
  });
  return r.json();
}

async function sendStart(env, chatId, lang, admin) {
  const r = await tg(env, 'sendPhoto', { chat_id: chatId, photo: START_PHOTO, caption: T[lang].start, parse_mode: 'HTML', reply_markup: keyboard(lang, admin) });
  if (!r.ok) return send(env, chatId, T[lang].start, keyboard(lang, admin));
  if (admin) await send(env, chatId, 'Ты волонтёр: вверху появились кнопки «Принять вещь», «Выкуплено» и «Обновить каталог».\n' + SCHEDULE_NOTE, keyboard(lang, admin));
  return r;
}

function send(env, chatId, text, markup) {
  return tg(env, 'sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true, reply_markup: markup });
}
const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

/* ---------- база ---------- */
async function initDb(env) {
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY, cat TEXT NOT NULL, name TEXT NOT NULL, size TEXT DEFAULT '',
      status TEXT NOT NULL, photos TEXT NOT NULL DEFAULT '[]',
      created_at TEXT, created_by TEXT, sold_at TEXT, sold_by TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS sessions (chat_id INTEGER PRIMARY KEY, state TEXT, updated_at TEXT)`),
    // Фото черновика храним строками: фото из альбома приходят почти одновременно
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS draft_photos (seq INTEGER PRIMARY KEY AUTOINCREMENT, chat_id INTEGER, tf TEXT, ff TEXT)`)
  ]);
  const { c } = await env.DB.prepare('SELECT COUNT(*) AS c FROM items').first();
  if (c === 0) {
    // Первый запуск: переносим вещи из старого каталога (собирался из Google Таблицы)
    const r = await fetch(PAGES + 'data/catalog.json?t=' + Date.now());
    const data = await r.json();
    const now = new Date().toISOString();
    const stmts = data.items.map(x => env.DB.prepare(
      'INSERT INTO items (id, cat, name, size, status, photos, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    ).bind(Number(x.id), x.cat, x.name, x.size || '', x.status.toLowerCase() === 'бронь' ? 'reserved' : 'active',
      JSON.stringify(x.photos.map(id => ({ gh: id }))), now, 'import'));
    if (stmts.length) await env.DB.batch(stmts);
  }
}
let dbReady = null;
const db = env => (dbReady = dbReady || initDb(env).catch(e => { dbReady = null; throw e; }));

async function getState(env, chatId) {
  const row = await env.DB.prepare('SELECT state FROM sessions WHERE chat_id = ?').bind(chatId).first();
  return row ? JSON.parse(row.state) : null;
}
const setState = (env, chatId, state) => env.DB.prepare(
  'INSERT INTO sessions (chat_id, state, updated_at) VALUES (?, ?, ?) ON CONFLICT(chat_id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at'
).bind(chatId, JSON.stringify(state), new Date().toISOString()).run();
const clearState = (env, chatId) => env.DB.batch([
  env.DB.prepare('DELETE FROM sessions WHERE chat_id = ?').bind(chatId),
  env.DB.prepare('DELETE FROM draft_photos WHERE chat_id = ?').bind(chatId)
]);
const draftPhotos = async (env, chatId) => (await env.DB.prepare('SELECT tf, ff FROM draft_photos WHERE chat_id = ? ORDER BY seq').bind(chatId).all()).results;

async function publish(env) {
  const now = new Date().toISOString();
  const a = await env.DB.prepare("UPDATE items SET status = 'active' WHERE status = 'pending'").run();
  const b = await env.DB.prepare("UPDATE items SET status = 'sold', sold_at = COALESCE(sold_at, ?) WHERE status = 'sold_pending'").bind(now).run();
  return { added: a.meta.changes, removed: b.meta.changes };
}

/* ---------- кнопки режима волонтёра ---------- */
const ik = rows => ({ inline_keyboard: rows });
const chunk = (arr, n) => arr.reduce((r, x, i) => (i % n ? r[r.length - 1].push(x) : r.push([x]), r), []);
const catButtons = (prefix, counts) => ik(chunk(CATS.map((c, i) => ({ text: counts ? `${c} (${counts[c] || 0})` : c, callback_data: `${prefix}:${i}` })), 2)
  .concat([[{ text: 'Отмена', callback_data: 'cancel' }]]));

async function startAdd(env, chatId) {
  await setState(env, chatId, { mode: 'add', step: 'cat' });
  return send(env, chatId, '<b>Приёмка.</b> Выбери категорию:', catButtons('acat'));
}

async function askPhotos(env, chatId, st) {
  st.step = 'photos';
  await env.DB.prepare('DELETE FROM draft_photos WHERE chat_id = ?').bind(chatId).run();
  await setState(env, chatId, st);
  return send(env, chatId, `<b>${esc(st.name)}</b>. Пришли 1–3 фото вещи (можно альбомом), потом нажми «Фото готовы».`,
    ik([[{ text: 'Фото готовы', callback_data: 'photos_done' }], [{ text: 'Отмена', callback_data: 'cancel' }]]));
}

async function askSize(env, chatId, st) {
  st.step = 'size';
  await setState(env, chatId, st);
  return send(env, chatId, 'Размер или длина? Напиши, например, <i>34×23</i> или <i>120 см</i>. Если не нужно, нажми «Без размера».',
    ik([[{ text: 'Без размера', callback_data: 'size_skip' }], [{ text: 'Отмена', callback_data: 'cancel' }]]));
}

async function saveItem(env, chatId, st, who) {
  const row = await env.DB.prepare('SELECT COALESCE(MAX(id), 0) + 1 AS next FROM items').first();
  const id = row.next;
  await env.DB.prepare('INSERT INTO items (id, cat, name, size, status, photos, created_at, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(id, st.cat, st.name, st.size || '', 'pending', JSON.stringify(await draftPhotos(env, chatId)), new Date().toISOString(), who).run();
  await clearState(env, chatId);
  return send(env, chatId,
    `Добавлено: <b>№${num(id)}</b> · ${esc(st.name)}${st.size ? ' · ' + esc(st.size) : ''}\nНапиши номер на стикере и наклей на вещь.\nВ каталоге появится при ближайшем обновлении. ${SCHEDULE_NOTE}`,
    ik([[{ text: '➕ Принять ещё', callback_data: 'add_more' }], [{ text: '↩️ Удалить эту запись', callback_data: `del:${id}` }]]));
}

async function startSold(env, chatId) {
  await clearState(env, chatId);
  const { results } = await env.DB.prepare("SELECT cat, COUNT(*) AS c FROM items WHERE status IN ('active','reserved','pending') GROUP BY cat").all();
  const counts = Object.fromEntries(results.map(r => [r.cat, r.c]));
  return send(env, chatId, '<b>Выкуп.</b> Выбери категорию или просто пришли номер вещи (например, <i>17</i>):', catButtons('scat', counts));
}

async function showSoldList(env, chatId, cat) {
  const { results } = await env.DB.prepare("SELECT id, name, size FROM items WHERE cat = ? AND status IN ('active','reserved','pending') ORDER BY id").bind(cat).all();
  if (!results.length) return send(env, chatId, `В категории «${esc(cat)}» сейчас ничего нет.`);
  const rows = results.map(r => [{ text: `№${num(r.id)} ${r.name}${r.size ? ' · ' + r.size : ''}`, callback_data: `sold:${r.id}` }]);
  rows.push([{ text: 'Отмена', callback_data: 'cancel' }]);
  return send(env, chatId, `<b>${esc(cat)}</b>: какая вещь выкуплена?`, ik(rows));
}

async function confirmSold(env, chatId, id) {
  const it = await env.DB.prepare('SELECT id, name, size, status, photos FROM items WHERE id = ?').bind(id).first();
  if (!it) return send(env, chatId, `Вещи №${num(id)} нет в базе.`);
  if (it.status === 'sold' || it.status === 'sold_pending') return send(env, chatId, `№${num(id)} уже отмечена как выкупленная.`,
    ik([[{ text: '↩️ Вернуть в наличие', callback_data: `unsold:${id}` }]]));
  const text = `Точно выкуплена <b>№${num(it.id)}</b> · ${esc(it.name)}${it.size ? ' · ' + esc(it.size) : ''}?`;
  const markup = ik([[{ text: 'Да, выкуплена', callback_data: `soldok:${id}` }], [{ text: 'Отмена', callback_data: 'cancel' }]]);
  const p = JSON.parse(it.photos)[0];
  const photo = p && (p.tf || p.ff || (p.gh && `${PAGES}img/${p.gh}_t.jpg`));
  if (photo) {
    const r = await tg(env, 'sendPhoto', { chat_id: chatId, photo, caption: text, parse_mode: 'HTML', reply_markup: markup });
    if (r.ok) return r;
  }
  return send(env, chatId, text, markup);
}

async function handleAdminText(env, msg) {
  const chatId = msg.chat.id;
  const text = (msg.text || '').trim();
  const who = msg.from.username;
  if (text === A.add) return startAdd(env, chatId);
  if (text === A.sold) return startSold(env, chatId);
  if (text === A.publish) {
    const r = await publish(env);
    return send(env, chatId, `Каталог обновлён: добавлено ${r.added}, убрано ${r.removed}. В открытом каталоге изменения видны после перезапуска.`);
  }
  if (text === A.list) {
    const { results } = await env.DB.prepare("SELECT id, name, size, status FROM items WHERE status IN ('pending','sold_pending') ORDER BY id").all();
    if (!results.length) return send(env, chatId, 'Нечего публиковать: все изменения уже в каталоге.');
    const add = results.filter(r => r.status === 'pending').map(r => `№${num(r.id)} ${esc(r.name)}${r.size ? ' · ' + esc(r.size) : ''}`);
    const rem = results.filter(r => r.status === 'sold_pending').map(r => `№${num(r.id)} ${esc(r.name)}`);
    return send(env, chatId, [add.length ? '<b>Появятся:</b>\n' + add.join('\n') : '', rem.length ? '<b>Исчезнут:</b>\n' + rem.join('\n') : ''].filter(Boolean).join('\n\n') + '\n\n' + SCHEDULE_NOTE);
  }

  const st = await getState(env, chatId);
  // Фото в процессе приёмки
  if (msg.photo && st && st.mode === 'add' && st.step === 'photos') {
    const sizes = msg.photo;
    const small = sizes.find(p => p.width >= 320) || sizes[sizes.length - 1];
    const big = sizes[sizes.length - 1];
    await env.DB.prepare('INSERT INTO draft_photos (chat_id, tf, ff) VALUES (?, ?, ?)').bind(chatId, small.file_id, big.file_id).run();
    // На альбом отвечаем один раз, а не на каждое фото
    const n = (await draftPhotos(env, chatId)).length;
    if (!msg.media_group_id || n === 1)
      return send(env, chatId, `Фото получено. Если всё, нажми «Фото готовы».`, ik([[{ text: 'Фото готовы', callback_data: 'photos_done' }]]));
    return;
  }
  if (msg.photo && !st) {
    return send(env, chatId, 'Чтобы добавить вещь, сначала нажми «➕ Принять вещь».');
  }
  if (st && st.mode === 'add' && st.step === 'size' && text) {
    st.size = text.slice(0, 30);
    return saveItem(env, chatId, st, who);
  }
  if (st && st.mode === 'add' && st.step === 'newname' && text) {
    st.name = text.slice(0, 40);
    return askPhotos(env, chatId, st);
  }
  // Номер вещи для выкупа: «17», «№017», «017»
  const m = text.match(/^№?\s*0*(\d{1,4})$/);
  if (m) return confirmSold(env, chatId, Number(m[1]));
  return null; // не команда волонтёра, обрабатываем как обычное сообщение
}

async function handleCallback(env, cq) {
  const chatId = cq.message.chat.id;
  const data = cq.data || '';
  await tg(env, 'answerCallbackQuery', { callback_query_id: cq.id });
  if (!isAdmin(cq.from)) return;
  const who = cq.from.username;
  const [cmd, arg] = data.split(':');
  const st = (await getState(env, chatId)) || {};

  if (cmd === 'cancel') { await clearState(env, chatId); return send(env, chatId, 'Отменено.'); }
  if (cmd === 'add_more') return startAdd(env, chatId);
  if (cmd === 'acat') {
    const cat = CATS[Number(arg)]; if (!cat) return;
    const names = CATALOG[cat];
    if (names.length === 1) return askPhotos(env, chatId, { mode: 'add', cat, name: names[0] });
    await setState(env, chatId, { mode: 'add', step: 'name', cat });
    return send(env, chatId, `<b>${esc(cat)}</b>. Что это?`, ik(names.map((n, i) => [{ text: n, callback_data: `aname:${i}` }])
      .concat([[{ text: 'Другое (напишу сама)', callback_data: 'aname:new' }], [{ text: 'Отмена', callback_data: 'cancel' }]])));
  }
  if (cmd === 'aname' && st.mode === 'add') {
    if (arg === 'new') { st.step = 'newname'; await setState(env, chatId, st); return send(env, chatId, 'Напиши название вещи одним-двумя словами.'); }
    st.name = CATALOG[st.cat][Number(arg)];
    return askPhotos(env, chatId, st);
  }
  if (cmd === 'photos_done' && st.mode === 'add') {
    if (!(await draftPhotos(env, chatId)).length) return send(env, chatId, 'Сначала пришли хотя бы одно фото.');
    return askSize(env, chatId, st);
  }
  if (cmd === 'size_skip' && st.mode === 'add' && st.step === 'size') { st.size = ''; return saveItem(env, chatId, st, who); }
  if (cmd === 'del') {
    const r = await env.DB.prepare("DELETE FROM items WHERE id = ? AND status = 'pending'").bind(Number(arg)).run();
    return send(env, chatId, r.meta.changes ? `Запись №${num(arg)} удалена.` : `№${num(arg)} уже в каталоге. Если вещи нет, отметь её как выкупленную.`);
  }
  if (cmd === 'scat') { const cat = CATS[Number(arg)]; if (cat) return showSoldList(env, chatId, cat); return; }
  if (cmd === 'sold') return confirmSold(env, chatId, Number(arg));
  if (cmd === 'soldok') {
    const id = Number(arg);
    // Ещё не опубликованную вещь просто удаляем из очереди, опубликованную ставим на снятие
    const it = await env.DB.prepare('SELECT status FROM items WHERE id = ?').bind(id).first();
    if (!it) return send(env, chatId, `Вещи №${num(id)} нет в базе.`);
    const next = it.status === 'pending' ? 'sold' : 'sold_pending';
    await env.DB.prepare('UPDATE items SET status = ?, sold_at = ?, sold_by = ? WHERE id = ?').bind(next, new Date().toISOString(), who, id).run();
    return send(env, chatId, `Отмечено: №${num(id)} выкуплена. Из каталога пропадёт при ближайшем обновлении.`,
      ik([[{ text: '↩️ Отменить', callback_data: `unsold:${id}` }], [{ text: '✅ Отметить ещё', callback_data: 'sold_more' }]]));
  }
  if (cmd === 'sold_more') return startSold(env, chatId);
  if (cmd === 'unsold') {
    const id = Number(arg);
    const it = await env.DB.prepare('SELECT status FROM items WHERE id = ?').bind(id).first();
    if (!it) return;
    // Если вещь ещё не успела пропасть из каталога, просто возвращаем; если пропала, вернётся при обновлении
    const next = it.status === 'sold_pending' ? 'active' : 'pending';
    await env.DB.prepare('UPDATE items SET status = ?, sold_at = NULL, sold_by = NULL WHERE id = ?').bind(next, id).run();
    return send(env, chatId, `№${num(id)} снова в наличии.`);
  }
}

/* ---------- обычные сообщения ---------- */
async function handle(update, env) {
  if (update.callback_query) { await db(env); return handleCallback(env, update.callback_query); }
  const msg = update.message;
  if (!msg || msg.chat.type !== 'private') return;
  const chatId = msg.chat.id;
  const text = (msg.text || '').trim();
  const admin = isAdmin(msg.from);
  const code = (msg.from && msg.from.language_code) || 'ru';
  const lang = /^(ru|uk|be|kk)/i.test(code) ? 'ru' : 'en';

  if (admin) {
    await db(env);
    if (text.startsWith('/start')) { await clearState(env, chatId); return sendStart(env, chatId, 'ru', true); }
    const r = await handleAdminText(env, msg);
    if (r !== null) return r;
  }
  if (!text) return;
  if (text === T.ru.btn.lang) return sendStart(env, chatId, 'en', admin);
  if (text === T.en.btn.lang) return sendStart(env, chatId, 'ru', admin);
  for (const l of ['ru', 'en']) {
    const b = T[l].btn;
    if (text === b.how) return send(env, chatId, T[l].how, { inline_keyboard: T[l].howButtons });
    if (text === b.about) return send(env, chatId, T[l].about, { inline_keyboard: T[l].aboutButtons });
    if (text === b.help) return send(env, chatId, T[l].help, { inline_keyboard: T[l].helpButtons });
  }
  if (text.startsWith('/start')) return sendStart(env, chatId, lang, admin);
  if (text === '/help') return send(env, chatId, T[lang].help, { inline_keyboard: T[lang].helpButtons });
  return send(env, chatId, T[lang].unknown, keyboard(lang, admin));
}

/* ---------- каталог для Mini App ---------- */
const CORS = { 'access-control-allow-origin': '*' };
function photoUrls(origin, p) {
  if (p.gh) return { t: `${PAGES}img/${p.gh}_t.webp`, f: `${PAGES}img/${p.gh}_f.webp`, tj: `${PAGES}img/${p.gh}_t.jpg`, fj: `${PAGES}img/${p.gh}_f.jpg` };
  return { t: `${origin}/photo/${encodeURIComponent(p.tf)}`, f: `${origin}/photo/${encodeURIComponent(p.ff)}` };
}
async function catalogJson(env, origin) {
  await db(env);
  // В каталоге видны опубликованные вещи; выкупленные пропадают только при обновлении
  const { results } = await env.DB.prepare("SELECT id, cat, name, size, status, photos FROM items WHERE status IN ('active','reserved','sold_pending') ORDER BY id").all();
  const items = results.map(r => ({
    id: num(r.id), cat: r.cat, name: r.name, size: r.size || '',
    status: r.status === 'reserved' ? 'Бронь' : 'В наличии',
    photos: JSON.parse(r.photos).map(p => photoUrls(origin, p))
  }));
  return new Response(JSON.stringify({ items }), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...CORS } });
}

// Дата по Тбилиси (UTC+4) в виде 05.12.2026
const day = iso => { if (!iso) return ''; const d = new Date(new Date(iso).getTime() + 4 * 3600e3); return d.toISOString().slice(0, 10).split('-').reverse().join('.'); };

async function exportCsv(env) {
  await db(env);
  const { results } = await env.DB.prepare('SELECT id, cat, name, size, status, created_at, created_by, sold_at, sold_by FROM items ORDER BY id').all();
  const ru = { pending: 'Ждёт публикации', active: 'В наличии', reserved: 'Бронь', sold_pending: 'Выкуплено (ещё в каталоге)', sold: 'Выкуплено' };
  const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [['№', 'Категория', 'Название', 'Размер', 'Статус', 'Добавлено', 'Кто добавил', 'Выкуплено', 'Кто отметил'].map(q).join(',')]
    // № и даты пишем текстом («№001», «05.12.2026»), чтобы Google Таблица не превращала их в числа
    .concat(results.map(r => ['№' + num(r.id), r.cat, r.name, r.size, ru[r.status] || r.status, day(r.created_at),
      r.created_by === 'import' ? 'перенос из таблицы' : r.created_by ? '@' + r.created_by : '', day(r.sold_at), r.sold_by ? '@' + r.sold_by : ''].map(q).join(',')));
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'cache-control': 'no-store', ...CORS } });
}

async function photo(env, ctx, request, fileId) {
  const cache = caches.default;
  const key = new Request(new URL(request.url).origin + '/photo/' + encodeURIComponent(fileId));
  let res = await cache.match(key);
  if (res) return res;
  const f = await tg(env, 'getFile', { file_id: fileId });
  if (!f.ok) return new Response('not found', { status: 404, headers: CORS });
  const img = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${f.result.file_path}`);
  if (!img.ok) return new Response('not found', { status: 404, headers: CORS });
  res = new Response(img.body, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable', ...CORS } });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!env.BOT_TOKEN) return new Response('Добавьте секрет BOT_TOKEN в настройках воркера', { status: 500 });
    if (request.method === 'OPTIONS') return new Response(null, { headers: { ...CORS, 'access-control-allow-methods': 'GET' } });
    if (request.method === 'GET' && url.pathname === '/catalog.json') return catalogJson(env, url.origin);
    if (request.method === 'GET' && url.pathname === '/export.csv') return exportCsv(env);
    if (request.method === 'GET' && url.pathname.startsWith('/photo/')) return photo(env, ctx, request, decodeURIComponent(url.pathname.slice(7)));

    const secret = await secretFor(env.BOT_TOKEN);
    if (request.method === 'GET' && url.pathname === '/setup') {
      await db(env);
      const res = {
        webhook: await tg(env, 'setWebhook', { url: url.origin + '/webhook', secret_token: secret, allowed_updates: ['message', 'callback_query'] }),
        commands_ru: await tg(env, 'setMyCommands', { commands: [{ command: 'start', description: 'Меню' }, { command: 'help', description: 'Помощь' }] }),
        commands_en: await tg(env, 'setMyCommands', { commands: [{ command: 'start', description: 'Menu' }, { command: 'help', description: 'Help' }], language_code: 'en' }),
        description_ru: await tg(env, 'setMyDescription', { description: DESCRIPTION.ru }),
        description_en: await tg(env, 'setMyDescription', { description: DESCRIPTION.en, language_code: 'en' }),
        short_ru: await tg(env, 'setMyShortDescription', { short_description: SHORT_DESCRIPTION.ru }),
        short_en: await tg(env, 'setMyShortDescription', { short_description: SHORT_DESCRIPTION.en, language_code: 'en' }),
        items_in_db: (await env.DB.prepare('SELECT COUNT(*) AS c FROM items').first()).c
      };
      return new Response(JSON.stringify(res, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8' } });
    }
    if (request.method === 'GET' && url.pathname === '/status') {
      const info = await tg(env, 'getWebhookInfo', {});
      return new Response(JSON.stringify(info, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8' } });
    }
    if (request.method === 'POST' && url.pathname === '/webhook') {
      if (request.headers.get('X-Telegram-Bot-Api-Secret-Token') !== secret) return new Response('forbidden', { status: 403 });
      const update = await request.json();
      ctx.waitUntil(handle(update, env).catch(err => console.error(err)));
      return new Response('ok');
    }
    return new Response('Human Dog Swap bot');
  },
  // Публикация по расписанию из wrangler.toml
  async scheduled(event, env, ctx) {
    await db(env);
    ctx.waitUntil(publish(env).then(r => console.log('publish', r)));
  }
};
