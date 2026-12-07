/* ==========================================================
   For Apu, from Apshora
   Three little pages, one big sorry, and a hundred reasons.
   ========================================================== */

const reasons = [
  "You are my Apu, and that alone is one of the biggest blessings of my life.",
  "You make even ordinary days feel softer just by being there.",
  "You understand me in ways I don't always know how to explain.",
  "You have a heart that cares so deeply, even when you're hurt.",
  "You make our home feel warmer just by being in it.",
  "I love how you can be strong and gentle at the same time.",
  "You always notice the little things that others miss.",
  "You have a smile that can calm my whole world.",
  "You make me feel safe just by being my sister.",
  "You listen to me, even when my words come out messy.",
  "You have a way of making me laugh when I need it most.",
  "You are beautiful inside and out, in ways you don't even see.",
  "You inspire me to be a better person without even trying.",
  "You have a kindness that stays with people.",
  "You make memories feel special just by being part of them.",
  "You are the person I can be completely myself around.",
  "You care in a way that is rare and real.",
  "You have a laugh that I never get tired of hearing.",
  "You make hard days feel a little less heavy.",
  "You are one of the most important people in my life.",
  "You have a beautiful soul, Apu.",
  "You always try your best, even when things are tough.",
  "You make me proud to be your little sister.",
  "You have a way of making people feel seen.",
  "You give the best kind of comfort without even saying much.",
  "You are thoughtful in ways that touch my heart.",
  "You make life sweeter just by being you.",
  "You have taught me so much without even realizing it.",
  "You are my safe place on stormy days.",
  "You make me feel loved in the smallest moments.",
  "You have a magic in you that makes everything brighter.",
  "You are patient with me, even when I don't deserve it.",
  "You have the cutest reactions and they make me smile.",
  "You make ordinary moments turn into precious memories.",
  "You are someone I can always look up to.",
  "You care about people with your whole heart.",
  "You make me feel like I belong.",
  "You have a strength I admire so much.",
  "You are irreplaceable. There is no one like you.",
  "You make my world feel less lonely.",
  "You have a way of making everything feel okay again.",
  "You are honest and real, and I love that about you.",
  "You make me want to protect your smile forever.",
  "You deserve all the happiness in the world.",
  "You have a warmth that feels like home.",
  "You make even silence feel comfortable.",
  "You are the kind of sister people wish for.",
  "You have a heart that forgives, and that is beautiful.",
  "You make my childhood and my life so much richer.",
  "You are my built-in best friend.",
  "You make me feel understood when no one else does.",
  "You have dreams that deserve to come true.",
  "You make me laugh at the most random things.",
  "You are precious to me, more than I can ever say.",
  "You have a gentle way of caring that means everything.",
  "You make me feel brave just knowing you're there.",
  "You are the person I want to share good news with first.",
  "You have a lovely way of making things feel special.",
  "You make me grateful every single day.",
  "You are the reason so many of my memories are happy.",
  "You have a voice that can comfort me instantly.",
  "You make me feel like I matter.",
  "You are wonderfully you, and that is more than enough.",
  "You have a spark that makes you unforgettable.",
  "You make family feel like the best place to be.",
  "You are someone I never want to lose.",
  "You have a beautiful way of loving people.",
  "You make me smile even when I'm trying to be mad.",
  "You are my forever person, Apu.",
  "You have a heart that deserves to be handled gently.",
  "You make every celebration more fun.",
  "You are worth every effort, every apology, every hug.",
  "You have been there for me in ways I'll never forget.",
  "You make me believe in love that lasts.",
  "You are the older sister I thank the universe for.",
  "You have a smile that deserves to never fade.",
  "You make my life feel fuller.",
  "You are loved more than you know.",
  "You have a place in my heart that no one else can fill.",
  "You make even boring moments feel like an adventure.",
  "You are strong in ways that amaze me.",
  "You have the kind of love that makes people better.",
  "You make me feel lucky to be your sister.",
  "You are a gift I never want to take for granted.",
  "You have a way of shining without even trying.",
  "You make my heart feel at home.",
  "You are someone I will always care about, no matter what.",
  "You have a sweetness that makes the world nicer.",
  "You make me want to be more thoughtful and kind.",
  "You are the best Apu I could ever ask for.",
  "You have a beautiful heart, even when it's hurting.",
  "You make life feel less scary.",
  "You are more special to me than words can hold.",
  "You have given me love I will carry forever.",
  "You make me thankful that we are sisters.",
  "You are one of my biggest reasons to smile.",
  "You have a soul that feels like sunshine.",
  "You make every day a little brighter just by existing.",
  "You are loved by me today, tomorrow, and always.",
  "Because you are you, Apu — and there will never be another you."
];

const noteEmojis = ["💙","✨","🌸","💌","🫶","🌷","💖","🌙","🧸","💗","🌼","🦋","💞","🥺","🌟","🍓","🎀","💫","🤍","🌈"];

const brightestMessage = "This star shines the brightest, just like you shine the brightest in my eyes.";

const finalePhotos = {
  her: 'images/her.png',
  eyes: 'images/her-eyes.png'
};

const finaleState = {
  revealed: false,
  loaded: {},
  promises: {}
};

const state = {
  currentPage: 'sky',
  visited: new Set(),
  sorryRainStarted: false,
  starsBuilt: false
};

function $(id) { return document.getElementById(id); }

function showPage(name) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(p => {
    if (p.id === `page-${name}`) {
      p.classList.add('active');
      p.classList.remove('leaving');
    } else if (p.classList.contains('active')) {
      p.classList.remove('active');
      p.classList.add('leaving');
      setTimeout(() => p.classList.remove('leaving'), 950);
    } else {
      p.classList.remove('active', 'leaving');
    }
  });
  state.currentPage = name;
  // Scroll star page to top when entering
  if (name === 'stars') {
    const sp = $('page-stars');
    sp.scrollTop = 0;
  }
}

/* ==================== PAGE 1: SKY ==================== */
function buildClouds() {
  const layer = $('clouds-layer');
  const cloudSVG = (w, h) => `
    <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="currentColor">
        <ellipse cx="60" cy="78" rx="38" ry="26"/>
        <ellipse cx="100" cy="66" rx="44" ry="34"/>
        <ellipse cx="145" cy="78" rx="34" ry="24"/>
        <rect x="40" y="72" width="120" height="32" rx="16"/>
      </g>
    </svg>`;

  const configs = [
    { top: 6,  left: -5,  w: 260, dur: 55, delay: 0,  opacity: 0.95, bob: true,  bobDur: 6 },
    { top: 14, left: 18,  w: 180, dur: 48, delay: -10, opacity: 0.8,  bob: true,  bobDur: 7 },
    { top: 10, left: 55,  w: 320, dur: 65, delay: -25, opacity: 0.85, bob: true,  bobDur: 8 },
    { top: 22, left: 72,  w: 200, dur: 52, delay: -5,  opacity: 0.75, bob: true,  bobDur: 6.5 },
    { top: 28, left: 5,   w: 150, dur: 44, delay: -18, opacity: 0.7,  bob: true,  bobDur: 5.5 },
    { top: 18, left: 38,  w: 140, dur: 50, delay: -30, opacity: 0.65, bob: true,  bobDur: 7.5 },
    { top: 5,  left: 82,  w: 170, dur: 58, delay: -12, opacity: 0.72, bob: true,  bobDur: 6.2 },
    { top: 32, left: 42,  w: 230, dur: 60, delay: -35, opacity: 0.55, bob: true,  bobDur: 8.5 },
    { top: 36, left: 78,  w: 160, dur: 46, delay: -8,  opacity: 0.6,  bob: true,  bobDur: 5.8 },
    { top: 24, left: 88,  w: 130, dur: 42, delay: -22, opacity: 0.68, bob: true,  bobDur: 7.2 },
    { top: 40, left: 12,  w: 190, dur: 54, delay: -40, opacity: 0.5,  bob: true,  bobDur: 6.8 },
    { top: 8,  left: 32,  w: 120, dur: 40, delay: -15, opacity: 0.6,  bob: true,  bobDur: 5.2 }
  ];

  configs.forEach((c, i) => {
    const cloud = document.createElement('div');
    cloud.className = 'cloud' + (c.bob ? ' bob' : '');
    cloud.style.top = c.top + '%';
    cloud.style.left = c.left + '%';
    cloud.style.width = c.w + 'px';
    cloud.style.height = (c.w * 0.55) + 'px';
    cloud.style.opacity = c.opacity;
    cloud.style.animationDuration = c.dur + 's';
    cloud.style.animationDelay = c.delay + 's';
    cloud.style.setProperty('--drift', (30 + (i % 3) * 20) + 'px');
    cloud.innerHTML = cloudSVG(c.w, c.w * 0.55);
    const svg = cloud.querySelector('svg');
    if (svg && c.bob) {
      svg.style.animationDuration = c.bobDur + 's';
      svg.style.animationDelay = (i * 0.3) + 's';
    }
    layer.appendChild(cloud);
  });
}

function buildSkySparkles() {
  const layer = $('sky-sparkles');
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    const size = 4 + Math.random() * 7;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 70 + '%';
    s.style.animationDuration = (2.5 + Math.random() * 3.5) + 's';
    s.style.animationDelay = (Math.random() * 4) + 's';
    layer.appendChild(s);
  }
}

function planeSVG(colorMain, colorAccent) {
  return `
  <svg class="plane-svg" viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="pg${colorMain.replace('#','')}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:${colorAccent}"/>
        <stop offset="100%" style="stop-color:${colorMain}"/>
      </linearGradient>
    </defs>
    <g>
      <ellipse cx="58" cy="36" rx="46" ry="14" fill="url(#pg${colorMain.replace('#','')})"/>
      <path d="M18 36 L4 26 L8 36 L4 46 Z" fill="${colorMain}"/>
      <path d="M70 28 L98 10 L102 14 L82 34 Z" fill="${colorAccent}" opacity="0.95"/>
      <path d="M68 44 L96 58 L100 54 L80 40 Z" fill="${colorMain}" opacity="0.95"/>
      <path d="M30 30 L52 16 L58 18 L44 32 Z" fill="${colorAccent}" opacity="0.9"/>
      <ellipse cx="92" cy="36" rx="14" ry="10" fill="${colorAccent}"/>
      <ellipse cx="96" cy="34" rx="7" ry="6" fill="#d9f3ff" opacity="0.9"/>
      <circle cx="100" cy="39" r="2.5" fill="#5a7a8a"/>
      <path d="M46 38 Q58 46 72 38" stroke="rgba(255,255,255,0.45)" stroke-width="2" fill="none"/>
      <g class="propeller">
        <ellipse cx="106" cy="36" rx="3" ry="10" fill="#e8f4ff" opacity="0.85"/>
        <ellipse cx="106" cy="36" rx="10" ry="3" fill="#e8f4ff" opacity="0.85"/>
        <circle cx="106" cy="36" r="2.5" fill="#7aa6c2"/>
      </g>
    </g>
  </svg>`;
}

const planeMessages = [
  "I'm sorry, Apu",
  "I miss your smile",
  "Please forgive me",
  "You mean so much to me",
  "I never meant to hurt you",
  "You are my favorite person",
  "I love you, Apu",
  "Can we be okay again?",
  "My heart feels heavy",
  "I made this for you",
  "You deserve all the love",
  "I'm really, really sorry",
  "You are precious to me",
  "I hate that I hurt you",
  "Sending you a big hug",
  "Please open my little gift"
];

const planeColors = [
  { main: '#6fb6e6', accent: '#a8dbff' },
  { main: '#7bc4f0', accent: '#b9e6ff' },
  { main: '#5faee0', accent: '#9fd4ff' },
  { main: '#8acdf2', accent: '#c4ecff' },
  { main: '#74bce8', accent: '#aee0ff' }
];

function spawnPlane(index) {
  const layer = $('planes-layer');
  const wrap = document.createElement('div');
  wrap.className = 'plane-wrap';
  const msg = planeMessages[index % planeMessages.length];
  const color = planeColors[index % planeColors.length];
  const top = 8 + (index % 7) * 9 + (Math.random() * 4);
  const duration = 18 + Math.random() * 10;
  const scale = 0.78 + Math.random() * 0.35;
  wrap.style.top = top + '%';
  wrap.style.animationDuration = duration + 's';
  wrap.style.transform = `scale(${scale})`;
  wrap.style.zIndex = Math.round(10 + (1 - scale) * 10);

  wrap.innerHTML = `
    ${planeSVG(color.main, color.accent)}
    <div class="plane-banner">${msg}</div>
  `;
  layer.appendChild(wrap);

  // Schedule message drops from this plane
  scheduleDropsForPlane(wrap, duration);

  // Remove after animation and respawn
  setTimeout(() => {
    wrap.remove();
  }, duration * 1000 + 200);
}

function scheduleDropsForPlane(planeEl, duration) {
  const dropCount = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < dropCount; i++) {
    const delay = (duration * 1000) * (0.18 + Math.random() * 0.55);
    setTimeout(() => {
      if (!planeEl.isConnected || state.currentPage !== 'sky') return;
      createSkyDrop(planeEl);
    }, delay);
  }
}

const skyDropMessages = ["I'm sorry", "forgive me?", "I love you Apu", "I miss you", "so sorry", "please?", "💙", "🤍", "Apu...", "my sorry"];

function createSkyDrop(planeEl) {
  const layer = $('drops-layer');
  const rect = planeEl.getBoundingClientRect();
  const drop = document.createElement('div');
  const isHeart = Math.random() > 0.55;
  const text = skyDropMessages[Math.floor(Math.random() * skyDropMessages.length)];
  drop.className = 'msg-drop' + (isHeart && (text === '💙' || text === '🤍') ? ' heart' : '');
  drop.textContent = text;
  const left = Math.min(window.innerWidth - 120, Math.max(20, rect.left + 40 + Math.random() * 80));
  drop.style.left = left + 'px';
  drop.style.top = Math.max(40, rect.top + 30) + 'px';
  drop.style.setProperty('--rot', ((Math.random() - 0.5) * 18) + 'deg');
  const size = 14 + Math.random() * 10;
  drop.style.fontSize = size + 'px';
  const fallDur = 6 + Math.random() * 5;
  drop.style.animationDuration = fallDur + 's';
  layer.appendChild(drop);
  setTimeout(() => drop.remove(), fallDur * 1000 + 200);
}

let planeInterval = null;
function startPlanes() {
  // Spawn initial batch staggered
  for (let i = 0; i < 6; i++) {
    setTimeout(() => spawnPlane(i), i * 2200);
  }
  let nextIndex = 6;
  planeInterval = setInterval(() => {
    if (state.currentPage !== 'sky') return;
    spawnPlane(nextIndex++);
    // occasionally spawn an extra one
    if (Math.random() > 0.6) {
      setTimeout(() => { if (state.currentPage === 'sky') spawnPlane(nextIndex++); }, 1200);
    }
  }, 3200);
}

/* ==================== PAGE 2: SORRY ==================== */
const sorryPhrases = [
  "I'm sorry", "I'm so sorry", "I'm really sorry", "sorry Apu", "I didn't mean to",
  "please forgive me", "I'm sorryyy", "I feel awful", "I messed up", "I'm truly sorry",
  "my bad, Apu", "I regret it", "I miss us", "forgive me", "so so sorry"
];
const sorryHearts = ["❤", "💗", "💖", "💕", "❤️", "💘", "🩷", "♡"];

function spawnSorryDrop() {
  const layer = $('rain-layer');
  const el = document.createElement('div');
  const isHeart = Math.random() > 0.45;
  if (isHeart) {
    el.className = 'sorry-drop heart-drop';
    el.textContent = sorryHearts[Math.floor(Math.random() * sorryHearts.length)];
    el.style.fontSize = (18 + Math.random() * 26) + 'px';
  } else {
    el.className = 'sorry-drop';
    el.textContent = sorryPhrases[Math.floor(Math.random() * sorryPhrases.length)];
    el.style.fontSize = (14 + Math.random() * 14) + 'px';
  }
  el.style.left = Math.random() * 100 + '%';
  el.style.setProperty('--rot', ((Math.random() - 0.5) * 20) + 'deg');
  const dur = 6 + Math.random() * 6;
  el.style.animationDuration = dur + 's';
  layer.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 200);
}

function spawnFloatHeart() {
  const layer = $('float-hearts-layer');
  const el = document.createElement('div');
  el.className = 'float-heart';
  el.textContent = sorryHearts[Math.floor(Math.random() * sorryHearts.length)];
  el.style.left = Math.random() * 100 + '%';
  el.style.fontSize = (16 + Math.random() * 26) + 'px';
  const dur = 7 + Math.random() * 6;
  el.style.animationDuration = dur + 's';
  layer.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 200);
}

function balloonSVG(color1, color2) {
  const id = 'b' + Math.random().toString(36).slice(2, 8);
  return `
  <svg viewBox="0 0 100 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="${id}" cx="35%" cy="30%" r="65%">
        <stop offset="0%" style="stop-color:${color1}"/>
        <stop offset="100%" style="stop-color:${color2}"/>
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="52" rx="38" ry="48" fill="url(#${id})"/>
    <ellipse cx="38" cy="38" rx="8" ry="12" fill="rgba(255,255,255,0.45)"/>
    <path d="M43 98 L50 108 L57 98 Z" fill="${color2}"/>
    <path d="M50 108 Q45 128 52 142 Q58 156 50 168" stroke="#b88992" stroke-width="1.5" fill="none"/>
  </svg>`;
}

const balloonColors = [
  ['#ffb3c6', '#e84a5f'],
  ['#ff9eb2', '#d93a54'],
  ['#ffc2d1', '#f0607a'],
  ['#ff8fa3', '#d62839'],
  ['#ffd1dc', '#e85a70'],
  ['#ffb8c9', '#e04860']
];

function spawnBalloon() {
  const layer = $('balloons-layer');
  const el = document.createElement('div');
  el.className = 'balloon-float';
  const colors = balloonColors[Math.floor(Math.random() * balloonColors.length)];
  const w = 55 + Math.random() * 45;
  el.style.width = w + 'px';
  el.style.height = (w * 1.7) + 'px';
  el.style.left = Math.random() * 100 + '%';
  const dur = 10 + Math.random() * 8;
  el.style.animationDuration = dur + 's';
  el.innerHTML = balloonSVG(colors[0], colors[1]);
  const svg = el.querySelector('svg');
  if (svg) {
    svg.style.animationDuration = (2.5 + Math.random() * 2) + 's';
  }
  layer.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 200);
}

let sorryIntervals = [];
function startSorryRain() {
  if (state.sorryRainStarted) return;
  state.sorryRainStarted = true;

  // Initial burst
  for (let i = 0; i < 18; i++) {
    setTimeout(spawnSorryDrop, i * 250);
  }
  for (let i = 0; i < 10; i++) {
    setTimeout(spawnFloatHeart, i * 400);
  }
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnBalloon, i * 600);
  }

  sorryIntervals.push(setInterval(spawnSorryDrop, 700));
  sorryIntervals.push(setInterval(spawnFloatHeart, 900));
  sorryIntervals.push(setInterval(spawnBalloon, 1200));

  // Bring in the capybara
  setTimeout(() => {
    const capy = $('capy-wrap');
    capy.classList.add('walk-in');
    setTimeout(() => {
      capy.classList.remove('walk-in');
      capy.classList.add('arrived');
      $('sorry-actions').classList.add('show');
      // Show gift balloon after capy arrives
      setTimeout(() => {
        $('gift-balloon-wrap').classList.add('show');
      }, 1200);
    }, 2800);
  }, 800);
}

function triggerGiftBalloon() {
  const wrap = $('gift-balloon-wrap');
  const capy = $('capy-wrap');
  if (wrap.classList.contains('popped') || capy.classList.contains('catching')) return;

  // The capybara springs up to catch the balloon...
  capy.classList.add('catching');

  // ...and catches it at the top of the jump.
  setTimeout(() => {
    wrap.classList.add('popped');
    burstTinyHearts();
  }, 620);

  // Let the happy little capybara linger before the stars appear.
  setTimeout(() => {
    showPage('stars');
    buildStarsPage();
  }, 2000);
}

function burstTinyHearts() {
  const wrap = $('gift-balloon-wrap');
  const rect = wrap.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 3;
  for (let i = 0; i < 14; i++) {
    const h = document.createElement('div');
    h.textContent = ['❤','💗','💖','💕'][Math.floor(Math.random()*4)];
    h.style.position = 'fixed';
    h.style.left = cx + 'px';
    h.style.top = cy + 'px';
    h.style.fontSize = (16 + Math.random() * 16) + 'px';
    h.style.pointerEvents = 'none';
    h.style.zIndex = '999';
    h.style.transition = 'transform 900ms ease-out, opacity 900ms ease-out';
    document.body.appendChild(h);
    const angle = (Math.PI * 2 * i) / 14;
    const dist = 60 + Math.random() * 80;
    requestAnimationFrame(() => {
      h.style.transform = `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px) scale(${0.6 + Math.random()*0.6})`;
      h.style.opacity = '0';
    });
    setTimeout(() => h.remove(), 950);
  }
}

/* ==================== PAGE 3: STARS ==================== */
function buildStarField() {
  const layer = $('twinkle-layer');
  const count = window.innerWidth < 600 ? 140 : 220;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    s.className = 'twinkle-star';
    const big = Math.random() > 0.9;
    const size = big ? (3 + Math.random() * 3.5) : (1 + Math.random() * 2.6);
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDuration = (2 + Math.random() * 4.5) + 's';
    s.style.animationDelay = (Math.random() * 6) + 's';
    layer.appendChild(s);
  }
}

function starSVG() {
  return `
  <svg class="star-icon" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="sg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style="stop-color:#fff7b8"/>
        <stop offset="100%" style="stop-color:#ffc94a"/>
      </linearGradient>
    </defs>
    <path class="star-shape" d="M30 6 L36.2 20.4 L52 21.5 L39.8 31.8 L43.8 47 L30 37.6 L16.2 47 L20.2 31.8 L8 21.5 L23.8 20.4 Z" fill="url(#sg)"/>
    <path d="M30 10 L35 21.5 L47 22.4 L37.8 30.2 L40.8 41.5 L30 34.5 L19.2 41.5 L22.2 30.2 L13 22.4 L25 21.5 Z" fill="rgba(255,255,255,0.35)"/>
  </svg>`;
}

function buildStarsPage() {
  if (state.starsBuilt) return;
  state.starsBuilt = true;
  buildStarField();
  renderReasonStars();
  preloadFinalePhotos();
}

function renderReasonStars() {
  const field = $('stars-field');
  field.innerHTML = '';

  const vw = window.innerWidth;
  let cols, cellH, sizeMin, sizeMax;
  if (vw < 480) { cols = 6; cellH = 104; sizeMin = 24; sizeMax = 48; }
  else if (vw < 700) { cols = 7; cellH = 116; sizeMin = 26; sizeMax = 52; }
  else if (vw < 1000) { cols = 9; cellH = 132; sizeMin = 28; sizeMax = 58; }
  else { cols = 11; cellH = 150; sizeMin = 32; sizeMax = 68; }

  const startY = vw < 480 ? 220 : 270;
  const rows = Math.ceil(reasons.length / cols);
  const cellW = 100 / cols;

  field.style.height = (startY + rows * cellH) + 'px';

  reasons.forEach((reason, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;

    // scatter the stars like a real messy sky
    const jitterX = (Math.random() - 0.5) * cellW * 0.6;
    const jitterY = (Math.random() - 0.5) * cellH * 0.6;
    const left = cellW * (col + 0.5) + jitterX;
    const top = startY + cellH * (row + 0.5) + jitterY;
    const size = sizeMin + Math.random() * (sizeMax - sizeMin);

    const btn = document.createElement('button');
    btn.className = 'star-btn';
    btn.setAttribute('aria-label', `Open reason ${i + 1}`);
    btn.dataset.index = i;
    if (state.visited.has(i)) btn.classList.add('visited');

    btn.style.left = left + '%';
    btn.style.top = top + 'px';
    btn.style.width = size + 'px';
    btn.style.height = size + 'px';
    btn.style.marginLeft = (-size / 2) + 'px';
    btn.style.marginTop = (-size / 2) + 'px';

    btn.innerHTML = `
      <span class="star-glow"></span>
      ${starSVG()}
      <span class="star-num">${i + 1}</span>
    `;

    // give each star its own tilt and twinkle rhythm
    const icon = btn.querySelector('.star-icon');
    if (icon) icon.style.transform = `rotate(${(Math.random() - 0.5) * 44}deg)`;
    const glow = btn.querySelector('.star-glow');
    if (glow) glow.style.animationDelay = (Math.random() * 3.5) + 's';

    btn.addEventListener('click', () => openNote(i));
    field.appendChild(btn);
  });

  // The one brightest star, shining above the rest
  const bright = document.createElement('button');
  bright.className = 'star-btn brightest';
  bright.setAttribute('aria-label', 'Open the brightest star');
  bright.style.left = '50%';
  bright.style.top = (vw < 480 ? 70 : 84) + 'px';
  bright.innerHTML = `
    <span class="star-glow"></span>
    <span class="star-flare"></span>
    ${starSVG()}
  `;
  bright.addEventListener('click', openBrightestNote);
  field.appendChild(bright);

  updateCounter();
}

function updateCounter() {
  $('stars-found').textContent = state.visited.size;
}

function openNote(index) {
  const reason = reasons[index];
  state.visited.add(index);
  updateCounter();

  // mark star visited
  const star = document.querySelector(`.star-btn[data-index="${index}"]`);
  if (star) star.classList.add('visited');

  $('note-badge').textContent = `★ reason #${index + 1}`;
  $('note-emoji').textContent = noteEmojis[index % noteEmojis.length];
  $('note-title').textContent = index === reasons.length - 1 ? "And one more thing..." : `Reason #${index + 1}`;
  $('note-body').textContent = reason;

  const modal = $('note-modal');
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');

  // little sparkle burst around modal
}

function closeNote() {
  const modal = $('note-modal');
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
}

function openBrightestNote() {
  $('note-badge').textContent = "★ the brightest star";
  $('note-emoji').textContent = "🌟";
  $('note-title').textContent = "The brightest star";
  $('note-body').textContent = brightestMessage;

  const modal = $('note-modal');
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}

/* ==================== FINALE ==================== */
function getFinalePhoto(key) {
  if (finaleState.loaded[key]) return Promise.resolve(finaleState.loaded[key]);
  if (!finaleState.promises[key]) {
    finaleState.promises[key] = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        finaleState.loaded[key] = img;
        resolve(img);
      };
      img.onerror = () => {
        finaleState.promises[key] = null;
        reject(new Error('Could not load ' + key));
      };
      img.src = finalePhotos[key];
    });
  }
  return finaleState.promises[key];
}

function preloadFinalePhotos() {
  Object.keys(finalePhotos).forEach(getFinalePhoto);
}

function sizePhotoCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(rect.width * dpr));
  const ch = Math.max(1, Math.round(rect.height * dpr));
  if (canvas.width !== cw) canvas.width = cw;
  if (canvas.height !== ch) canvas.height = ch;
  return { ctx: canvas.getContext('2d'), cw, ch };
}

function drawPhotoFull(canvas, img) {
  if (!canvas || !img) return;
  if (canvas._revealRAF) {
    cancelAnimationFrame(canvas._revealRAF);
    canvas._revealRAF = null;
  }
  const sized = sizePhotoCanvas(canvas);
  const ctx = sized.ctx;
  ctx.clearRect(0, 0, sized.cw, sized.ch);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, sized.cw, sized.ch);
}

function revealPhoto(canvas, img, opts) {
  if (!canvas || !img) return;
  const options = opts || {};
  const duration = options.duration || 2200;
  const cols = options.cols || 18;
  const delay = options.delay || 0;

  const sized = sizePhotoCanvas(canvas);
  const ctx = sized.ctx;
  const cw = sized.cw;
  const ch = sized.ch;
  ctx.clearRect(0, 0, cw, ch);

  const off = document.createElement('canvas');
  off.width = cw;
  off.height = ch;
  const octx = off.getContext('2d');
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'high';
  octx.drawImage(img, 0, 0, cw, ch);

  // break the picture into little text-like blocks and reveal them in a messy order
  const tileW = cw / cols;
  const rows = Math.max(1, Math.round(ch / tileW));
  const tileH = ch / rows;
  const tiles = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) tiles.push([c, r]);
  }
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = tiles[i];
    tiles[i] = tiles[j];
    tiles[j] = t;
  }

  if (canvas._revealRAF) cancelAnimationFrame(canvas._revealRAF);
  const start = performance.now() + delay;
  const perTile = duration / tiles.length;
  let drawn = 0;

  function step(now) {
    if (now < start) {
      canvas._revealRAF = requestAnimationFrame(step);
      return;
    }
    const target = Math.min(tiles.length, Math.floor((now - start) / perTile) + 1);
    for (; drawn < target; drawn++) {
      const tile = tiles[drawn];
      const sx = Math.floor(tile[0] * tileW);
      const sy = Math.floor(tile[1] * tileH);
      const ex = Math.min(cw, Math.ceil((tile[0] + 1) * tileW));
      const ey = Math.min(ch, Math.ceil((tile[1] + 1) * tileH));
      ctx.drawImage(off, sx, sy, ex - sx, ey - sy, sx, sy, ex - sx, ey - sy);
    }
    if (drawn < tiles.length) {
      canvas._revealRAF = requestAnimationFrame(step);
    } else {
      canvas._revealRAF = null;
    }
  }
  canvas._revealRAF = requestAnimationFrame(step);
}

function openFinale() {
  if (finaleState.revealed) return;
  finaleState.revealed = true;

  const btn = $('sunheart-btn');
  const gallery = $('finale-gallery');
  btn.classList.add('opened');
  btn.setAttribute('aria-expanded', 'true');
  gallery.classList.add('show');
  gallery.setAttribute('aria-hidden', 'false');

  const herCanvas = $('photo-canvas-her');
  const eyesCanvas = $('photo-canvas-eyes');

  Promise.all([getFinalePhoto('her'), getFinalePhoto('eyes')])
    .then((photos) => {
      requestAnimationFrame(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          drawPhotoFull(herCanvas, photos[0]);
          drawPhotoFull(eyesCanvas, photos[1]);
        } else {
          revealPhoto(herCanvas, photos[0], { duration: 2600, cols: 18, delay: 140 });
          revealPhoto(eyesCanvas, photos[1], { duration: 2000, cols: 22, delay: 650 });
        }
      });
    })
    .catch(() => {});

  setTimeout(() => {
    if (gallery.scrollIntoView) {
      gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 220);
}

/* ==================== WIRING ==================== */
function init() {
  buildClouds();
  buildSkySparkles();
  startPlanes();

  $('open-btn').addEventListener('click', () => {
    showPage('sorry');
    startSorryRain();
  });

  $('gift-balloon').addEventListener('click', triggerGiftBalloon);

  $('sunheart-btn').addEventListener('click', openFinale);

  $('note-back-btn').addEventListener('click', closeNote);
  $('note-close').addEventListener('click', closeNote);
  $('note-backdrop').addEventListener('click', closeNote);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNote();
  });

  let starResizeTimer;
  let finaleResizeTimer;
  window.addEventListener('resize', () => {
    if (state.starsBuilt) {
      clearTimeout(starResizeTimer);
      starResizeTimer = setTimeout(renderReasonStars, 250);
    }
    if (finaleState.revealed) {
      clearTimeout(finaleResizeTimer);
      finaleResizeTimer = setTimeout(() => {
        drawPhotoFull($('photo-canvas-her'), finaleState.loaded.her);
        drawPhotoFull($('photo-canvas-eyes'), finaleState.loaded.eyes);
      }, 300);
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
