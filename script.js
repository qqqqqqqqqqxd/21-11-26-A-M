// Ponlo en `true` si quieres probar hoy mismo el 30 nov y el 1 dic;
// vuelve a dejarlo en `false` antes de subirlo a GitHub.
const MODO_PRUEBA = false;

const ANIO = 2026;
const TOTAL_DIAS = 31;

/* =====================================================================
   1. PLAYLIST INICIAL + CANCIONES DESBLOQUEABLES (DYNAMIC ISLAND)
===================================================================== */
const PLAYLIST_BASE = [
  {
    id: "neo_roneo",
    titulo: "neo roneo",
    artista: "rusowsky & LATIN MAFIA",
    archivo: "neo roneo ft. LATIN MAFIA.mp3"
  }
];

const MUSICA_DESBLOQUEABLE = {
  musica_30nov: {
    id: "musica_30nov",
    titulo: "Música especial · 30 nov",
    artista: "Canción del día",
    archivo: "musica/especial-30nov.mp3"
  },
  musica_1dic: {
    id: "musica_1dic",
    titulo: "Música especial · 1 dic",
    artista: "Primer diciembre juntos",
    archivo: "musica/especial-1dic.mp3"
  }
};

/* =====================================================================
   2. REWARDS · TICKETS, CARTAS VIRTUALES (CANVA), CARTAS A MANO Y MÚSICA
===================================================================== */
const REWARDS_LISTA = [
  {
    id: "vale_24nov",
    tipo: "ticket",
    kicker: "VALE OFICIAL · PARA ANA",
    titulo: "Sí a todo lo que digas",
    fecha: "24 de noviembre",
    numero: "NO. 01",
    talon: "VÁLIDO",
    nota: "Válido para cumplir cualquier cosa que me pidas, sin peros ni excusas.",
    pie: "Canjeable cuando tú quieras · Sin vencimiento",
    desbloqueo: "2026-11-24T18:00:00-06:00"
  },

  {
    id: "canva_25nov",
    tipo: "canva",
    titulo: "Carta Virtual #1",
    fecha: "25 de noviembre",
    etiqueta: "CARTA VIRTUAL",
    nota: "Una primera carta, escrita especialmente para ti.",
    link: "https://canva.link/p2ngwgs9nzjr9nt", // <-- Pega aquí tu link de Canva #2
    desbloqueo: "2026-11-29T00:00:00-06:00"
  },

  {
    id: "canva_26nov",
    tipo: "canva",
    titulo: "Carta Virtual #2",
    fecha: "26 de noviembre",
    etiqueta: "CARTA VIRTUAL",
    nota: "Otra carta virtual guardada especialmente para ti.",
    link: "https://canva.link/m4t29t5sr3gjeng", // <-- Pega aquí tu link de Canva #1
    desbloqueo: "2026-11-26T18:00:00-06:00"
  },

  {
    id: "vale_27nov",
    tipo: "ticket",
    kicker: "VALE DULCE · PARA ANA",
    titulo: "El chocolate que tú quieras, cuando quieras",
    fecha: "27 de noviembre",
    numero: "NO. 02",
    talon: "VÁLIDO",
    nota: "Válido en el momento en que tú digas.",
    pie: "Canjeable cuando tú quieras · Sin vencimiento",
    desbloqueo: "2026-11-27T18:00:00-06:00"
  },
  {
    id: "vale_28nov",
    tipo: "ticket",
    kicker: "VALE ESPECIAL · PARA ANA",
    titulo: "El antojo que tú quieras",
    fecha: "28 de noviembre",
    numero: "NO. 03",
    talon: "VÁLIDO",
    nota: "Válido por cualquier antojo que se te ocurra.",
    pie: "Canjeable cuando tú quieras · Sin vencimiento",
    desbloqueo: "2026-11-28T18:00:00-06:00"
  },
  {
    id: "carta_mano_29nov",
    tipo: "carta_mano",
    titulo: "Carta hecha a mano",
    fecha: "29 de noviembre",
    etiqueta: "CARTA FÍSICA",
    nota: "Escrita especialmente para ti.",
    avisoReclamo: "Solo puedes reclamarla mientras sea un día que nos veamos.",
    desbloqueo: "2026-11-29T00:00:00-06:00"
  },
  
  {
    id: "musica_30nov",
    tipo: "musica",
    trackId: "musica_30nov",
    titulo: "Música especial del día de hoy",
    fecha: "30 de noviembre",
    etiqueta: "MÚSICA DEL DÍA",
    nota: "Reclámala para guardarla.",
    desbloqueo: "2026-11-30T18:00:00-06:00"
  },
  {
    id: "carta_mano_1dic",
    tipo: "carta_mano",
    titulo: "Carta hecha a mano · 1 de diciembre",
    fecha: "1 de diciembre",
    etiqueta: "ADVIENTO · DÍA 01",
    nota: "Parte del premio de nuestro primer diciembre juntos.",
    avisoReclamo: "Solo puedes reclamarla mientras sea un día que nos veamos.",
    desbloqueo: "2026-12-01T00:00:00-06:00"
  },
  {
    id: "musica_1dic",
    tipo: "musica",
    trackId: "musica_1dic",
    titulo: "Nueva música del día · 1 de dic",
    fecha: "1 de diciembre",
    etiqueta: "MÚSICA DEL DÍA",
    nota: "La canción especial de nuestro primer día de diciembre.",
    desbloqueo: "2026-12-01T00:00:00-06:00"
  }
];

/* =====================================================================
   3. RULETA PERMANENTE (10 INTENTOS · 1 ÚNICO PREMIO)
===================================================================== */
const RULETA_MAX = 10;

const RULETA_PREMIOS = [
  { corto: "21 de dic ✦",     completo: "Saber qué pasará el 21 de diciembre", dorado: true,  peso: 3.5  },
  { corto: "Cartas",          completo: "Cartas",                              dorado: false, peso: 15.5 },
  { corto: "300 besototes",   completo: "300 besototes",                       dorado: false, peso: 15.5 },
  { corto: "Tu antojo fav",   completo: "Tu antojo fav",                       dorado: false, peso: 15.5 },
  { corto: "1ro de dic ✦",    completo: "Revelación del 1ro de diciembre",     dorado: true,  peso: 3.5  },
  { corto: "Regalo sorpresa", completo: "Regalo sorpresa",                     dorado: false, peso: 15.5 },
  { corto: "Cita sorpresa",   completo: "Una cita sorpresa planeada por mí",   dorado: false, peso: 15.5 },
  { corto: "Ida al cine",     completo: "Una ida al cine (No sabia que mas agregar)",              dorado: false, peso: 15.5 }
];

/* =====================================================================
   4. RASPA Y GANA DEL LIBRO (24 NOV AL 21 DIC)
===================================================================== */
const RASPA_EXTRA = {
  "2026-11-24": {
    idTicket: "vale_24nov",
    formato: "ticket",
    kicker: "VALE OFICIAL · PARA ANA",
    titulo: "Sí a todo lo que digas",
    mensaje: "Válido para cumplir cualquier cosa que me pidas, sin peros ni excusas.",
    pie: "Canjeable cuando tú quieras · Sin vencimiento",
    talon: "VÁLIDO",
    numero: "NO. 01"
  },
  "2026-11-25": {
    formato: "cajas",
    titulo: "Elige una de las tres tarjetas",
    opciones: ["Carta virtual", "Elegir lo que quieras", "Tu antojo favorito"]
  },
  "2026-11-26": {
    formato: "carta_virtual",
    titulo: "Carta Virtual",
    mensaje: "Una carta escrita especialmente para ti."
  },
  "2026-11-27": {
    idTicket: "vale_27nov",
    formato: "ticket",
    kicker: "VALE DULCE · PARA ANA",
    titulo: "El chocolate que tú quieras, cuando quieras",
    mensaje: "Válido por el chocolate que más se te antoje, en el momento en que tú digas.",
    pie: "Disponible aquí y en Rewards · Sin vencimiento",
    talon: "VÁLIDO",
    numero: "NO. 02"
  },
  "2026-11-28": {
    idTicket: "vale_28nov",
    formato: "ticket",
    kicker: "VALE ESPECIAL · PARA ANA",
    titulo: "El antojo que tú quieras",
    mensaje: "Válido por cualquier antojo que se te ocurra, sin excusas.",
    pie: "Disponible aquí y en Rewards · Sin vencimiento",
    talon: "VÁLIDO",
    numero: "NO. 03"
  },
  "2026-11-29": {
    formato: "carta_mano",
    titulo: "Carta hecha a mano",
    mensaje: "La dejé guardada en tu apartado de Rewards para cuando nos veamos."
  },
  "2026-11-30": {
    formato: "musica_rewards",
    titulo: "Música especial del día de hoy... (Rewards)",
    mensaje: "Ve a tu apartado de Rewards para guardarla y añadirla a tu Dynamic Island."
  }
};

/* =====================================================================
   5. CARTAS DE DICIEMBRE (1 AL 31)
===================================================================== */
const CARTAS_DIC = {
  1: {
    titulo: "1 de diciembre",
    tipo: "ESPECIAL",
    secuencia: {
      intro: "Primer diciembre juntos, me alegra saber que es contigo.",
      premio: "El premio del día de hoy es... ¡1 carta a mano y una nueva música del día!",
      notaMano: "La carta a mano solo puedes reclamarla mientras sea un día que nos veamos.",
      trackId: "musica_1dic"
    }
  }
};

// Textos del libro (páginas 1 a 4)
const TEXTOS_LIBRO = {
  p1a: "¿Te acuerdas de cuando te pedí ser novios? Te lo recordaré...",
  p1b: "Te agradezco por estos sesenta y un días juntos; capaz el día de hoy no lo sea, pero espero que esto signifique mucho para ti.",
  p2: "Sesenta y dos días y en ninguno te dejé de pensar. Te has convertido en alguien especial para mí en tan poco tiempo; todos estos días a tu lado fueron muy especiales y no hay ninguno que pueda olvidar. Gracias por ser esa luz que iluminó mis caminos en los tiempos más oscuros, por ser esa persona que me ayudó cuando más lo necesité y por ser ese apoyo en mi vida que siempre tendré. No puedo expresar con palabras lo mucho que siento, pero espero que sean las suficientes para que tú sientas esto como algo de verdad.",
  p3: "¿Te acuerdas del primer mes? En esa ocasión te pido perdón por darte algo no tan grande; este próximo mes te espera algo mejor para ti. Sé que nuestra relación no se trata de quién dé más, mucho menos de que nuestro amor se trate de lo material, pero quiero demostrarte lo mucho que puedo darte viniendo de mí. Espero que disfrutes el calendario que te hice, tanto como disfrutaré haciendo cosas para hacerte feliz.",
  p4: "¿Crees que el calendario es la única cosa que puede incluir cosas? Sigue viendo el libro..."
};

// --- Utilidades ---
const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");

const KEYS = {
  cartas:   "ana_adviento_2026_abiertas_v2",
  raspa:    "ana_libro_2026_raspados_v2",
  cajas:    "ana_libro_2026_cajas_v2",
  ruleta:   "ana_ruleta_2026_nov26_v2",
  usados:   "ana_tickets_usados_2026_v1",
  musica:   "ana_musica_desbloqueada_2026_v1",
  animados: "ana_rewards_animados_2026_v1"
};

const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Seguro de dos clics reutilizable (evita reclamar/usar por accidente) */
function activarSeguroDosClics(btn, { normal, confirmar, alConfirmar }) {
  let armado = false;
  let timer = null;

  btn.onclick = () => {
    if (!armado) {
      armado = true;
      btn.classList.add("is-confirming");
      btn.textContent = confirmar;
      clearTimeout(timer);
      timer = setTimeout(() => {
        armado = false;
        btn.classList.remove("is-confirming");
        btn.textContent = normal;
      }, 4200);
      return;
    }

    clearTimeout(timer);
    armado = false;
    btn.classList.remove("is-confirming");
    alConfirmar();
  };
}

const RASPA_LISTA = (() => {
  const lista = [];
  for (let d = 24; d <= 30; d++) {
    const fecha = `${ANIO}-11-${pad(d)}`;
    lista.push({ fecha, etiqueta: `${d} de noviembre`, ...(RASPA_EXTRA[fecha] || {}) });
  }
  for (let d = 1; d <= 21; d++) {
    const fecha = `${ANIO}-12-${pad(d)}`;
    lista.push({ fecha, etiqueta: `${d} de diciembre`, ...(RASPA_EXTRA[fecha] || {}) });
  }
  return lista;
})();

const TOTAL_PAGS = 4 + RASPA_LISTA.length;

const STAMPS = [
  `<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M8 14V7M8 8C5.5 7 4.5 4.5 5 2c1.5.8 2.5 2 3 3.5C8.5 4 9.5 2.8 11 2c.5 2.5-.5 5-3 6Z"/></svg>`,
  `<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M8 2l1.5 4.5L14 8l-4.5 1.5L8 14l-1.5-4.5L2 8l4.5-1.5L8 2Z"/></svg>`,
  `<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M10.5 3.5a5 5 0 1 0 2.5 9A4.2 4.2 0 0 1 10.5 3.5Z"/></svg>`,
  `<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M8 13V3M8 5L5 8M8 5l3 3M8 9l-4 3M8 9l4 3"/></svg>`
];

const PAPELES = ["#fcf6eb", "#f9ece6", "#f5ecdc", "#fbf2e7", "#f6e9de"];
const SAMPLE_LABELS = ["DIC ??", "01 — 31", "SORPRESA", "UN DÍA MÁS"];

// Estado en memoria para modo prueba
let memUsados = {};
let memMusica = [];
let memAnimados = [];

const getUsados = () => (MODO_PRUEBA ? memUsados : store.get(KEYS.usados, {}));
const marcarUsado = (id) => {
  const map = getUsados();
  map[id] = new Date().toISOString();
  if (!MODO_PRUEBA) store.set(KEYS.usados, map);
};
const estaUsado = (id) => Boolean(getUsados()[id]);

const getMusicaDesbloqueada = () => (MODO_PRUEBA ? memMusica : store.get(KEYS.musica, []));
const guardarMusicaDesbloqueada = (lista) => {
  if (MODO_PRUEBA) memMusica = lista;
  else store.set(KEYS.musica, lista);
};

// Reflejo Liquid Glass + paralaje suave en portada
document.addEventListener("pointermove", (e) => {
  const btn = e.target.closest(".glass-btn");
  if (btn) {
    const r = btn.getBoundingClientRect();
    btn.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    btn.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  }
  const folio = $("cover-folio");
  if (folio && !$("intro-screen").classList.contains("is-leaving") && e.pointerType === "mouse") {
    const rx = ((e.clientY / window.innerHeight) - 0.5) * -5;
    const ry = ((e.clientX / window.innerWidth) - 0.5) * 6;
    folio.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  }
});

let toastId = null;
function showToast(txt) {
  $("toast-lock-text").textContent = txt;
  $("toast-lock").classList.add("on");
  clearTimeout(toastId);
  toastId = setTimeout(() => $("toast-lock").classList.remove("on"), 3800);
}

function flashBright(midFn) {
  const f = $("radiant-flash");
  f.classList.remove("is-active");
  void f.offsetWidth;
  f.classList.add("is-active");
  setTimeout(midFn, 420);
  setTimeout(() => f.classList.remove("is-active"), 1420);
}

function syncBodyScroll() {
  document.body.style.overflow = document.querySelector(".overlay.is-open") ? "hidden" : "";
}

function setModal(el, open) {
  el.classList.toggle("is-open", open);
  el.setAttribute("aria-hidden", String(!open));
  syncBodyScroll();
}

function fmtExact(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const seg = s % 60;
  return d > 0 ? `${d}d ${pad(h)}h ${pad(m)}m ${pad(seg)}s` : `${pad(h)}h ${pad(m)}m ${pad(seg)}s`;
}

function fmtAudioTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${pad(s)}`;
}

function emitDust(container, x, y, count = 1) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "dust-spark";
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.setProperty("--dx", `${(Math.random() - 0.5) * 60}px`);
    dot.style.setProperty("--dy", `${(Math.random() - 0.5) * 60}px`);
    container.appendChild(dot);
    setTimeout(() => dot.remove(), 620);
  }
}

/* =====================================================================
   DYNAMIC ISLAND · MÚSICA
===================================================================== */
const island = $("dynamic-island");
const audioEl = $("di-audio");
let playlistActiva = [];
let trackIdx = 0;
let seeking = false;

function reconstruirPlaylist() {
  const extras = getMusicaDesbloqueada();
  playlistActiva = [...PLAYLIST_BASE];
  extras.forEach((id) => {
    const tr = MUSICA_DESBLOQUEABLE[id];
    if (tr && !playlistActiva.some((p) => p.id === tr.id)) {
      playlistActiva.push(tr);
    }
  });
  renderTracklist();
}

function renderTracklist() {
  const list = $("di-tracklist");
  list.innerHTML = "";
  playlistActiva.forEach((tr, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `di-track-item${i === trackIdx ? " active" : ""}`;
    b.innerHTML = `<span>${pad(i + 1)}. ${tr.titulo}</span><span>${i === trackIdx ? "✦" : ""}</span>`;
    b.onclick = () => loadTrack(i, true);
    list.appendChild(b);
  });
}

function loadTrack(idx, autoPlay = false) {
  if (!playlistActiva.length) return;
  trackIdx = ((idx % playlistActiva.length) + playlistActiva.length) % playlistActiva.length;
  const tr = playlistActiva[trackIdx];

  $("di-title-mini").textContent = tr.titulo;
  $("di-artist-mini").textContent = tr.artista;
  $("di-title").textContent = tr.titulo;
  $("di-artist").textContent = tr.artista;
  $("di-progress").value = 0;
  $("di-time-cur").textContent = "0:00";
  $("di-time-dur").textContent = "0:00";

  audioEl.src = tr.archivo;
  renderTracklist();

  if (autoPlay) playAudioSafe();
}

function playAudioSafe() {
  audioEl.play().catch(() => {
    island.classList.remove("is-playing");
    const tr = playlistActiva[trackIdx];
    showToast(`Agrega "${tr.archivo}" en tu carpeta para escucharlo.`);
  });
}

function togglePlay() {
  if (audioEl.paused) playAudioSafe();
  else audioEl.pause();
}

function setIslandExpanded(exp) {
  island.classList.toggle("is-expanded", exp);
  $("di-expand-trigger").setAttribute("aria-expanded", String(exp));
  $("di-expanded").setAttribute("aria-hidden", String(!exp));
}

function reclamarMusicaEnIsland(trackId) {
  const tr = MUSICA_DESBLOQUEABLE[trackId];
  if (!tr) return;

  const list = getMusicaDesbloqueada();
  const esNueva = !list.includes(trackId);
  if (esNueva) {
    list.push(trackId);
    guardarMusicaDesbloqueada(list);
  }

  reconstruirPlaylist();
  const idx = playlistActiva.findIndex((p) => p.id === trackId);
  if (idx !== -1) loadTrack(idx, true);

  island.classList.remove("di-new-song");
  void island.offsetWidth;
  island.classList.add("di-new-song");
  setTimeout(() => island.classList.remove("di-new-song"), 1200);

  showToast(
    esNueva
      ? `✦ "${tr.titulo}" añadida a tu Dynamic Island.`
      : `Reproduciendo "${tr.titulo}" en tu Dynamic Island.`
  );
}

$("di-expand-trigger").onclick = () => setIslandExpanded(true);
$("di-collapse").onclick = () => setIslandExpanded(false);
$("di-toggle-play").onclick = (e) => { e.stopPropagation(); togglePlay(); };
$("di-play").onclick = togglePlay;
$("di-prev").onclick = () => loadTrack(trackIdx - 1, true);
$("di-next").onclick = () => loadTrack(trackIdx + 1, true);

audioEl.addEventListener("play", () => island.classList.add("is-playing"));
audioEl.addEventListener("pause", () => island.classList.remove("is-playing"));
audioEl.addEventListener("ended", () => {
  if (playlistActiva.length > 1) loadTrack(trackIdx + 1, true);
  else { audioEl.currentTime = 0; playAudioSafe(); }
});
audioEl.addEventListener("loadedmetadata", () => {
  $("di-time-dur").textContent = fmtAudioTime(audioEl.duration);
});
audioEl.addEventListener("timeupdate", () => {
  if (seeking || !audioEl.duration) return;
  $("di-progress").value = (audioEl.currentTime / audioEl.duration) * 100;
  $("di-time-cur").textContent = fmtAudioTime(audioEl.currentTime);
});

$("di-progress").addEventListener("input", (e) => {
  seeking = true;
  if (audioEl.duration) {
    $("di-time-cur").textContent = fmtAudioTime((Number(e.target.value) / 100) * audioEl.duration);
  }
});
$("di-progress").addEventListener("change", (e) => {
  if (audioEl.duration) {
    audioEl.currentTime = (Number(e.target.value) / 100) * audioEl.duration;
  }
  seeking = false;
});

document.addEventListener("pointerdown", (e) => {
  if (island.classList.contains("is-expanded") && !island.contains(e.target)) {
    setIslandExpanded(false);
  }
});

/* =====================================================================
   REWARDS · MISMO ESTILO FÍSICO DEL LIBRO + SEGURO DE 2 CLICS
===================================================================== */
const rewardDesbloqueado = (rw) => !rw.desbloqueo || MODO_PRUEBA || new Date() >= new Date(rw.desbloqueo);

const SVG_ENVELOPE = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M4 6l8 6 8-6"/></svg>`;

function renderRewards(conAnimacionMusica = false) {
  const grid = $("rewards-grid");
  grid.innerHTML = "";

  const musicDesb = getMusicaDesbloqueada();
  const animados = MODO_PRUEBA ? memAnimados : store.get(KEYS.animados, []);

  REWARDS_LISTA.forEach((rw) => {
    if (!rewardDesbloqueado(rw)) return;

    const slot = document.createElement("div");
    slot.className = "rw-slot";

    if (rw.tipo === "ticket") {
      // Mismo ticket troquelado del libro + botón con seguro de 2 clics
      const usado = estaUsado(rw.id);
      slot.innerHTML = `
        <div class="vale-ticket${usado ? " is-used" : ""}">
          <span class="vale-sheen" aria-hidden="true"></span>
          ${usado ? `<span class="vale-used-stamp">✓ Usado</span>` : ""}
          <div class="vale-main">
            <span class="vale-kicker">${rw.kicker || "VALE OFICIAL · PARA ANA"}</span>
            <h5 class="vale-title">${rw.titulo}</h5>
            ${rw.nota ? `<p class="vale-desc">${rw.nota}</p>` : ""}
            <span class="vale-foot">${rw.pie || "Canjeable cuando tú quieras"}</span>
          </div>
          <div class="vale-stub">
            <span class="vale-stub-badge" aria-hidden="true">${usado ? "✓" : "✦"}</span>
            <span class="vale-stub-word">${usado ? "USADO" : (rw.talon || "VÁLIDO")}</span>
            <span class="vale-stub-num">${rw.numero || "NO. 01"}</span>
          </div>
        </div>
        <div class="rw-ticket-footer">
          <span class="rw-ticket-date">${rw.fecha || ""}</span>
          <button class="glass-btn ${usado ? "" : "glass-wine"} mini-btn" type="button" ${usado ? "disabled" : ""}>
            ${usado ? "✓ Vale usado" : "Usar vale"}
          </button>
        </div>
      `;

      if (!usado) {
        const btn = slot.querySelector("button");
        activarSeguroDosClics(btn, {
          normal: "Usar vale",
          confirmar: "¿Segura? Toca otra vez",
          alConfirmar: () => {
            marcarUsado(rw.id);
            emitDust(slot, slot.clientWidth / 2, slot.clientHeight / 2, 14);
            showToast(`Vale usado: "${rw.titulo}" · Tómale captura.`);
            renderRewards(false);
            if ($("secret-overlay").classList.contains("is-open") && pagActual >= 5) {
              renderBookPage(pagActual);
            }
          }
        });
      }
    } else if (rw.tipo === "carta_mano") {
      // Mismo diseño lacrado de invitación + aviso + seguro de 2 clics
      const usado = estaUsado(rw.id);
      slot.innerHTML = `
        <div class="vletter-card${usado ? " is-used" : ""}">
          <span class="vletter-ribbon" aria-hidden="true"></span>
          <div class="vletter-meta-row">
            <span class="vletter-date-pill">${rw.fecha || ""}</span>
            <span class="vletter-tag-pill">${rw.etiqueta || "CARTA FÍSICA"}</span>
          </div>
          <span class="vletter-icon" aria-hidden="true">${usado ? "✓" : SVG_ENVELOPE}</span>
          <h5 class="vletter-title">${rw.titulo}</h5>
          ${rw.nota ? `<p class="vletter-sub">${rw.nota}</p>` : ""}
          <div class="reward-note-slot" style="width:100%"></div>
          <div class="vletter-actions">
            <button class="glass-btn ${usado ? "glass-light" : "glass-wine"} reward-cta" type="button" ${usado ? "disabled" : ""}>
              ${usado ? "✓ Reclamada" : "Reclamar carta"}
            </button>
          </div>
        </div>
      `;

      if (!usado) {
        const btn = slot.querySelector(".reward-cta");
        const noteSlot = slot.querySelector(".reward-note-slot");

        btn.onclick = () => {
          if (noteSlot.children.length) {
            showToast(rw.avisoReclamo);
            return;
          }
          noteSlot.innerHTML = `
            <div class="reward-note-box">
              <strong>Nota importante</strong>
              ${rw.avisoReclamo}
              <button class="glass-btn glass-light reward-confirm-btn" type="button">
                Hoy nos vemos · Reclamar
              </button>
            </div>
          `;
          showToast(rw.avisoReclamo);

          const confirmBtn = noteSlot.querySelector(".reward-confirm-btn");
          activarSeguroDosClics(confirmBtn, {
            normal: "Hoy nos vemos · Reclamar",
            confirmar: "¿Segura? Toca otra vez",
            alConfirmar: () => {
              marcarUsado(rw.id);
              emitDust(slot, slot.clientWidth / 2, slot.clientHeight / 2, 14);
              showToast(`"${rw.titulo}" reclamada · ¡Disfrútala!`);
              renderRewards(false);
            }
          });
        };
      }
    } else if (rw.tipo === "musica") {
      // Mismo diseño oscuro con vinilo giratorio + animación de guardado + seguro de 2 clics
      const reclamada = musicDesb.includes(rw.trackId);
      const debeAnimar = conAnimacionMusica && !reclamada && !animados.includes(rw.id);
      if (debeAnimar) {
        slot.classList.add("is-music-saving");
        animados.push(rw.id);
        if (!MODO_PRUEBA) store.set(KEYS.animados, animados);
      }

      const tr = MUSICA_DESBLOQUEABLE[rw.trackId];
      slot.innerHTML = `
        <div class="music-raspa-card">
          <span class="music-raspa-vinyl" aria-hidden="true">♪</span>
          <span class="music-save-banner">
            <i class="music-save-disc" aria-hidden="true"></i>
            <span>${reclamada ? "En tu Dynamic Island" : "Guardada en Rewards"}</span>
          </span>
          <span class="music-raspa-sub">${rw.fecha || ""} · ${rw.etiqueta || "MÚSICA"}</span>
          <h5 class="music-raspa-title">${reclamada && tr ? tr.titulo : rw.titulo}</h5>
          ${rw.nota ? `<p class="vletter-sub" style="color:rgba(251,243,232,.78)">${rw.nota}</p>` : ""}
          <button class="glass-btn ${reclamada ? "" : "glass-wine"} reward-cta" type="button" style="margin-top:6px">
            ${reclamada ? "▶ Escuchar en Dynamic Island" : "Reclamar música ✦"}
          </button>
        </div>
      `;

      const btn = slot.querySelector(".reward-cta");
      if (reclamada) {
        btn.onclick = () => reclamarMusicaEnIsland(rw.trackId);
      } else {
        activarSeguroDosClics(btn, {
          normal: "Reclamar música ✦",
          confirmar: "¿Añadir a Dynamic Island? Toca otra vez",
          alConfirmar: () => {
            reclamarMusicaEnIsland(rw.trackId);
            emitDust(slot, slot.clientWidth / 2, slot.clientHeight / 2, 16);
            renderRewards(false);
          }
        });
      }

      if (debeAnimar) {
        setTimeout(() => emitDust(slot, slot.clientWidth / 2, 56, 14), 280);
      }
    } else {
      // Cartas Virtuales (#1 y #2) con el mismo estilo lacrado de recompensa
      const hasLink = Boolean(rw.link && rw.link.trim());
      slot.innerHTML = `
        <div class="vletter-card">
          <span class="vletter-ribbon" aria-hidden="true"></span>
          <div class="vletter-meta-row">
            <span class="vletter-date-pill">${rw.fecha || ""}</span>
            <span class="vletter-tag-pill">${rw.etiqueta || "CARTA VIRTUAL"}</span>
          </div>
          <span class="vletter-icon" aria-hidden="true">${SVG_ENVELOPE}</span>
          <h5 class="vletter-title">${rw.titulo}</h5>
          ${rw.nota ? `<p class="vletter-sub">${rw.nota}</p>` : ""}
          <div class="vletter-actions">
            ${
              hasLink
                ? `<a class="glass-btn glass-wine reward-cta" href="${rw.link}" target="_blank" rel="noopener noreferrer">Abrir carta virtual →</a>`
                : `<button class="glass-btn glass-light reward-cta" type="button" disabled>Próximamente</button>`
            }
          </div>
        </div>
      `;
    }

    grid.appendChild(slot);
  });
}

function abrirRewards(conAnimacion = true) {
  renderRewards(conAnimacion);
  setModal($("rewards-overlay"), true);
}

/* =====================================================================
   RULETA PERMANENTE
===================================================================== */
let ruletaAng = 0.22;
let ruletaGirando = false;
let ruletaTemp = null;
let faseLuz = 0;

const getRuletaState = () =>
  MODO_PRUEBA
    ? (window._testRuleta ||= { intentosUsados: 0, premioElegido: null })
    : store.get(KEYS.ruleta, { intentosUsados: 0, premioElegido: null });

const saveRuletaState = (st) => {
  if (MODO_PRUEBA) window._testRuleta = st;
  else store.set(KEYS.ruleta, st);
};

function pickWeighted() {
  const sum = RULETA_PREMIOS.reduce((a, p) => a + p.peso, 0);
  let r = Math.random() * sum;
  for (let i = 0; i < RULETA_PREMIOS.length; i++) {
    r -= RULETA_PREMIOS[i].peso;
    if (r <= 0) return i;
  }
  return RULETA_PREMIOS.length - 1;
}

function drawStar(ctx, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawWheel(ang, luz = 0) {
  const c = $("roulette-canvas");
  if (!c) return;
  const ctx = c.getContext("2d");
  const size = c.width, cx = size / 2, cy = size / 2;
  const outerR = size / 2 - 4, wheelR = outerR - 26;
  const n = RULETA_PREMIOS.length, arc = (Math.PI * 2) / n;

  const tonos = [
    ["#8b1a2e", "#540c1a", "#fbf2e6"],
    ["#faf2e4", "#eadbc4", "#2e0d14"],
    ["#571526", "#310813", "#f9ece0"],
    ["#472315", "#251108", "#f7e8ce"],
    ["#b35966", "#7d313d", "#fdf5ee"],
    ["#233b2f", "#12221a", "#f8efdf"]
  ];
  let pi = 0;

  ctx.clearRect(0, 0, size, size);

  const rim = ctx.createRadialGradient(cx - 55, cy - 65, wheelR - 10, cx, cy, outerR);
  rim.addColorStop(0, "#681627");
  rim.addColorStop(0.65, "#330812");
  rim.addColorStop(1, "#180308");
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();
  ctx.strokeStyle = "#e6c67b";
  ctx.lineWidth = 3;
  ctx.stroke();

  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
    const lx = cx + Math.cos(a) * (wheelR + 13);
    const ly = cy + Math.sin(a) * (wheelR + 13);
    const on = (i + luz) % 2 === 0;
    if (on) {
      const g = ctx.createRadialGradient(lx, ly, 1, lx, ly, 10);
      g.addColorStop(0, "rgba(255,244,198,.95)");
      g.addColorStop(0.5, "rgba(237,195,102,.45)");
      g.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(lx, ly, 10, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(lx, ly, 4, 0, Math.PI * 2);
    ctx.fillStyle = on ? "#fff5cf" : "#8b6935";
    ctx.fill();
  }

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, wheelR, 0, Math.PI * 2);
  ctx.clip();

  RULETA_PREMIOS.forEach((p, i) => {
    const a0 = ang + i * arc, a1 = a0 + arc, mid = a0 + arc / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, wheelR, a0, a1);
    ctx.closePath();

    const grad = ctx.createLinearGradient(cx, cy, cx + Math.cos(mid) * wheelR, cy + Math.sin(mid) * wheelR);
    let txtColor;
    if (p.dorado) {
      grad.addColorStop(0, "#b88628");
      grad.addColorStop(0.35, "#ebd07a");
      grad.addColorStop(0.58, "#fff1c0");
      grad.addColorStop(0.84, "#d8a845");
      grad.addColorStop(1, "#f7df94");
      txtColor = "#2b1208";
    } else {
      const [c1, c2, tc] = tonos[pi++ % tonos.length];
      grad.addColorStop(0, c2);
      grad.addColorStop(0.65, c1);
      grad.addColorStop(1, c2);
      txtColor = tc;
    }
    ctx.fillStyle = grad;
    ctx.fill();

    if (p.dorado) {
      drawStar(ctx, cx + Math.cos(mid) * (wheelR - 25), cy + Math.sin(mid) * (wheelR - 25), 8, "rgba(255,252,236,.92)");
    }

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a0) * wheelR, cy + Math.sin(a0) * wheelR);
    ctx.strokeStyle = "rgba(240,210,140,.78)";
    ctx.lineWidth = 2.3;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(mid);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = txtColor;
    ctx.font = p.dorado
      ? '600 28px "Cormorant Garamond", Georgia, serif'
      : '500 27px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(p.corto, wheelR - (p.dorado ? 42 : 28), 1);
    ctx.restore();
  });

  for (let i = 0; i < n; i++) {
    const a = ang + i * arc;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * (wheelR - 10), cy + Math.sin(a) * (wheelR - 10), 5, 0, Math.PI * 2);
    ctx.fillStyle = "#f4d88c";
    ctx.fill();
  }

  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, wheelR, 0, Math.PI * 2);
  ctx.strokeStyle = "#e8c87a";
  ctx.lineWidth = 4;
  ctx.stroke();
}

const gajoBajoAguja = (ang) => {
  const n = RULETA_PREMIOS.length, arc = (Math.PI * 2) / n;
  return Math.floor(((((1.5 * Math.PI - ang) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / arc) % n;
};

function spawnSparks(gold) {
  const card = document.querySelector(".roulette-card");
  const cols = gold ? ["#fff4c4", "#e9c162", "#d19b32"] : ["#e8c473", "#c44156", "#f7ecdc"];
  const count = gold ? 24 : 12;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const d = (gold ? 115 : 75) + Math.random() * 80;
    s.style.setProperty("--dx", `${Math.cos(a) * d}px`);
    s.style.setProperty("--dy", `${Math.sin(a) * d}px`);
    s.style.setProperty("--dur", `${0.75 + Math.random() * 0.5}s`);
    s.style.background = cols[i % cols.length];
    card.appendChild(s);
    setTimeout(() => s.remove(), 1350);
  }
}

function syncRuletaUI() {
  const st = getRuletaState();
  const left = Math.max(0, RULETA_MAX - st.intentosUsados);
  $("roulette-attempts-pill").textContent = st.premioElegido ? "Premio elegido" : `${left} ${left === 1 ? "intento" : "intentos"}`;

  const box = $("roulette-result-box");
  const bar = $("roulette-spin-bar");
  const cBtn = $("btn-spin-center");

  if (st.premioElegido) {
    $("roulette-sub").innerHTML = "Ya elegiste tu <strong>único premio</strong>. Tómale captura para reclamarlo.";
    bar.classList.add("hidden");
    cBtn.disabled = true;
    cBtn.querySelector("span").textContent = "LISTO";
    box.classList.remove("hidden");
    box.classList.add("claimed");
    box.classList.toggle("gold", Boolean(st.premioElegido.dorado));
    $("roulette-result-kicker").textContent = st.premioElegido.dorado ? "✦ TU PREMIO DORADO DEFINITIVO ✦" : "TU ÚNICO PREMIO DEFINITIVO";
    $("roulette-result-name").textContent = st.premioElegido.completo;
    $("roulette-result-actions").classList.add("hidden");
    return;
  }

  box.classList.remove("claimed");
  $("roulette-sub").innerHTML = "Tienes 10 intentos, pero solo te puedes quedar con <strong>un único premio</strong>.";

  if (ruletaTemp) {
    bar.classList.add("hidden");
    cBtn.disabled = true;
    cBtn.querySelector("span").textContent = "ELIGE";
    box.classList.remove("hidden");
    box.classList.toggle("gold", Boolean(ruletaTemp.dorado));
    $("roulette-result-kicker").textContent = ruletaTemp.dorado ? "✦ TE SALIÓ UN PREMIO DORADO ✦" : "TE SALIÓ";
    $("roulette-result-name").textContent = ruletaTemp.completo;
    $("roulette-result-actions").classList.remove("hidden");
    $("btn-retry-spin").textContent = `Girar otra vez (${left})`;
    $("btn-retry-spin").classList.toggle("hidden", left <= 0);
    return;
  }

  box.classList.add("hidden");
  bar.classList.remove("hidden");
  $("btn-spin-main").disabled = ruletaGirando || left <= 0;
  cBtn.disabled = ruletaGirando || left <= 0;
  cBtn.querySelector("span").textContent = ruletaGirando ? "..." : "GIRAR";
  $("btn-spin-main").textContent = ruletaGirando ? "Girando..." : "Girar la ruleta";
}

function girarRuleta() {
  if (ruletaGirando) return;
  const st = getRuletaState();
  if (st.premioElegido || st.intentosUsados >= RULETA_MAX) return;

  ruletaGirando = true;
  ruletaTemp = null;
  st.intentosUsados += 1;
  saveRuletaState(st);
  syncRuletaUI();

  const arc = (Math.PI * 2) / RULETA_PREMIOS.length;
  const target = pickWeighted();
  const vueltas = 6 + Math.floor(Math.random() * 3);
  const offset = (0.18 + Math.random() * 0.64) * arc;
  const targetMod = (((1.5 * Math.PI - (target * arc + offset)) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

  const start = ruletaAng;
  const curMod = ((start % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  let delta = targetMod - curMod;
  if (delta <= 0) delta += Math.PI * 2;
  const end = start + vueltas * Math.PI * 2 + delta;

  const t0 = performance.now(), dur = 5000;
  let prevGajo = gajoBajoAguja(start), tickId;

  function step(now) {
    const p = Math.min(1, (now - t0) / dur);
    ruletaAng = start + (end - start) * (1 - Math.pow(1 - p, 5));

    const g = gajoBajoAguja(ruletaAng);
    if (g !== prevGajo) {
      prevGajo = g;
      faseLuz ^= 1;
      $("wheel-pointer").classList.add("tick");
      clearTimeout(tickId);
      tickId = setTimeout(() => $("wheel-pointer").classList.remove("tick"), 65);
    }

    drawWheel(ruletaAng, faseLuz);
    if (p < 1) return requestAnimationFrame(step);

    ruletaGirando = false;
    const win = RULETA_PREMIOS[gajoBajoAguja(ruletaAng)];
    const cur = getRuletaState();
    spawnSparks(win.dorado);

    if (cur.intentosUsados >= RULETA_MAX) {
      cur.premioElegido = win;
      saveRuletaState(cur);
      ruletaTemp = null;
      showToast("Último intento · Este quedó como tu premio definitivo.");
    } else {
      ruletaTemp = win;
    }
    syncRuletaUI();
  }
  requestAnimationFrame(step);
}

function openRuleta() {
  drawWheel(ruletaAng, faseLuz);
  syncRuletaUI();
  setModal($("roulette-overlay"), true);
}

function closeRuleta() {
  if (ruletaGirando) return;
  setModal($("roulette-overlay"), false);
}

/* =====================================================================
   LIBRO SECRETO Y RASPA Y GANA
===================================================================== */
let pagActual = 1, bookTimers = [], raspaInt = null, memCajas = {}, bookBusy = false;
let skipTyping = null;

const unlockRaspaDate = (iso) => new Date(`${iso}T18:00:00-06:00`);
const isRaspaOpen = (item) => MODO_PRUEBA || new Date() >= unlockRaspaDate(item.fecha);

function clearBookTimers() {
  bookTimers.forEach(clearTimeout);
  bookTimers = [];
  clearInterval(raspaInt);
  raspaInt = null;
  skipTyping = null;
}

const later = (fn, ms) => bookTimers.push(setTimeout(fn, ms));

function typeText(el, text, speed, done) {
  el.innerHTML = "";
  const span = document.createElement("span");
  const cur = document.createElement("span");
  cur.className = "type-cursor";
  el.append(span, cur);

  let i = 0, finished = false;
  const finishNow = () => {
    if (finished) return;
    finished = true;
    skipTyping = null;
    span.textContent = text;
    cur.remove();
    done?.();
  };
  skipTyping = finishNow;

  const tick = () => {
    if (finished) return;
    if (i < text.length) {
      const ch = text[i++];
      span.textContent += ch;
      later(tick, speed + (".?,".includes(ch) ? 110 : 0));
    } else {
      finishNow();
    }
  };
  tick();
}

function buildNovCal() {
  const wrap = document.createElement("div");
  wrap.className = "nov-cal";
  wrap.innerHTML = `
    <div class="nov-cal-head">Noviembre</div>
    <div class="nov-week"><span>D</span><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span></div>
    <div class="nov-days">${Array.from({ length: 30 }, (_, i) => {
      const d = i + 1;
      return d === 21
        ? `<div class="nov-day d21"><span class="d21-n">21</span><svg viewBox="0 0 40 40" fill="none"><path d="M22 4C31 4 37 11 36 21 35 31 27 37 17 36 8 35 3 27 4 17 5 9 13 4 24 5"/></svg></div>`
        : `<div class="nov-day">${d}</div>`;
    }).join("")}</div>
  `;
  return wrap;
}

function fillBookIndex() {
  const sel = $("page-jump-select");
  const opts = [
    [1, "Pág. 1 · 21 de nov"],
    [2, "Pág. 2 · 62 días"],
    [3, "Pág. 3 · Primer mes"],
    [4, "Pág. 4 · Sorpresa..."],
    ...RASPA_LISTA.map((item, i) => [5 + i, `Pág. ${5 + i} · ${item.etiqueta}${isRaspaOpen(item) ? "" : " (🔒)"}`])
  ];
  sel.innerHTML = opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join("");
}

function initScratchCanvas(canvas, item, helper) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const stage = canvas.parentElement;
  if (!ctx || !stage) return;

  const w = Math.max(stage.clientWidth, 260);
  const h = Math.max(stage.clientHeight, 220);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.scale(dpr, dpr);

  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#bd9348");
  g.addColorStop(0.26, "#f2da9e");
  g.addColorStop(0.52, "#c69c50");
  g.addColorStop(0.78, "#f8e5b4");
  g.addColorStop(1, "#b1853b");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255,252,240,.28)";
  ctx.lineWidth = 1;
  for (let x = -h; x < w + h; x += 12) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke();
  }
  ctx.strokeStyle = "rgba(74,8,20,.36)";
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.setLineDash([3, 4]);
  ctx.strokeRect(15, 15, w - 30, h - 30);
  ctx.setLineDash([]);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(62,10,20,.88)";
  ctx.font = '500 13px "IBM Plex Mono", monospace';
  ctx.fillText("✦  RASPA AQUÍ  ✦", w / 2, h / 2 - 11);
  ctx.fillStyle = "rgba(62,10,20,.72)";
  ctx.font = 'italic 20px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(item.etiqueta, w / 2, h / 2 + 16);

  ctx.globalCompositeOperation = "destination-out";
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.lineWidth = 42;

  let down = false, last = null, steps = 0, done = false;
  const pt = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * w, y: ((e.clientY - r.top) / r.height) * h };
  };
  const scratch = (p) => {
    ctx.beginPath();
    if (!last) { ctx.arc(p.x, p.y, 21, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); }
    last = p;
  };
  const check = () => {
    if (done) return;
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0, tot = 0;
    for (let i = 3; i < d.length; i += 64) { tot++; if (d[i] < 40) clear++; }
    if (tot && clear / tot >= 0.34) {
      done = true;
      canvas.classList.add("cleared");
      stage.classList.remove("has-foil");
      stage.classList.add("revealed-burst");
      emitDust(stage, w / 2, h / 2, 14);
      if (!MODO_PRUEBA) {
        const list = store.get(KEYS.raspa, []);
        if (!list.includes(item.fecha)) { list.push(item.fecha); store.set(KEYS.raspa, list); }
      }
      helper.textContent =
        item.formato === "cajas"
          ? "Ahora toca una de las tres tarjetas"
          : "Descubierto · guardado en tu libro";
    }
  };

  canvas.addEventListener("pointerdown", (e) => {
    if (done) return;
    down = true;
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    last = null;
    const p = pt(e);
    scratch(p);
    emitDust(stage, p.x, p.y, 2);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!down || done) return;
    const p = pt(e);
    scratch(p);
    if (++steps % 5 === 0) emitDust(stage, p.x, p.y, 1);
    if (steps % 10 === 0) check();
  });
  const stop = () => { if (down) { down = false; last = null; check(); } };
  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);
}

function buildRaspaReward(item, helper) {
  const under = document.createElement("div");
  under.className = "scratch-under";

  if (item.formato === "ticket") {
    const idTicket = item.idTicket || item.fecha;
    const usado = estaUsado(idTicket);

    under.innerHTML = `
      <div class="vale-ticket${usado ? " is-used" : ""}">
        <span class="vale-sheen" aria-hidden="true"></span>
        ${usado ? `<span class="vale-used-stamp">✓ Usado</span>` : ""}
        <div class="vale-main">
          <span class="vale-kicker">${item.kicker || "VALE OFICIAL"}</span>
          <h5 class="vale-title">${item.titulo}</h5>
          ${item.mensaje ? `<p class="vale-desc">${item.mensaje}</p>` : ""}
          <span class="vale-foot">${item.pie || "Válido cuando quieras"}</span>
        </div>
        <div class="vale-stub">
          <span class="vale-stub-badge" aria-hidden="true">${usado ? "✓" : "✦"}</span>
          <span class="vale-stub-word">${usado ? "USADO" : (item.talon || "VÁLIDO")}</span>
          <span class="vale-stub-num">${item.numero || "NO. 01"}</span>
        </div>
      </div>
      <div class="vale-actions">
        <button class="glass-btn ${usado ? "glass-light" : "glass-wine"} mini-btn" type="button" ${usado ? "disabled" : ""}>
          ${usado ? "✓ Ya usaste este vale" : "Usar vale"}
        </button>
      </div>`;

    if (!usado) {
      const btn = under.querySelector("button");
      activarSeguroDosClics(btn, {
        normal: "Usar vale",
        confirmar: "¿Segura? Toca otra vez",
        alConfirmar: () => {
          marcarUsado(idTicket);
          const stage = under.closest(".scratch-stage");
          if (stage) emitDust(stage, stage.clientWidth / 2, stage.clientHeight / 2, 12);
          showToast(`Vale usado: "${item.titulo}" · Tómale captura.`);
          renderBookPage(pagActual);
        }
      });
    }
    return under;
  }

  if (item.formato === "cajas") {
    const all = MODO_PRUEBA ? memCajas : store.get(KEYS.cajas, {});
    if (!all[item.fecha]?.orden) {
      all[item.fecha] = { orden: shuffle(item.opciones), elegida: null };
      if (!MODO_PRUEBA) store.set(KEYS.cajas, all);
    }
    const st = all[item.fecha];
    const wrap = document.createElement("div");
    wrap.className = "mystery-wrap";
    wrap.innerHTML = `<p class="mystery-prompt"></p><div class="mystery-grid"></div><p class="mystery-res"></p>`;
    const [prompt, grid, res] = wrap.children;

    const alreadyPicked = st.elegida !== null;
    prompt.textContent = alreadyPicked ? "Esta fue tu elección:" : item.titulo;
    res.textContent = alreadyPicked ? `Ganaste: ${st.orden[st.elegida]}` : "Solo puedes abrir una";

    const boxes = [];
    st.orden.forEach((label, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mystery-box";
      b.innerHTML = `
        <span class="mbox-inner">
          <span class="mbox-front">
            <span class="mystery-q">?</span>
            <span class="mystery-subq">ELEGIR</span>
          </span>
          <span class="mbox-back">
            <span class="mystery-label">${label}</span>
          </span>
        </span>`;

      if (alreadyPicked) {
        b.disabled = true;
        b.classList.add("flipped");
        if (idx !== st.elegida) b.classList.add("other");
      } else {
        b.onclick = () => {
          if (st.elegida !== null) return;
          st.elegida = idx;
          if (!MODO_PRUEBA) store.set(KEYS.cajas, all);

          boxes.forEach((el) => (el.disabled = true));
          b.classList.add("flipped");
          const stage = under.closest(".scratch-stage");
          if (stage) emitDust(stage, stage.clientWidth / 2, stage.clientHeight / 2, 14);

          prompt.textContent = "Esta fue tu elección:";
          res.textContent = `Ganaste: ${label}`;
          helper.textContent = "Recompensa guardada en tu libro";

          setTimeout(() => {
            boxes.forEach((el, i) => {
              if (i !== idx) el.classList.add("flipped", "other");
            });
          }, 340);
        };
      }
      boxes.push(b);
      grid.appendChild(b);
    });

    under.appendChild(wrap);
    return under;
  }

  if (item.formato === "carta_virtual" || item.formato === "carta_mano") {
    under.innerHTML = `
      <div class="vletter-card">
        <span class="vletter-ribbon" aria-hidden="true"></span>
        <span class="vletter-icon" aria-hidden="true">${SVG_ENVELOPE}</span>
        <h5 class="vletter-title">${item.titulo}</h5>
        ${item.mensaje ? `<p class="vletter-sub">${item.mensaje}</p>` : ""}
        ${item.formato === "carta_mano" ? `<button class="glass-btn glass-wine mini-btn" type="button" style="margin-top:6px">Ver en Rewards →</button>` : ""}
      </div>`;

    if (item.formato === "carta_mano") {
      under.querySelector("button").onclick = () => {
        closeSecret();
        setTimeout(() => abrirRewards(true), 240);
      };
    }
    return under;
  }

  if (item.formato === "musica_rewards") {
    under.innerHTML = `
      <div class="music-raspa-card">
        <span class="music-raspa-vinyl" aria-hidden="true">♪</span>
        <span class="music-raspa-sub">REWARD ESPECIAL</span>
        <h5 class="music-raspa-title">${item.titulo}</h5>
        <p class="vletter-sub" style="color:rgba(251,243,232,.78)">${item.mensaje}</p>
        <button class="glass-btn mini-btn" type="button" style="margin-top:4px">Ir a Rewards →</button>
      </div>`;

    under.querySelector("button").onclick = () => {
      closeSecret();
      setTimeout(() => abrirRewards(true), 240);
    };
    return under;
  }

  const has = item.titulo?.trim() || item.mensaje?.trim();
  under.innerHTML = `
    <span class="prize-tag">${(item.tipo || "SORPRESA").toUpperCase()}</span>
    <h5 class="prize-title">${has ? (item.titulo || item.etiqueta) : `Sorpresa del ${item.etiqueta}`}</h5>
    <p class="prize-text">${has ? item.mensaje : "Este raspa y gana acaba de abrirse, pero su sorpresa se está terminando de escribir. Vuelve en un ratito."}</p>
  `;
  if (item.extraLink?.trim()) {
    const a = document.createElement("a");
    a.className = "glass-btn glass-wine mini-btn";
    a.href = item.extraLink;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = item.extraTexto || "Ver sorpresa";
    under.appendChild(a);
  }
  return under;
}

function renderRaspaPage(idx) {
  const item = RASPA_LISTA[idx];
  const n = idx + 1;
  $("page-book-mark").textContent = `Raspa ${n} de ${RASPA_LISTA.length}`;

  const wrap = document.createElement("div");
  wrap.className = "scratch-wrap";
  wrap.innerHTML = `
    <p class="scratch-eyebrow">${item.fecha === `${ANIO}-12-21` ? "Cuenta regresiva · Hoy cumplimos mes" : `Camino al 21 de diciembre · Día ${n} de ${RASPA_LISTA.length}`}</p>
    <h4 class="scratch-heading">${item.etiqueta}</h4>
    <div class="scratch-frame"></div>
    <p class="scratch-helper"></p>
  `;
  const frame = wrap.querySelector(".scratch-frame");
  const helper = wrap.querySelector(".scratch-helper");
  $("book-page-content").appendChild(wrap);

  if (!isRaspaOpen(item)) {
    const locked = document.createElement("div");
    locked.className = "scratch-locked";
    locked.innerHTML = `
      <span class="lock-circle" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span>
      <p class="lock-title">Todavía no puedes rasparlo</p>
      <p class="lock-cd">--</p>
    `;
    locked.onclick = () => {
      locked.classList.remove("shake");
      void locked.offsetWidth;
      locked.classList.add("shake");
      showToast("Aún sellado · Todavía no es momento de rasparlo.");
    };
    frame.appendChild(locked);
    helper.textContent = "Paciencia... todavía falta un poquito";

    const cd = locked.querySelector(".lock-cd");
    const tick = () => {
      const diff = unlockRaspaDate(item.fecha) - new Date();
      if (diff <= 0) { fillBookIndex(); renderBookPage(pagActual); return; }
      cd.textContent = fmtExact(diff);
    };
    tick();
    raspaInt = setInterval(tick, 1000);
    return;
  }

  const stage = document.createElement("div");
  stage.className = "scratch-stage";
  stage.appendChild(buildRaspaReward(item, helper));
  frame.appendChild(stage);

  const raspados = MODO_PRUEBA ? [] : store.get(KEYS.raspa, []);
  if (raspados.includes(item.fecha)) {
    const cajas = MODO_PRUEBA ? memCajas : store.get(KEYS.cajas, {});
    helper.textContent =
      item.formato === "cajas" && cajas[item.fecha]?.elegida === null
        ? "Toca una de las tres tarjetas"
        : "Ya raspaste este día";
  } else {
    stage.classList.add("has-foil");
    const cv = document.createElement("canvas");
    cv.className = "scratch-canvas";
    stage.appendChild(cv);
    helper.textContent = "Desliza el dedo o el cursor para raspar";
    requestAnimationFrame(() => requestAnimationFrame(() => initScratchCanvas(cv, item, helper)));
  }
}

function renderBookPage(num) {
  clearBookTimers();
  pagActual = num;
  $("page-number-label").textContent = `Página ${num} de ${TOTAL_PAGS}`;
  $("page-jump-select").value = String(num);
  $("btn-prev-page").disabled = num === 1;
  $("btn-next-page").disabled = num === TOTAL_PAGS;

  const body = $("book-page-content");
  body.innerHTML = "";
  if (num <= 4) $("page-book-mark").textContent = "21 de noviembre";

  if (num === 1) {
    const pA = Object.assign(document.createElement("p"), { className: "book-lead" });
    const cal = buildNovCal();
    const pB = Object.assign(document.createElement("p"), { className: "book-dedication" });
    body.append(pA, cal, pB);

    typeText(pA, TEXTOS_LIBRO.p1a, 36, () => later(() => {
      cal.classList.add("on");
      later(() => {
        cal.querySelector(".d21")?.classList.add("lit");
        later(() => typeText(pB, TEXTOS_LIBRO.p1b, 26), 440);
      }, 340);
    }, 180));
  } else if (num === 2 || num === 3) {
    const p = Object.assign(document.createElement("p"), { className: "book-text book-dropcap" });
    body.appendChild(p);
    typeText(p, num === 2 ? TEXTOS_LIBRO.p2 : TEXTOS_LIBRO.p3, 18);
  } else if (num === 4) {
    const p = Object.assign(document.createElement("p"), { className: "book-teaser" });
    const hint = Object.assign(document.createElement("p"), { className: "book-teaser-hint", textContent: "pasa a la siguiente página →" });
    body.append(p, hint);
    typeText(p, TEXTOS_LIBRO.p4, 32, () => later(() => hint.classList.add("on"), 220));
  } else {
    renderRaspaPage(num - 5);
  }
}

$("book-page-content").addEventListener("click", (e) => {
  if (e.target.closest("button, a, canvas, select")) return;
  if (skipTyping) skipTyping();
});

function goPage(dest) {
  if (dest < 1 || dest > TOTAL_PAGS || dest === pagActual) return;
  const leaf = $("page-turn-leaf");
  leaf.classList.remove("next", "prev");
  void leaf.offsetWidth;
  leaf.classList.add(dest > pagActual ? "next" : "prev");
  later(() => renderBookPage(dest), 180);
}

/* =====================================================================
   MODAL CUENTA REGRESIVA DE CARTA SELLADA + CALENDARIO
===================================================================== */
let lockedInt = null;
let letterSeqTimer = null;
const prevLockClock = { d: null, h: null, m: null, s: null };
const RING_CIRC = 264;

function closeLockedModal() {
  clearInterval(lockedInt);
  lockedInt = null;
  setModal($("locked-modal"), false);
}

function openLockedModal(dia) {
  clearInterval(lockedInt);
  Object.keys(prevLockClock).forEach((k) => (prevLockClock[k] = null));

  $("locked-day-badge").textContent = pad(dia);
  $("locked-title").textContent = `${dia} de diciembre`;
  $("locked-subtitle").textContent =
    dia === 1
      ? "Muy pronto se rompe el primer sello de diciembre..."
      : "Falta un poquito para poder romper este sello...";

  const ring = $("locked-ring-progress");
  ring.style.strokeDashoffset = String(RING_CIRC);

  const tick = () => {
    const diff = unlockCardDate(dia) - new Date();
    if (diff <= 0) {
      closeLockedModal();
      renderCalendar(false);
      openLetter(dia, document.querySelector(`.envelope[data-day="${dia}"]`));
      return;
    }

    const s = Math.floor(diff / 1000);
    setClockUnit("lk-days", "d", Math.floor(s / 86400), prevLockClock);
    setClockUnit("lk-hours", "h", Math.floor((s % 86400) / 3600), prevLockClock);
    setClockUnit("lk-mins", "m", Math.floor((s % 3600) / 60), prevLockClock);
    setClockUnit("lk-secs", "s", s % 60, prevLockClock);

    const pct = Math.max(0.08, Math.min(0.98, 1 - s / (31 * 86400)));
    ring.style.strokeDashoffset = String(RING_CIRC * (1 - pct));
  };

  setModal($("locked-modal"), true);
  requestAnimationFrame(tick);
  lockedInt = setInterval(tick, 1000);
}

let sampleIdx = 0, dealt = false, lastOpenCount = -1, navBusy = false, openingCard = false;
const prevClock = { d: null, h: null, m: null, s: null };

const unlockCardDate = (d) => new Date(`${ANIO}-12-${pad(d)}T00:00:00-06:00`);
const isCardOpen = (d) => MODO_PRUEBA || new Date() >= unlockCardDate(d);
const countOpenCards = () => {
  let c = 0;
  for (let d = 1; d <= TOTAL_DIAS; d++) if (isCardOpen(d)) c++;
  return c;
};

function setClockUnit(id, key, val, cache) {
  const el = $(id);
  const txt = pad(val);
  if (cache[key] !== txt) {
    el.textContent = txt;
    if (cache[key] !== null) {
      el.classList.remove("flip-tick");
      void el.offsetWidth;
      el.classList.add("flip-tick");
    }
    cache[key] = txt;
  }
}

function renderCalendar(animate = false) {
  const grid = $("calendar-grid");
  grid.innerHTML = "";
  lastOpenCount = countOpenCards();
  const opened = MODO_PRUEBA ? [] : store.get(KEYS.cartas, []);

  for (let d = 1; d <= TOTAL_DIAS; d++) {
    const open = isCardOpen(d);
    const read = open && opened.includes(d);
    const card = document.createElement("button");
    card.type = "button";
    card.dataset.day = String(d);
    card.className = `envelope ${!open ? "locked" : read ? "unlocked opened" : "unlocked"}`;
    card.style.setProperty("--tilt", `${(((d * 7) % 5) - 2) * 0.55}deg`);
    card.style.setProperty("--env-bg", PAPELES[d % PAPELES.length]);

    if (animate) {
      card.classList.add("enter");
      card.style.setProperty("--delay", `${Math.min(d * 0.024, 0.68)}s`);
      card.addEventListener("animationend", () => card.classList.remove("enter"), { once: true });
    }

    card.innerHTML = `
      <span class="env-postmark" aria-hidden="true">DIC</span>
      <span class="env-inside" aria-hidden="true"></span>
      <span class="env-peek" aria-hidden="true"><span></span><span></span></span>
      <span class="env-front" aria-hidden="true"></span>
      <span class="env-flap" aria-hidden="true"></span>
      <span class="env-stamp" aria-hidden="true">${STAMPS[d % STAMPS.length]}</span>
      <span class="env-seal">${pad(d)}</span>
      <span class="env-meta">
        <span class="env-date">${pad(d)} Dic</span>
        <span class="env-status">${!open ? "Sellada" : read ? "Leída" : "Abrir carta"}</span>
      </span>
    `;

    card.onclick = () => {
      card.classList.remove("enter");
      if (!isCardOpen(d)) {
        card.classList.remove("shake");
        void card.offsetWidth;
        card.classList.add("shake");
        openLockedModal(d);
        return;
      }

      if (openingCard) return;
      openingCard = true;
      card.classList.add("opening");
      setTimeout(() => {
        openLetter(d, card);
        setTimeout(() => {
          card.classList.remove("opening");
          openingCard = false;
        }, 240);
      }, 310);
    };
    grid.appendChild(card);
  }
}

function openLetter(d, cardEl) {
  clearTimeout(letterSeqTimer);
  const data = CARTAS_DIC[d] || {};
  const bodyEl = $("modal-body");
  const extra = $("modal-extra");
  extra.innerHTML = "";

  $("modal-date").textContent = `${pad(d)} DE DICIEMBRE, ${ANIO}`;
  $("modal-tag").textContent = (data.tipo || "CARTA").toUpperCase();

  if (data.secuencia) {
    const seq = data.secuencia;
    const yaTieneMusica = getMusicaDesbloqueada().includes(seq.trackId);

    $("modal-title").textContent = data.titulo || `Día ${d}`;
    bodyEl.innerHTML = `
      <div class="dec1-stage">
        <p class="dec1-msg">“${seq.intro}”</p>
        <div class="dec1-divider"></div>
        <div class="dec1-prize-box">
          <span class="dec1-prize-kicker">✦ RECOMPENSA DEL DÍA 01 ✦</span>
          <p class="dec1-prize-text">${seq.premio}</p>
          <button id="btn-claim-dec1-music" class="glass-btn glass-wine" type="button">
            ${yaTieneMusica ? "▶ Escuchar música del 1 dic" : "Añadir música del día a la Dynamic Island ✦"}
          </button>
          <p class="dec1-prize-note">${seq.notaMano}</p>
        </div>
      </div>
    `;

    const div = bodyEl.querySelector(".dec1-divider");
    const prizeBox = bodyEl.querySelector(".dec1-prize-box");
    const musicBtn = bodyEl.querySelector("#btn-claim-dec1-music");

    if (yaTieneMusica) {
      musicBtn.onclick = () => reclamarMusicaEnIsland(seq.trackId);
    } else {
      activarSeguroDosClics(musicBtn, {
        normal: "Añadir música del día a la Dynamic Island ✦",
        confirmar: "¿Añadir ahora? Toca otra vez",
        alConfirmar: () => {
          reclamarMusicaEnIsland(seq.trackId);
          musicBtn.textContent = "▶ Escuchar música del 1 dic";
          musicBtn.onclick = () => reclamarMusicaEnIsland(seq.trackId);
          emitDust(prizeBox, prizeBox.clientWidth / 2, prizeBox.clientHeight / 2, 14);
        }
      });
    }

    letterSeqTimer = setTimeout(() => {
      div.classList.add("on");
      prizeBox.classList.add("on");
      emitDust(prizeBox, prizeBox.clientWidth / 2, 24, 12);
    }, 1850);
  } else {
    const has = data.titulo?.trim() || data.mensaje?.trim();
    $("modal-title").textContent = has ? (data.titulo || `Día ${d}`) : `Carta del ${d} de diciembre`;
    bodyEl.textContent = has
      ? data.mensaje
      : "Este sobre acaba de abrirse, pero su contenido todavía está terminando de escribirse. Vuelve en un ratito.";

    if (data.extraLink?.trim()) {
      const a = document.createElement("a");
      a.className = "glass-btn glass-wine";
      a.href = data.extraLink;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = data.extraTexto || "Ver sorpresa";
      extra.appendChild(a);
    }
  }

  if (!MODO_PRUEBA) {
    const list = store.get(KEYS.cartas, []);
    if (!list.includes(d)) { list.push(d); store.set(KEYS.cartas, list); }
  }

  if (cardEl) {
    cardEl.classList.add("opened");
    const st = cardEl.querySelector(".env-status");
    if (st) st.textContent = "Leída";
  }
  setModal($("letter-modal"), true);
}

function updateCountdown() {
  const now = new Date();
  let next = null;
  for (let d = 1; d <= TOTAL_DIAS; d++) {
    if (unlockCardDate(d) > now) { next = d; break; }
  }

  const openNow = countOpenCards();
  if (lastOpenCount !== -1 && openNow !== lastOpenCount) {
    renderCalendar(false);
  }

  if (!next) {
    $("countdown-label").textContent = "Todas las cartas de diciembre están abiertas";
    setClockUnit("cd-days", "d", 0, prevClock);
    setClockUnit("cd-hours", "h", 0, prevClock);
    setClockUnit("cd-mins", "m", 0, prevClock);
    setClockUnit("cd-secs", "s", 0, prevClock);
    return;
  }

  const s = Math.max(0, Math.floor((unlockCardDate(next) - now) / 1000));
  $("countdown-label").textContent = next === 1
    ? "Para abrir la primera carta · 1 de diciembre"
    : `Próxima carta (Día ${next}) disponible en`;

  setClockUnit("cd-days", "d", Math.floor(s / 86400), prevClock);
  setClockUnit("cd-hours", "h", Math.floor((s % 86400) / 3600), prevClock);
  setClockUnit("cd-mins", "m", Math.floor((s % 3600) / 60), prevClock);
  setClockUnit("cd-secs", "s", s % 60, prevClock);
}

// --- Eventos generales ---
$("btn-enter").onclick = () => {
  if (navBusy) return;
  navBusy = true;
  $("btn-enter").classList.add("is-breaking");
  setTimeout(() => {
    $("main-app").classList.remove("hidden", "is-exiting");
    $("intro-screen").classList.add("is-leaving");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (!dealt) { dealt = true; renderCalendar(true); }
    setTimeout(() => {
      $("btn-enter").classList.remove("is-breaking");
      navBusy = false;
    }, 420);
  }, 190);
};

$("btn-back-intro").onclick = () => {
  if (navBusy) return;
  navBusy = true;
  if ($("letter-modal").classList.contains("is-open")) setModal($("letter-modal"), false);
  if ($("locked-modal").classList.contains("is-open")) closeLockedModal();
  if ($("rewards-overlay").classList.contains("is-open")) setModal($("rewards-overlay"), false);
  if ($("roulette-overlay").classList.contains("is-open")) closeRuleta();
  $("main-app").classList.add("is-exiting");
  $("intro-screen").classList.remove("is-leaving");
  setTimeout(() => {
    $("main-app").classList.add("hidden");
    $("main-app").classList.remove("is-exiting");
    window.scrollTo({ top: 0, behavior: "instant" });
    navBusy = false;
  }, 420);
};

$("btn-open-rewards").onclick = () => abrirRewards(true);
$("btn-close-rewards").onclick = () => setModal($("rewards-overlay"), false);
$("rewards-backdrop").onclick = () => setModal($("rewards-overlay"), false);

$("btn-open-roulette").onclick = openRuleta;
$("btn-spin-main").onclick = girarRuleta;
$("btn-spin-center").onclick = girarRuleta;
$("btn-close-roulette").onclick = closeRuleta;
$("roulette-backdrop").onclick = closeRuleta;

$("btn-keep-prize").onclick = () => {
  if (!ruletaTemp) return;
  const st = getRuletaState();
  st.premioElegido = ruletaTemp;
  saveRuletaState(st);
  ruletaTemp = null;
  syncRuletaUI();
  showToast("Premio guardado · Ya es tuyo.");
};
$("btn-retry-spin").onclick = () => { ruletaTemp = null; syncRuletaUI(); girarRuleta(); };

$("secret-trigger").onclick = () => {
  if (bookBusy) return;
  clearBookTimers();
  fillBookIndex();
  flashBright(() => {
    $("book-open-view").classList.add("hidden");
    $("book-closed-view").classList.remove("hidden");
    $("btn-open-book").classList.remove("is-opening");
    setModal($("secret-overlay"), true);
  });
};

const closeSecret = () => { bookBusy = false; clearBookTimers(); setModal($("secret-overlay"), false); };
$("btn-close-secret").onclick = closeSecret;
$("secret-backdrop").onclick = closeSecret;

$("btn-open-book").onclick = () => {
  if (bookBusy) return;
  bookBusy = true;
  $("btn-open-book").classList.add("is-opening");
  setTimeout(() => {
    $("book-closed-view").classList.add("hidden");
    $("book-open-view").classList.remove("hidden");
    renderBookPage(1);
    bookBusy = false;
  }, 720);
};

$("btn-prev-page").onclick = () => goPage(pagActual - 1);
$("btn-next-page").onclick = () => goPage(pagActual + 1);
$("page-jump-select").onchange = (e) => goPage(Number(e.target.value));

$("mystery-env-widget").onclick = () => {
  const btn = $("mystery-env-widget");
  sampleIdx = (sampleIdx + 1) % SAMPLE_LABELS.length;
  btn.classList.remove("flip");
  void btn.offsetWidth;
  btn.classList.add("flip");
  emitDust(btn, btn.offsetWidth / 2, btn.offsetHeight / 2, 8);
  setTimeout(() => {
    $("mystery-env-label").textContent = SAMPLE_LABELS[sampleIdx];
  }, 220);
};

$("btn-close-locked").onclick = closeLockedModal;
$("locked-backdrop").onclick = closeLockedModal;
$("btn-close-modal").onclick = () => { clearTimeout(letterSeqTimer); setModal($("letter-modal"), false); };
$("modal-backdrop").onclick = () => { clearTimeout(letterSeqTimer); setModal($("letter-modal"), false); };

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (island.classList.contains("is-expanded")) setIslandExpanded(false);
  else if ($("roulette-overlay").classList.contains("is-open")) closeRuleta();
  else if ($("rewards-overlay").classList.contains("is-open")) setModal($("rewards-overlay"), false);
  else if ($("locked-modal").classList.contains("is-open")) closeLockedModal();
  else if ($("secret-overlay").classList.contains("is-open")) closeSecret();
  else if ($("letter-modal").classList.contains("is-open")) { clearTimeout(letterSeqTimer); setModal($("letter-modal"), false); }
});

// Inicio
reconstruirPlaylist();
loadTrack(0, false);
renderRewards(false);
fillBookIndex();
renderCalendar(false);
updateCountdown();
drawWheel(ruletaAng, faseLuz);
document.fonts?.ready.then(() => drawWheel(ruletaAng, faseLuz));

setInterval(() => {
  updateCountdown();
  if (!ruletaGirando && $("roulette-overlay").classList.contains("is-open")) {
    faseLuz ^= 1;
    drawWheel(ruletaAng, faseLuz);
  }
}, 1000);