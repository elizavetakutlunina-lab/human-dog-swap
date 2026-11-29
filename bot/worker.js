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

function keyboard(lang) {
  const b = T[lang].btn;
  return {
    keyboard: [
      [{ text: b.catalog, web_app: { url: CATALOG_URL } }],
      [{ text: b.how }, { text: b.about }],
      [{ text: b.help }, { text: b.lang }]
    ],
    resize_keyboard: true,
    is_persistent: true
  };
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

async function sendStart(env, chatId, lang) {
  const r = await tg(env, 'sendPhoto', { chat_id: chatId, photo: START_PHOTO, caption: T[lang].start, parse_mode: 'HTML', reply_markup: keyboard(lang) });
  // Если картинка не загрузилась, отправляем приветствие текстом
  if (!r.ok) return send(env, chatId, T[lang].start, keyboard(lang));
  return r;
}

function send(env, chatId, text, markup) {
  return tg(env, 'sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true, reply_markup: markup });
}

async function handle(update, env) {
  const msg = update.message;
  if (!msg || !msg.text || msg.chat.type !== 'private') return;
  const chatId = msg.chat.id;
  const text = msg.text.trim();
  const code = (msg.from && msg.from.language_code) || 'ru';
  const lang = /^(ru|uk|be|kk)/i.test(code) ? 'ru' : 'en';

  if (text === T.ru.btn.lang) return sendStart(env, chatId, 'en');
  if (text === T.en.btn.lang) return sendStart(env, chatId, 'ru');
  // Кнопки распознаём на обоих языках, ответ на языке нажатой кнопки
  for (const l of ['ru', 'en']) {
    const b = T[l].btn;
    if (text === b.how) return send(env, chatId, T[l].how, { inline_keyboard: T[l].howButtons });
    if (text === b.about) return send(env, chatId, T[l].about, { inline_keyboard: T[l].aboutButtons });
    if (text === b.help) return send(env, chatId, T[l].help, { inline_keyboard: T[l].helpButtons });
  }
  if (text.startsWith('/start')) return sendStart(env, chatId, lang);
  if (text === '/help') return send(env, chatId, T[lang].help, { inline_keyboard: T[lang].helpButtons });
  return send(env, chatId, T[lang].unknown, keyboard(lang));
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!env.BOT_TOKEN) return new Response('Добавьте секрет BOT_TOKEN в настройках воркера', { status: 500 });
    const secret = await secretFor(env.BOT_TOKEN);

    if (request.method === 'GET' && url.pathname === '/setup') {
      const res = {
        webhook: await tg(env, 'setWebhook', { url: url.origin + '/webhook', secret_token: secret, drop_pending_updates: true, allowed_updates: ['message'] }),
        commands_ru: await tg(env, 'setMyCommands', { commands: [{ command: 'start', description: 'Меню' }, { command: 'help', description: 'Помощь' }] }),
        commands_en: await tg(env, 'setMyCommands', { commands: [{ command: 'start', description: 'Menu' }, { command: 'help', description: 'Help' }], language_code: 'en' }),
        // Текст в пустом чате до «Старта» и короткое описание в профиле бота
        description_ru: await tg(env, 'setMyDescription', { description: DESCRIPTION.ru }),
        description_en: await tg(env, 'setMyDescription', { description: DESCRIPTION.en, language_code: 'en' }),
        short_ru: await tg(env, 'setMyShortDescription', { short_description: SHORT_DESCRIPTION.ru }),
        short_en: await tg(env, 'setMyShortDescription', { short_description: SHORT_DESCRIPTION.en, language_code: 'en' })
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
  }
};
