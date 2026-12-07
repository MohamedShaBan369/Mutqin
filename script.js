/* ===== Language toggle (EN <-> AR, RTL) ===== */
const html = document.documentElement;
const langBtn = document.getElementById('lang');
const translatable = document.querySelectorAll('[data-ar]');
translatable.forEach(el => (el.dataset.en = el.textContent));
const titles = {
  en: 'Mutqin | Learn the Quran and Maqamat Online',
  ar: 'متقن | تعلّم القرآن والمقامات أونلاين'
};
let lang = 'en';

function setLang(next) {
  lang = next;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  translatable.forEach(el => (el.textContent = el.dataset[lang]));
  document.querySelectorAll('[data-ar-ph]').forEach(el => {
    el.placeholder = lang === 'ar' ? el.dataset.arPh : 'Type a message';
  });
  document.title = titles[lang];
  langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';
  renderMaqamat();
  renderChat();
}
langBtn.addEventListener('click', () => setLang(lang === 'en' ? 'ar' : 'en'));

/* ===== Mobile menu ===== */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', () => menu.classList.remove('open'));

/* ===== Hero waveform ===== */
const wave = document.getElementById('wave');
for (let i = 0; i < 28; i++) {
  const s = document.createElement('span');
  s.style.setProperty('--h', 12 + Math.abs(Math.sin(i * 0.7)) * 40 + 'px');
  s.style.setProperty('--d', (i % 7) * 0.12 + 's');
  wave.appendChild(s);
}

/* ===== Role tabs ===== */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => {
      t.classList.toggle('on', t === tab);
      t.setAttribute('aria-selected', t === tab);
    });
    document.querySelectorAll('.panel').forEach(p => p.classList.toggle('on', p.id === tab.dataset.t));
  });
});

/* ===== Maqamat ===== */
const maqamat = [
  { en: 'Rast',    ar: 'الراست',  de: 'The foundation. Calm, dignified and balanced.',            da: 'الأساس. هادئ ووقور ومتّزن.' },
  { en: 'Bayati',  ar: 'البياتي', de: 'Warm and humble. The most common maqam in recitation.',   da: 'دافئ ومتواضع. أكثر المقامات استخدامًا في التلاوة.' },
  { en: 'Sabah',   ar: 'الصبا',   de: 'Tender, with a touch of sorrow and longing.',             da: 'رقيق، فيه شجن وحنين.' },
  { en: 'Hijaz',   ar: 'الحجاز',  de: 'Spiritual and yearning. Often heard in the call to prayer.', da: 'روحاني ومشتاق. يُسمع كثيرًا في الأذان.' },
  { en: 'Nahawand',ar: 'النهاوند',de: 'Soft and emotional, gentle on the heart.',                da: 'ناعم ومؤثّر، لطيف على القلب.' },
  { en: 'Ajam',    ar: 'العجم',   de: 'Bright and joyful, close to a major scale.',              da: 'مشرق ومبهج، قريب من السلّم الكبير.' },
  { en: 'Sika',    ar: 'السيكا',  de: 'Gentle and flowing, full of devotion.',                   da: 'لطيف وانسيابي، مليء بالخشوع.' }
];
const grid = document.getElementById('maqGrid');
const info = document.getElementById('maqInfo');
let current = 0;

function renderMaqamat() {
  grid.innerHTML = '';
  maqamat.forEach((m, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'maq' + (i === current ? ' on' : '');
    b.innerHTML = lang === 'ar' ? m.ar + '<small>' + m.en + '</small>' : m.en + '<small>' + m.ar + '</small>';
    b.addEventListener('click', () => { current = i; renderMaqamat(); });
    grid.appendChild(b);
  });
  const m = maqamat[current];
  info.textContent = lang === 'ar' ? m.da : m.de;
}

/* ===== Live chat preview ===== */
const log = document.getElementById('log');
const form = document.getElementById('chatForm');
const input = document.getElementById('msg');
const t = {
  en: ['Assalamu alaykum Yusuf! Ready to recite?', 'Beautiful. Let us repeat the last verse once more.', 'Well done. I will note this in your report.'],
  ar: ['السلام عليكم يوسف! جاهز للتلاوة؟', 'جميل. لنعد الآية الأخيرة مرة أخرى.', 'أحسنت. سأدوّن هذا في تقريرك.']
};
let thread = [{ who: 'teacher', i: 0 }];
let replies = 0;

function renderChat() {
  log.innerHTML = '';
  thread.forEach(m => {
    const d = document.createElement('div');
    d.className = 'm' + (m.who === 'me' ? ' me' : '');
    d.textContent = m.who === 'me' ? m.text : t[lang][m.i];
    log.appendChild(d);
  });
  log.scrollTop = log.scrollHeight;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  thread.push({ who: 'me', text });
  input.value = '';
  renderChat();
  setTimeout(() => {
    thread.push({ who: 'teacher', i: 1 + (replies++ % 2) });
    renderChat();
  }, 900);
});

/* ===== Call preview: timer + toggles ===== */
let secs = 0;
const timer = document.getElementById('timer');
setInterval(() => {
  secs++;
  timer.textContent = String(Math.floor(secs / 60)).padStart(2, '0') + ':' + String(secs % 60).padStart(2, '0');
}, 1000);
['mic', 'cam'].forEach(id => {
  const btn = document.getElementById(id);
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', !on);
    if (id === 'cam') document.querySelector('.tile.me').classList.toggle('off', !on);
  });
});

/* ===== Dashboard bars animate on view ===== */
const dash = document.getElementById('dash');
dash.querySelectorAll('.bar i').forEach(i => i.style.setProperty('--v', i.dataset.v));
new IntersectionObserver((entries, obs) => {
  entries.forEach(e => { if (e.isIntersecting) { dash.classList.add('show'); obs.disconnect(); } });
}, { threshold: 0.3 }).observe(dash);

/* ===== Init ===== */
renderMaqamat();
renderChat();