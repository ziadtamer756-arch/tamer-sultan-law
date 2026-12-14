/* ============================================================
   موقع الأستاذ تامر فتحي سلطان
   كل الإعدادات في مكان واحد تحت — تعديل رقم الواتساب أو رابط
   جوجل شيت بيحصل من هنا بس.
   ============================================================ */
const CONFIG = {
  demo: false,
  // رقم واتساب المحامي بصيغة دولية من غير + أو أصفار (مثال: 201012345678)
  whatsapp: '201097350227',
  waText: 'السلام عليكم أستاذ تامر، عايز أحجز استشارة قانونية.',
  // فورم جوجل اللي بيستقبل الاسم والرقم (الردود بتتحفظ في شيت خاص على حساب المكتب)
  formAction: 'https://docs.google.com/forms/d/e/1FAIpQLSed-XBDt_A_h51Cga326ngpAMr3_BlPNNwZDchddoRkUCoaLQ/formResponse',
  formName: 'entry.661313600',
  formPhone: 'entry.937906679',
  minFillMs: 3000,
  slots: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
  visitorDays: 30
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* ---------- helpers ---------- */
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function normalizePhone(raw) {
  let v = String(raw || '').replace(/[^\d+]/g, '');
  if (v.startsWith('+20')) v = '0' + v.slice(3);
  else if (v.startsWith('0020')) v = '0' + v.slice(4);
  else if (v.startsWith('20') && v.length === 12) v = '0' + v.slice(2);
  else if (v.startsWith('1') && v.length === 10) v = '0' + v;
  return v;
}
function validPhone(v) { return /^01[0125]\d{8}$/.test(v); }

function waLink(text) {
  return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text || CONFIG.waText);
}

/* ---------- data send (JSONP, so we can read the reply) ---------- */
function sendData(params) {
  return new Promise((resolve) => {
    if (!CONFIG.formAction) { resolve({ ok: false, offline: true }); return; }
    const body = new URLSearchParams();
    body.append(CONFIG.formName, params.name || '');
    body.append(CONFIG.formPhone, params.phone || '');
    fetch(CONFIG.formAction, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: body.toString()
    }).then(() => resolve({ ok: true })).catch(() => resolve({ ok: false, offline: true }));
  });
}

/* ---------- modals ---------- */
let lastFocus = null;
function openModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  lastFocus = document.activeElement;
  const f = m.querySelector('form');
  if (f) f.dataset.openedAt = String(Date.now());
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const first = m.querySelector('input:not([type=hidden]), select, textarea');
  if (first) setTimeout(() => first.focus(), 120);
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal.open')) document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
document.addEventListener('click', (e) => {
  const closer = e.target.closest('[data-close]');
  if (closer) { closeModal(closer.getAttribute('data-close')); return; }
  const opener = e.target.closest('[data-open-booking]');
  if (opener) {
    e.preventDefault();
    $$('.modal.open').forEach(m => { if (m.id !== 'bookingModal') closeModal(m.id); });
    prepareBooking();
    openModal('bookingModal');
    return;
  }
  if (e.target.classList && e.target.classList.contains('modal')) closeModal(e.target.id);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') $$('.modal.open').forEach(m => closeModal(m.id));
});

/* ---------- speech (Web Speech API) ---------- */
let soundOn = store.get('tfs_sound') !== false;
let voices = [];
function loadVoices() { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; }
if (window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
function pickArabicVoice() {
  if (!voices.length) loadVoices();
  return voices.find(v => /^ar[-_]/i.test(v.lang) && /eg|egypt/i.test(v.lang + ' ' + v.name))
      || voices.find(v => /^ar[-_]/i.test(v.lang))
      || null;
}
function speak(text, btn) {
  if (!window.speechSynthesis) { toast('المتصفح ده مش بيدعم النطق الصوتي'); return; }
  if (!soundOn) { toast('الصوت مكتوم — اضغط زرار «الصوت» فوق'); return; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ar-EG';
  const v = pickArabicVoice();
  if (v) u.voice = v;
  u.rate = 0.92; u.pitch = 1;
  $$('.speak-btn.playing').forEach(b => b.classList.remove('playing'));
  if (btn) btn.classList.add('playing');
  u.onend = () => { if (btn) btn.classList.remove('playing'); };
  u.onerror = () => { if (btn) btn.classList.remove('playing'); };
  window.speechSynthesis.speak(u);
}
function renderSound() {
  const t = $('#soundToggle');
  if (!t) return;
  t.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
  $('#sndIco').textContent = soundOn ? '🔊' : '🔇';
}
$('#soundToggle') && $('#soundToggle').addEventListener('click', () => {
  soundOn = !soundOn;
  store.set('tfs_sound', soundOn);
  renderSound();
  if (!soundOn && window.speechSynthesis) window.speechSynthesis.cancel();
  toast(soundOn ? 'الصوت شغال' : 'الصوت مكتوم');
});
$$('[data-speak-btn]').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.quote');
    const txt = card ? card.querySelector('[data-speak]').textContent.trim() : '';
    speak(txt, btn);
  });
});

/* ---------- anti-spam ---------- */
function looksLikeSpam(formEl) {
  const hp = formEl.querySelector('[data-honeypot]');
  if (hp && hp.value.trim() !== '') return true;
  const opened = Number(formEl.dataset.openedAt || 0);
  if (opened && (Date.now() - opened) < CONFIG.minFillMs) return true;
  return false;
}

/* ---------- welcome capture ---------- */
const WELCOME_KEY = 'tfs_visitor_v1';
function maybeWelcome() {
  const saved = store.get(WELCOME_KEY);
  if (saved && saved.ts && (Date.now() - saved.ts) < CONFIG.visitorDays * 864e5) return;
  setTimeout(() => openModal('welcomeModal'), 900);
}
$('#welcomeForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('#wName').value.trim();
  const phone = normalizePhone($('#wPhone').value);
  const consent = $('#wConsent').checked;
  const err = $('#welcomeError');
  err.textContent = '';
  if (name.length < 2) { err.textContent = 'اكتب اسمك من فضلك.'; return; }
  if (!validPhone(phone)) { err.textContent = 'رقم الموبايل مش صح — اكتبه بالشكل 01xxxxxxxxx.'; return; }
  if (!consent) { err.textContent = 'لازم توافق على حفظ البيانات.'; return; }
  if (looksLikeSpam($('#welcomeForm'))) { err.textContent = 'جرّب تاني بعد لحظة.'; return; }
  const btn = $('#welcomeSubmit');
  btn.disabled = true; btn.textContent = 'جاري التسجيل...';
  let res = { ok: false };
  try {
    res = await sendData({ type: 'visit', name, phone, page: location.pathname, ua: navigator.userAgent.slice(0, 180) });
  } catch (ex) { res = { ok: false, error: 'network' }; }
  btn.disabled = false; btn.textContent = 'تسجيل';
  if (res && res.ok) {
    store.set(WELCOME_KEY, { name, phone, ts: Date.now() });
    $('#welcomeName').textContent = name.split(' ')[0];
    $('#welcomeForm').hidden = true;
    $('#welcomeSuccess').hidden = false;
  } else if (res && res.offline) {
    store.set(WELCOME_KEY, { name, phone, ts: Date.now(), pending: true });
    $('#welcomeName').textContent = name.split(' ')[0];
    $('#welcomeForm').hidden = true;
    $('#welcomeSuccess').hidden = false;
    toast('التسجيل اتحفظ مبدئيًا على جهازك (الداتا لسه مش متوصلة).');
  } else {
    err.textContent = 'حصلت مشكلة في التسجيل، جرّب تاني بعد شوية.';
  }
});

/* ---------- booking ---------- */
function todayISO() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}
function prepareBooking() {
  const day = $('#bDay');
  if (day && !day.value) { day.min = todayISO(); day.value = todayISO(); }
  const sel = $('#bTime');
  if (sel && !sel.options.length) {
    sel.innerHTML = '<option value="">اختار الساعة</option>' +
      CONFIG.slots.map(s => '<option value="' + s + '">' + s + '</option>').join('');
  }
  const saved = store.get(WELCOME_KEY);
  if (saved) {
    if (!$('#bName').value && saved.name) $('#bName').value = saved.name;
    if (!$('#bPhone').value && saved.phone) $('#bPhone').value = saved.phone;
  }
}
$('#bookingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const day = $('#bDay').value;
  const time = $('#bTime').value;
  const name = $('#bName').value.trim();
  const phone = normalizePhone($('#bPhone').value);
  const subject = $('#bSubject').value.trim();
  const err = $('#bookingError');
  err.textContent = '';
  if (!day) { err.textContent = 'اختار اليوم.'; return; }
  if (!time) { err.textContent = 'اختار الساعة.'; return; }
  if (name.length < 2) { err.textContent = 'اكتب اسمك.'; return; }
  if (!validPhone(phone)) { err.textContent = 'رقم الموبايل مش صح.'; return; }
  if (subject.length < 3) { err.textContent = 'اكتب موضوع الاستشارة.'; return; }
  if (looksLikeSpam($('#bookingForm'))) { err.textContent = 'جرّب تاني بعد لحظة.'; return; }
  const btn = $('#bookingSubmit');
  btn.disabled = true; btn.textContent = 'جاري الإرسال...';
  let res = { ok: false };
  try {
    res = await sendData({ type: 'booking', name, phone, day, time, subject, page: location.pathname });
  } catch (ex) { res = { ok: false, error: 'network' }; }
  btn.disabled = false; btn.textContent = 'تأكيد الحجز';
  if (res && (res.ok || res.offline)) {
    $('#bookingForm').hidden = true;
    $('#bookingSuccess').hidden = false;
    $('#bookingSummary').textContent = name + ' — يوم ' + day + ' الساعة ' + time;
    $('#bookingWa').href = waLink(
      'السلام عليكم أستاذ تامر، أنا ' + name + '. حجزت ميعاد استشارة يوم ' + day +
      ' الساعة ' + time + '. الموضوع: ' + subject + '.'
    );
    if (res.offline) toast('الطلب اتحفظ مبدئيًا (الداتا لسه مش متوصلة).');
  } else {
    err.textContent = 'مشكلة في إرسال الحجز، جرّب تاني أو احجز على واتساب.';
  }
});

/* ---------- links, nav, animations ---------- */
function wireLinks() {
  const link = waLink();
  ['waHero', 'waStrip', 'waContact', 'waFab'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = link;
  });
  if (CONFIG.demo) {
    const bar = $('#demoBar');
    if (bar && store.get('tfs_demo_hidden') !== true) bar.hidden = false;
    $('#demoClose') && $('#demoClose').addEventListener('click', () => {
      $('#demoBar').hidden = true; store.set('tfs_demo_hidden', true);
    });
  }
  $('#year').textContent = new Date().getFullYear();
}

const navToggle = $('#navToggle'), nav = $('#nav');
navToggle && navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  navToggle && navToggle.setAttribute('aria-expanded', 'false');
}));

const header = $('.site-header');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
  : null;
$$('[data-reveal]').forEach(el => { io ? io.observe(el) : el.classList.add('in'); });

/* ---------- boot ---------- */
renderSound();
wireLinks();
prepareBooking();
maybeWelcome();
