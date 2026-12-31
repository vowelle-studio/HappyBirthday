'use strict';

// Тут можна змінити всі репліки, підписи та описи фото.
const copy = {
  date: '01.01.2027 • Особиста доставка',
  headline: 'Мам, тобі лист!',
  open: 'Відкрити конверт',
  invitation: 'Запрошення для мами',
  guest: '1 гостя',
  question: 'Добрий вечір! Ви на вечірку? Секундочку, я звірюся зі списком… Тут лише одна гостя. Найкрасивіша жінка у світі. Це ви?',
  yes: 'Це я 💅',
  no: 'Ви помилились',
  reply: 'Ма-а-ам, ну кого ти дуриш? Я ж тебе ще в під’їзді по кроках упізнаю!',
  admit: 'Добре, це я 😂',
  nose: 'Торкнутися носика Роніка',
  secret: 'Мам, я на роботі!',
  birthday: 'З 29-річчям, мам!',
  team: 'Мам, я сьогодні діджей! Ілюша зробив сайт, а Вікуша назвала мене генієм і дала смаколик. Люблю нашу команду!',
  gift: 'А де мій подарунок?',
  album: 'Я приміряв твої бажання',
  photos: [
    ['spa', 'Мам, отак би тобі частіше. Лежиш собі, нікуди не поспішаєш… А потім ще й огірки можна з’їсти.'],
    ['money', 'Бажаю тобі частіше казати «Загорніть обидва!» замість «А може, задорого?». Особливо в зоомагазині.'],
    ['travel', 'Хочу, щоб ти частіше прокидалася біля моря. А за мене не хвилюйся, я вже у валізі.'],
    ['flowers', 'І щоб тобі дарували квіти просто так. У вівторок, наприклад. Бо хтось побачив ці півонії й одразу згадав про тебе.']
  ],
  back: 'Назад',
  next: 'Далі',
  last: 'А тепер загадай своє ♡',
  wish: 'У тебе сьогодні два бажання',
  wishLine: 'Одне — на Новий рік, а друге — на день народження. Загадуй, мам. Я не підглядаю. Ну… майже.',
  blow: 'Задути свічки',
  ronik: 'Мам, а знаєш, що я загадую щоразу, коли чую, як у дверях повертається ключ?',
  ronikEnd: '«Хоч би це була ти».',
  ronikWish: 'І майже завжди збувається.',
  from: 'Твій Ронік 🐾',
  reveal: 'А це від Вікуші та Ілюші',
  hello: 'Кошка, з днем народження!',
  first: 'Ми тут теж загадали одне бажання на Новий рік. Хочемо частіше бачитися з тобою. Забігти на чай на пів годинки, а потім глянути на годинник і здивуватися, що вже ніч.',
  second: 'Нехай у твої 29 з одного «А давай?» починаються цілі пригоди. Нехай частіше болять щоки від сміху. І нехай буде багато тихих вечорів, коли Ронік уже вмостився поруч, а ти думаєш, як же тобі добре.',
  love: 'Ми тебе дуже любимо. І той серйозний хлопець із великими вухами теж. Хоча він тобі це й сам щодня показує.',
  sign: 'Міцно обіймаємо!\nВікуша та Ілюша ♥',
  ps: 'P.S. Якщо що, мені за цей сайт досі винні два смаколики. Р.',
  alt: {
    envelope: 'Ронік визирає з-за рожевого конверта з бордовою стрічкою й сургучевою лапкою',
    guard: 'Серйозний Ронік у смокінгу й метелику біля оксамитових штор',
    dj: 'Усміхнений Ронік у золотих навушниках за діджейським пультом під диско-кулею',
    spa: 'Ронік у м’якому халаті з кружальцями огірка на очах',
    money: 'Ронік у темних окулярах серед пачок грошей і монет',
    travel: 'Ронік із хустинкою на шиї сидить на рожевій валізі перед літаком',
    flowers: 'Ронік виглядає з-за великого букета рожевих півоній',
    cake: 'Ронік у святковому ковпачку за тортом з вишеньками та двома свічками'
  }
};

const byId = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const wait = ms => new Promise(resolve => setTimeout(resolve, reduced.matches ? 0 : ms));
const asset = name => './assets/' + name + '.webp';
let scene = 'welcome';
let busy = false;
let photo = 0;
let secretTimer;

document.querySelectorAll('[data-text]').forEach(node => node.textContent = copy[node.dataset.text]);
byId('nose').setAttribute('aria-label', copy.nose);
document.querySelector('[data-alt]').alt = copy.alt.envelope;

function setImage(img, name) {
  img.alt = copy.alt[name];
  img.width = img.height = 625;
  img.decoding = 'sync';
  img.fetchPriority = 'low';
  img.src = asset(name);
}
document.querySelectorAll('[data-photo]').forEach(img => setImage(img, img.dataset.photo));
const prints = copy.photos.map(([name, caption]) => {
  const card = document.createElement('figure');
  const image = new Image();
  setImage(image, name);
  const text = document.createElement('figcaption');
  text.textContent = caption;
  card.append(image, text);
  return card;
});
document.fonts.load('32px Signature').catch(() => {});
const backdrops = ['lining', 'silk', 'velvet'].map(name => {
  const img = new Image();
  img.fetchPriority = 'low';
  img.src = asset(name);
  return img;
});
// До першого повороту аркуша обидві сторони вже готові до показу.
const ready = img => img.decode().catch(() => {});
const firstFold = Promise.all([ready(document.querySelector('[data-photo="guard"]')), ready(backdrops[0])]);
prints.forEach(card => ready(card.querySelector('img')));

// Чекаємо завершення реальної анімації, навіть якщо телефон пропускає кадр.
const ease = 'cubic-bezier(.22,.72,.22,1)';
async function motion(node, frames, duration, easing = ease, delay = 0) {
  if (reduced.matches) return;
  const animation = node.animate(frames, {duration, easing, delay, fill: 'both'});
  try { await animation.finished; }
  catch { /* Перерваний ефект не повинен блокувати листівку. */ }
  finally { animation.cancel(); }
}

function show(name) {
  byId(scene).hidden = true;
  scene = name;
  document.body.classList.toggle('night', name === 'party');
  document.querySelector('meta[name="theme-color"]').content = name === 'party' ? '#370006' : '#fff7ee';
  const section = byId(name);
  section.hidden = false;
  if (window.scrollY) window.scrollTo(0, 0);
  section.focus({preventScroll: true});
}

// Зміна висоти документа і повернення нагору відбуваються між кадрами.
async function changeScene(name) {
  const old = byId(scene);
  await Promise.all([...byId(name).querySelectorAll('img')].map(ready));
  if (scene === 'party') document.body.classList.remove('night');
  old.classList.add('departing');
  await motion(old, [
    {opacity: 1, transform: 'none'},
    {opacity: 0, transform: 'translateY(-9px) scale(.987)'}
  ], 245, 'cubic-bezier(.42,0,.8,.55)');
  show(name);
  old.classList.remove('departing');
}

// Поки триває перехід, повторний дотик або натискання клавіші нічого не запускає.
function action(id, handler) {
  byId(id).addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    try { await handler(); }
    finally { busy = false; }
  });
}

// Конверт і запрошення рухаються окремо. Після виходу картки міняємо
// систему координат, зберігаючи на екрані її фактичне положення.
action('open', async () => {
  const open = byId('open');
  const guard = byId('guard');
  if (reduced.matches) return show('guard');
  const slot = open.querySelector('.paper-slot');
  const card = slot.querySelector('.invitation');
  const portrait = guard.querySelector('.portrait');
  const page = guard.querySelector('.page');
  const effects = [];
  function play(node, frames, duration, delay = 0, easing = ease) {
    const a = node.animate(frames, {duration, delay, easing, fill:'both'});
    effects.push(a);
    return a.finished.catch(() => {});
  }

  try {
    const rect = slot.getBoundingClientRect();
    const size = rect.width;
    const dx = innerWidth / 2 - rect.left - size / 2;
    const dy = innerHeight / 2 - rect.top - size * .985;
    const settle = 'translate3d(' + dx + 'px,' + dy + 'px,0)';
    open.classList.add('opening');

    // Спочатку вивільняється край клапана, після цього картка проходить за бантом.
    play(open.querySelector('.lid'), [
      {transform:'perspective(950px) rotateX(0deg)'},
      {transform:'perspective(950px) rotateX(12deg)',offset:.17},
      {transform:'perspective(950px) rotateX(181deg)',offset:.87},
      {transform:'perspective(950px) rotateX(176deg)'}
    ], 665, 145, 'cubic-bezier(.38,.05,.29,1)');
    play(open.querySelector('.liner'), [{opacity:0},{opacity:1}], 105, 210);
    for (const node of byId('welcome').querySelectorAll('.date, h1, .cta, .mark')) {
      play(node, [{opacity:1}, {opacity:0}], 350, 135, 'ease-in-out');
    }
    for (const node of open.querySelectorAll('.envelope-back, .envelope-front')) {
      play(node, [
        {opacity:1,transform:'translateY(0)'},
        {opacity:1,transform:'translateY(2%)',offset:.36},
        {opacity:.94,transform:'translateY(29%)',offset:.66},
        {opacity:0,transform:'translateY(74%)'}
      ], 1000, 400, 'cubic-bezier(.4,.08,.56,1)');
    }
    const lift = play(card, [
      {transform:'translate3d(0,0,0)',opacity:0,easing:'cubic-bezier(.32,.02,.27,1)'},
      {opacity:1,offset:.07},
      {transform:'translate3d(0,-65%,0)',offset:.26,easing:'cubic-bezier(.32,0,.22,1)'},
      {transform:'translate3d(' + dx*.6 + 'px,-153%,0) rotate(-3deg)',offset:.68,easing:'cubic-bezier(.34,0,.24,1)'},
      {transform:settle}
    ], 1050, 500, 'linear');
    await Promise.all([lift, firstFold]);

    // Одна й та сама обкладинка переходить з кишеньки на рухому половину фото.
    const start = card.getBoundingClientRect();
    // Після перенесення прив’язку до згину задає .page, тому прибираємо
    // зсув картки відносно конверта до першого кадру розгортання.
    guard.classList.add('unfolding');
    show('guard');
    effects.splice(0).forEach(animation => animation.cancel());
    const end = portrait.getBoundingClientRect();
    page.append(card);
    const x = start.left + start.width / 2 - end.left - end.width / 2;
    const y = start.top - end.top - end.height / 2;
    const position = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + start.width / end.width + ')';
    play(portrait, [{transform:position}, {transform:'translate3d(0,0,0) scale(1)'}],
      780, 290, 'cubic-bezier(.36,0,.21,1)');
    play(portrait, [{boxShadow:'none'}, {boxShadow:getComputedStyle(portrait).boxShadow}],
      330, 825, 'ease-in-out');
    // Дві окремі площини зі спільною віссю. Так WebKit не показує
    // дзеркальний текст замість фотографії на зворотному боці.
    const rotation = 'cubic-bezier(.45,.01,.19,1)';
    const inside = page.querySelector('.inside-photo');
    for (const face of [card, inside]) {
      const front = face === card;
      const angle = front ? 0 : -180;
      play(face, [0, .499, .501, 1].map(offset => ({
        offset,
        transform: 'rotateX(' + (angle + offset * 180) + 'deg)',
        opacity: (offset < .5) === front ? 1 : 0
      })), 800, 270, rotation);
    }
    play(portrait.querySelector('img'), [{opacity:0}, {opacity:1}], 100, 300);
    // Нерухомий портрет під згином стає цілим до прибирання обкладинки.
    play(portrait.querySelector('img'), [
      {clipPath:'inset(50% 0 0)'}, {clipPath:'inset(0% 0 0)'}
    ], 100, 1040);
    play(guard.querySelector('.book'), [{opacity:1}, {opacity:0}], 100, 1140);
    for (const node of guard.querySelectorAll('#dialogue, .actions')) {
      play(node, [{opacity:0,transform:'translateY(9px)'}, {opacity:1,transform:'translateY(0)'}],
        370, node.id ? 800 : 875);
    }
    await Promise.all(effects.map(a => a.finished.catch(() => {})));
  } finally {
    guard.classList.remove('unfolding');
    slot.append(card);
    open.classList.remove('opening');
    effects.forEach(a => a.cancel());
    if (scene === 'welcome') show('guard');
  }
});

action('no', async () => {
  const guard = byId('guard');
  const controls = guard.querySelector('.actions');
  guard.classList.add('closer');
  const fade = [{opacity: 1}, {opacity: 0}];
  await Promise.all([byId('question'), controls].map(el => motion(el, fade, 190, 'ease-in', 160)));
  byId('question').textContent = copy.reply;
  byId('no').hidden = true;
  byId('yes').textContent = copy.admit;
  byId('yes').focus({preventScroll: true});
  for (const el of [byId('question'), controls]) {
    motion(el, [{opacity: 0, transform: 'translateY(5px)'}, {opacity: 1, transform: 'none'}], 310);
  }
});

function hideSecret() {
  clearTimeout(secretTimer);
  byId('remark').textContent = '';
  byId('nose').replaceChildren();
}
byId('nose').addEventListener('click', () => {
  hideSecret();
  byId('remark').textContent = copy.secret;
  for (let i = -1; i <= 1; i++) {
    const heart = document.createElement('i');
    heart.setAttribute('aria-hidden', 'true');
    heart.textContent = '♥';
    heart.style.setProperty('--offset', i * 49 + 'px');
    byId('nose').append(heart);
  }
  secretTimer = setTimeout(hideSecret, 2000);
});

// Частинки малюємо один раз на невеликих прозорих смугах.
// Далі браузер змінює тільки положення і прозорість готових шарів.
const confettiLayer = byId('confetti');
let falling = [];
let gentle = false;

// Оцінюємо темп уже запущеної анімації без додаткової затримки.
function checkMotion() {
  if (reduced.matches || document.hidden) return;
  let last = performance.now(), count = 0, slow = 0;
  function sample(now) {
    if (document.hidden || reduced.matches) return;
    if (now - last > 48) slow++;
    last = now;
    if (slow >= 2) gentle = true;
    else if (++count < 7) requestAnimationFrame(sample);
    else gentle = false;
  }
  requestAnimationFrame(sample);
}

function stopConfetti() {
  for (const animation of falling) animation.cancel();
  falling = [];
  confettiLayer.replaceChildren();
  confettiLayer.hidden = true;
}

function confetti(gold = false) {
  stopConfetti();
  if (reduced.matches || document.hidden) return;
  const w = innerWidth, h = innerHeight;
  const bandHeight = Math.min(216, Math.round(h * .25));
  const scale = Math.min(devicePixelRatio, 1.5, 1400 / w);
  const count = Math.min(11, Math.max(6, Math.round(w / 60)));
  const palette = gold ? ['#f9cd66', '#be8527', '#e7ad43'] : ['#ffe499', '#f5a4ac', '#d69738', '#ffefda'];
  const batch = falling;
  const bands = gentle ? 3 : 5;
  for (let i = 0; i < bands; i++) {
    const strip = document.createElement('canvas');
    strip.width = Math.round(w * scale);
    strip.height = Math.round(bandHeight * scale);
    strip.style.height = bandHeight + 'px';
    const ctx = strip.getContext('2d');
    if (!ctx) continue;
    for (let j = 0; j < count; j++) {
      const x = (j + .15 + Math.random() * .7) * w / count;
      const y = 10 + Math.random() * (bandHeight - 20);
      const half = 2 + Math.random() * 1.6;
      const edge = half * (.65 + Math.random() * 1.2);
      ctx.setTransform(scale, 0, 0, scale, x * scale, y * scale);
      ctx.rotate(Math.random() * Math.PI);
      ctx.fillStyle = palette[(j + i) % palette.length];
      ctx.fillRect(-half, -edge, 2 * half, 2 * edge);
      ctx.fillStyle = 'rgba(255,255,235,.32)';
      ctx.fillRect(-half, -edge, half * .6, 2 * edge);
    }
    confettiLayer.append(strip);
    const side = i % 2 ? -1 : 1;
    const drift = side * (gentle ? 5 : 12 + Math.random() * 20);
    const start = gentle ? (i * .23 - .03) * h : -bandHeight - 32;
    const distance = gentle ? Math.min(64, h * .08) : (gold ? .98 : .8) * h - start;
    const tilt = gentle ? 1 : Math.min(5, 3200 / w);
    const frames = [0, .24, .53, .78, 1].map((t, k) => {
      const x = drift * Math.sin(t * 5 + i);
      const y = start + distance * t;
      const angle = side * tilt * Math.sin(t * 7 + i);
      return {
        offset: t, opacity: [0, 1, .97, .63, 0][k],
        transform: 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + angle + 'deg)'
      };
    });
    batch.push(strip.animate(frames, {
      duration: gentle ? 1450 : 1850 + Math.random() * 490, delay: i * 115, fill: 'both'
    }));
  }
  confettiLayer.hidden = false;
  Promise.all(batch.map(a => a.finished.catch(() => {}))).then(() => {
    if (batch === falling) stopConfetti();
  });
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopConfetti();
});
reduced.addEventListener('change', stopConfetti);

action('yes', async () => {
  hideSecret();
  const curtains = byId('curtains');
  curtains.hidden = false;
  checkMotion();
  if (!reduced.matches) await Promise.all([
    ...curtains.getAnimations({subtree:true}).map(a => a.finished.catch(() => {})),
    ready(document.querySelector('[data-photo="dj"]'))
  ]);
  show('party');
  curtains.classList.add('parted');
  confetti();
  if (!reduced.matches) await Promise.all(curtains.getAnimations({subtree:true}).map(a => a.finished.catch(() => {})));
  curtains.hidden = true;
  curtains.classList.remove('parted');
});

function setPhoto(index) {
  const last = index === prints.length - 1;
  const next = byId('next');
  const label = last ? copy.last : copy.next;
  if (next.firstElementChild.textContent !== label && scene === 'album') {
    motion(next.firstElementChild, [{opacity: 0}, {opacity: 1}], 240);
  }
  next.firstElementChild.textContent = label;
  byId('album').classList.toggle('last', last);
  byId('back').disabled = index === 0;
  byId('counter').textContent = (index + 1) + ' / ' + prints.length;
  prints.forEach((card, i) => card.setAttribute('aria-hidden', String(index !== i)));
  photo = index;
}

action('gift', () => {
  stopConfetti();
  setPhoto(0);
  return changeScene('album');
});

const stack = byId('stack');
stack.append(...prints);
let drag = null;
let lastSwipe = -Infinity;
const rest = 'translate3d(0,0,0) rotate(-.85deg)';
const under = 'translateY(4px) scale(.972) rotate(1.1deg)';

function clearDrag() {
  for (const card of prints) {
    card.className = '';
    card.style.removeProperty('transform');
  }
}

async function turn(direction) {
  if (drag) return;
  const target = photo + direction;
  if (!prints[target]) return;
  const old = prints[photo];
  const incoming = prints[target];
  const duration = old.style.transform ? 265 : 335;
  const from = old.style.transform || rest;
  const below = incoming.style.transform || under;
  incoming.style.removeProperty('transform');
  old.className = 'leaving';
  incoming.className = '';
  setPhoto(target);
  const side = -direction;
  const to = 'translate3d(' + side * 118 + '%, -6%, 0) rotate(' + side * 13 + 'deg)';
  try {
    await Promise.all([
      motion(old, [{transform: from, opacity: 1}, {transform: to, opacity: 0}], duration, 'cubic-bezier(.32,.02,.42,1)'),
      motion(incoming, [{transform: below}, {transform: rest}], duration),
      motion(byId('counter'), [{opacity: .45}, {opacity: 1}], 230)
    ]);
  } finally { clearDrag(); }
  if (target === 0 && document.activeElement === document.body) byId('next').focus({preventScroll:true});
}

byId('back').addEventListener('click', () => flip(-1));
byId('next').addEventListener('click', async () => {
  if (photo !== prints.length - 1) return flip(1);
  if (busy || drag) return;
  busy = true;
  try { await changeScene('wish'); }
  finally { busy = false; }
});

// Повільний пристрій може ще домальовувати попередній кадр.
// Запам’ятовуємо лише останній напрямок, без черги переходів між сценами.
let turning = false;
let pendingDirection = 0;
async function flip(direction) {
  if (scene !== 'album' || drag || !prints[photo + direction]) return;
  if (turning) {
    pendingDirection = direction;
    return;
  }
  if (busy) return;
  busy = turning = true;
  try {
    do {
      pendingDirection = 0;
      await turn(direction);
      direction = pendingDirection;
    } while (direction);
  } finally { busy = turning = false; }
}
document.addEventListener('keydown', event => {
  if (scene !== 'album' || event.altKey || event.metaKey || event.ctrlKey) return;
  if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
    event.preventDefault();
    if (!event.repeat) flip(event.key === 'ArrowLeft' ? -1 : 1);
  }
});

// Горизонтальний жест тягне верхню картку. Вертикальний залишається браузеру.
stack.addEventListener('pointerdown', event => {
  if (busy || drag || !event.isPrimary || event.button !== 0) return;
  drag = {id: event.pointerId, x: event.clientX, y: event.clientY, width: stack.clientWidth};
  stack.setPointerCapture(event.pointerId);
});
stack.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId || reduced.matches) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.active && Math.abs(dx) < Math.max(6, Math.abs(dy) * 1.2)) return;
  drag.active = true;
  const neighbor = prints[photo - Math.sign(dx)];
  if (drag.neighbor !== neighbor) {
    clearDrag();
    drag.neighbor = neighbor;
  }
  const card = prints[photo];
  card.className = 'dragging';
  const ratio = Math.min(1, Math.abs(dx) / drag.width);
  const x = neighbor ? dx * .92 : 23 * Math.tanh(dx / 85);
  card.style.transform = 'translate3d(' + x + 'px,' + (-ratio * 11) + 'px,0) rotate('
    + (-.85 + 9 * x / drag.width) + 'deg)';
  if (neighbor) {
    neighbor.className = 'under';
    const t = 1 - ratio;
    neighbor.style.transform = 'translateY(' + (4*t) + 'px) scale(' + (1-.028*t) + ') rotate(' + (1.95*t-.85) + 'deg)';
  }
});

async function release(event) {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  const direction = dx < 0 ? 1 : -1;
  const moved = drag.active;
  drag = null;
  if (event.type === 'pointerup' && prints[photo+direction] && Math.abs(dx) > Math.max(36, Math.abs(dy)*1.25)) {
    lastSwipe = performance.now();
    return flip(direction);
  }
  if (!moved) return;
  busy = true;
  const card = prints[photo];
  const from = card.style.transform;
  card.style.removeProperty('transform');
  try { await motion(card, [{transform:from}, {transform:rest}], 265); }
  finally { clearDrag(); busy = false; }
}
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) stack.addEventListener(name, release);

// Після швидкого свайпу мобільний браузер іноді пропускає наступний click.
// Обробляємо лише короткий нерухомий дотик і не дублюємо системний клік.
for (const button of [byId('back'), byId('next')]) {
  let touch;
  button.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 && performance.now() - lastSwipe < 850
      ? event.touches[0] : null;
  }, {passive: true});
  button.addEventListener('touchend', event => {
    const end = event.changedTouches[0];
    if (!touch || !event.cancelable || touch.identifier !== end.identifier) return;
    if (Math.hypot(end.clientX - touch.clientX, end.clientY - touch.clientY) < 10) {
      event.preventDefault();
      button.click();
    }
    touch = null;
  }, {passive: false});
}

async function blow() {
  byId('cake').classList.add('out');
  checkMotion();
  await wait(1050);
  byId('wish').classList.add('dissolve');
  confetti(true);
  await Promise.all(byId('wish').getAnimations().map(a => a.finished.catch(() => {})));
  show('letter');
}
action('cake', blow);
action('blow', blow);

action('reveal', async () => {
  const article = byId('letter').querySelector('article');
  const button = byId('reveal');
  const more = byId('more');
  const hello = byId('hello');
  await motion(button, [{opacity: 1}, {opacity: 0}], 150, 'ease-in');
  const before = article.getBoundingClientRect();
  button.setAttribute('aria-expanded', 'true');
  button.hidden = true;
  more.hidden = false;
  const after = article.getBoundingClientRect();
  const extra = Math.max(0, after.height - before.height);
  hello.focus({preventScroll: true});
  // Встановлюємо кінцеву позицію й компенсуємо прокручування до першого
  // кадру. Весь рух має одну криву, без другого прискорення від браузера.
  const target = hello.getBoundingClientRect().top + scrollY - 30;
  if (target > scrollY) window.scrollTo(0, target);
  const offset = before.top - article.getBoundingClientRect().top;
  const duration = Math.min(1180, 750 + Math.abs(offset) * .56);
  const unfold = motion(article, [
    {transform: 'translateY(' + offset + 'px)', clipPath: 'inset(-40px -40px ' + extra + 'px)'},
    {transform: 'translateY(0)', clipPath: 'inset(-40px -40px -48px)'}
  ], duration, 'cubic-bezier(.38,0,.28,1)');
  motion(more, [{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], 560, ease, 135);
  await unfold;
});
