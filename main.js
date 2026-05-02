/* ============================================================
   Frontier Cascadia — main.js
   Vanilla JS + GSAP ScrollTrigger
   ============================================================ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

/* ── Mobile nav ──────────────────────────────────────────── */
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileMenu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    })
  );
}

/* ── Scrolled nav ────────────────────────────────────────── */
const nav = document.querySelector('.nav');
if (nav) {
  ScrollTrigger.create({
    start: 'top -60',
    onUpdate: self => nav.classList.toggle('scrolled', self.progress > 0),
  });
}

/* ── Countdown timer ─────────────────────────────────────── */
(function countdown() {
  const target = new Date('2026-09-19T08:30:00-07:00');
  const els = {
    d: document.getElementById('cd-days'),
    h: document.getElementById('cd-hours'),
    m: document.getElementById('cd-mins'),
    s: document.getElementById('cd-secs'),
  };
  if (!els.d) return;
  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      Object.values(els).forEach(el => { if (el) el.textContent = '00'; });
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2, '0');
    if (els.d) els.d.textContent = pad(d);
    if (els.h) els.h.textContent = pad(h);
    if (els.m) els.m.textContent = pad(m);
    if (els.s) els.s.textContent = pad(s);
    setTimeout(tick, 1000);
  }
  tick();
})();

/* ── Stats count-up ──────────────────────────────────────── */
document.querySelectorAll('[data-count]').forEach(el => {
  const end = parseFloat(el.dataset.count);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const decimals = String(end).includes('.') ? 1 : 0;
  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      gsap.fromTo({ val: 0 }, { val: end, duration: 2, ease: 'power2.out',
        onUpdate: function() {
          el.textContent = prefix + this.targets()[0].val.toFixed(decimals) + suffix;
        }
      });
    },
  });
});

/* ── Hero entrance ───────────────────────────────────────── */
gsap.from('.hero-left', { opacity: 0, y: 40, duration: 1, ease: 'power3.out', delay: 0.2 });
gsap.from('.hero-right', { opacity: 0, y: 40, duration: 1, ease: 'power3.out', delay: 0.5 });

/* ── Generic section reveals ─────────────────────────────── */
document.querySelectorAll(
  '.section-label, .section-title, .section-lead, ' +
  '.prize-card, .format-card, .faq-item, .stat-block'
).forEach((el, i) => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    opacity: 0, y: 30, duration: 0.7,
    delay: (i % 4) * 0.07,
    ease: 'power2.out',
  });
});

/* ══════════════════════════════════════════════════════════
   MULTI-DEVICE 3D SCROLL SCENE
   ══════════════════════════════════════════════════════════ */
(function devicesScene() {
  const stage = document.getElementById('devices-scroll');
  if (!stage) return;

  /* ── device ids in order ── */
  const IDS = ['dev-macbook', 'dev-iphone', 'dev-imac', 'dev-tv', 'dev-pc', 'dev-claude'];
  const CAP = ['dc-mac', 'dc-iph', 'dc-imac', 'dc-tv', 'dc-pc', 'dc-cld'];
  const devs = IDS.map(id => document.getElementById(id));
  const caps = CAP.map(id => document.getElementById(id));

  /* ── initial states ── */
  /* MacBook: isometric open, centered */
  gsap.set(devs[0], { opacity: 1, rotateX: 22, rotateY: 55, rotateZ: -6, scale: 0.72 });
  gsap.set(caps[0], { opacity: 1 });

  /* all others hidden, pre-spun to the right */
  [1, 2, 3, 4, 5].forEach(i => {
    gsap.set(devs[i], { opacity: 0, rotateY: 80, scale: 0.85 });
    gsap.set(caps[i], { opacity: 0 });
  });

  /* PC starts more oblique so side face visible on entry */
  gsap.set(devs[4], { opacity: 0, rotateY: -45, scale: 0.85 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: 'top top',
      end: '+=10000',
      pin: true,
      scrub: 1.8,
      anticipatePin: 1,
    }
  });

  /*
    Timeline segments — each transition:
      1. flatten current device (rotateY → -90, opacity → 0, scale → 0.7)
      2. simultaneously unfold next device (rotateY 80 → 0, opacity 0 → 1, scale → target)
      3. captions cross-fade

    Segment positions (scrub units):
      Mac rest  0 – 3
      Mac→iPh   3 – 5.5
      iPh rest  5.5 – 8
      iPh→iMac  8 – 10.5
      iMac rest 10.5 – 13
      iMac→TV   13 – 15.5
      TV rest   15.5 – 18
      TV→PC     18 – 20.5
      PC rest   20.5 – 23
      PC→Cld    23 – 25.5
      Cld rest  25.5 – 28
  */

  function transition(from, to, fromTarget, toTarget, startT, dur) {
    const half = dur * 0.55;
    /* spin-out current */
    tl.to(devs[from], {
      rotateX: 0, rotateY: -90, rotateZ: 0, scale: 0.7, opacity: 0, duration: half, ease: 'power2.in'
    }, startT);
    tl.to(caps[from], { opacity: 0, y: -16, duration: half * 0.7, ease: 'power2.in' }, startT);

    /* spin-in next */
    tl.fromTo(devs[to],
      { rotateX: 0, rotateY: 80, rotateZ: 0, scale: 0.8, opacity: 0 },
      { ...toTarget, opacity: 1, duration: half, ease: 'power2.out' },
      startT + half * 0.45
    );
    tl.fromTo(caps[to],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: half * 0.8, ease: 'power2.out' },
      startT + half * 0.7
    );
  }

  /* Mac initial settle */
  tl.to(devs[0], { rotateX: 16, rotateY: 40, rotateZ: -3, scale: 0.78, duration: 3, ease: 'power1.inOut' }, 0);

  /* 0→1 Mac → iPhone */
  transition(0, 1,
    { rotateX: 16, rotateY: 40, rotateZ: -3, scale: 0.78 },
    { rotateX: -4, rotateY: -22, rotateZ: 3, scale: 1.0 },
    3, 2.5
  );

  /* 1→2 iPhone → iMac */
  transition(1, 2,
    { rotateX: -4, rotateY: -22, rotateZ: 3, scale: 1.0 },
    { rotateX: 14, rotateY: -28, rotateZ: 2, scale: 0.75 },
    8, 2.5
  );

  /* 2→3 iMac → TV */
  transition(2, 3,
    { rotateX: 14, rotateY: -28, rotateZ: 2, scale: 0.75 },
    { rotateX: 10, rotateY: 18, rotateZ: -1, scale: 0.68 },
    13, 2.5
  );

  /* 3→4 TV → PC Tower (reveal side face) */
  transition(3, 4,
    { rotateX: 10, rotateY: 18, rotateZ: -1, scale: 0.68 },
    { rotateX: 8, rotateY: -38, rotateZ: 4, scale: 0.95 },
    18, 2.5
  );

  /* 4→5 PC → Claude Code */
  transition(4, 5,
    { rotateX: 8, rotateY: -38, rotateZ: 4, scale: 0.95 },
    { rotateX: 6, rotateY: 12, rotateZ: -2, scale: 0.84 },
    23, 2.5
  );

  /* final rest — slight float */
  tl.to(devs[5], { rotateX: 4, rotateY: 8, duration: 2.5, ease: 'power1.inOut' }, 25.5);
})();

/* ── Netlify forms ────────────────────────────────────────── */
function setupNetlifyForm(formId, successId) {
  const form = document.getElementById(formId);
  const success = document.getElementById(successId);
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new URLSearchParams(new FormData(form));
    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      form.style.display = 'none';
      if (success) success.style.display = 'block';
    } catch {
      alert('Something went wrong. Please try again.');
    }
  });
}

setupNetlifyForm('notify-form', 'notify-success');
setupNetlifyForm('apply-form', 'apply-success');
setupNetlifyForm('contact-form', 'contact-success');

/* ── FAQ accordion ───────────────────────────────────────── */
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  if (!q || !a) return;
  q.addEventListener('click', () => {
    const open = item.classList.toggle('open');
    a.style.maxHeight = open ? a.scrollHeight + 'px' : '0';
  });
});
