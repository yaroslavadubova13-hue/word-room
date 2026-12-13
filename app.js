/* Word Room: personal word review + video gap-fill. No build step, no server. */
(() => {
"use strict";

/* ---------- UI text (en / fr) ---------- */
const T = {
  en: {
    hi: n => `Hi, ${n}`, todaySub: "Your words from our lessons, a few at a time.",
    cards: "cards today", minutes: m => `about ${m} min`, start: "Start today's review",
    allDone: "All done for today", allDoneSub: "Your next words come back tomorrow. Want more?",
    extra: "Extra practice", learning: "learning", known: "known", newW: "new",
    videos: "Videos for you", myWords: "My words", settings: "Settings", back: "Back",
    meet: "New phrase", choose: "Choose the phrase", type: "Write the phrase", fix: "Fix your mistake", gram: "Grammar check", meaning: "What does it mean?",
    gotIt: "I've got it", word: "Word", sentence: "Sentence", check: "Check", next: "Next", choices: "Give me choices", hear: "Listen",
    almost: "Almost! Check the spelling.", tryAgain: "Not quite. Here's a hint:", answerIs: "The answer:",
    copyIt: "Type it once to remember it.", great: "Yes!", lastTime: "Last time you wrote:",
    letters: n => `${n} letters`, sayTitle: "Say it", sayListen: "1. Listen",
    sayOwn: w => `2. Now make your own sentence with “${w}”. Say it out loud.`,
    sayAgain: "3. Say it again and add one more detail: when, where or why?",
    record: "Record", stop: "Stop", play: "Play me", skip: "Skip", done: "Done",
    endTitle: "Nice work", endScore: (a, b) => `${a} of ${b} right the first time`,
    tricky: "Tricky ones (they come back soon):", noTricky: "No tricky ones today.",
    copy: "Copy for my teacher", copied: "Copied. Paste it in our chat or in Notion.", home: "Home",
    vidHint: "The video stops at each gap. Write the missing word.", hearAgain: "Hear it again", cont: "Continue",
    vidDone: "Video finished", vidOffline: "The video can't load right now. You can still do the gaps:",
    vidSay: "Talk about it", search: "Search your words",
    sFont: "Font", sSize: "Text size", sSpace: "Spacing", sBg: "Background", sAuto: "Read aloud automatically", sCalm: "Calm mode (no animations)",
    normal: "Normal", wide: "Wide", light: "Light", cream: "Cream", dark: "Dark", on: "On", off: "Off",
    reset: "Reset my progress", resetQ: "Reset all your progress on this device?",
    noCode: "Ask your teacher for your personal link.", from: "From:", fixLbl: "mistake",
    day: n => `Day ${n}`, chTitle: "30-day memory challenge", chSub: "Each phrase comes back on these days, with a new task every time.",
    stage: ["Choose", "Build", "Listen", "Write", "Recall", "Speak"], wait: n => `${n} here`,
    badge: (n, next) => next ? `You practised on ${n} ${n === 1 ? "day" : "days"}. Next badge: ${next} days.` : `You practised on ${n} days. All badges done!`,
    build: "Build the sentence", buildSub: "Tap the words in the right order.", undo: "Undo", listen: "Listen and write", listenSub: "Press Listen. Write the part you hear.", noSound: "I can't listen now",
    recall: "Remember the phrase", starts: (a, n) => `Starts with “${a}”, ${n} ${n === 1 ? "word" : "words"}`, pick: "Which sentence is right?", rule: "Which rule is it?",
    use: "Say it", useW: "Do you remember the phrase? Say it in your own sentence. A true or invented one is fine.", useF: "Say the whole sentence out loud. Then make your own sentence with the same grammar.",
    reveal: "Show the phrase", revealF: "Show the sentence", useAgain: "Compare. Now say your sentence again and add one more detail.", used: "I said it well", notYet: "Not yet",
  },
  fr: {
    hi: n => `Bonjour, ${n}`, todaySub: "Les mots de nos cours, un peu chaque jour.",
    cards: "cartes aujourd'hui", minutes: m => `environ ${m} min`, start: "Commencer la révision",
    allDone: "C'est fini pour aujourd'hui", allDoneSub: "Les prochains mots reviennent demain. Encore un peu ?",
    extra: "Entraînement en plus", learning: "en cours", known: "acquis", newW: "nouveaux",
    videos: "Vidéos pour toi", myWords: "Mes mots", settings: "Réglages", back: "Retour",
    meet: "Nouvelle expression", choose: "Choisis l'expression", type: "Écris l'expression", fix: "Corrige ton erreur", gram: "Grammaire", meaning: "Ça veut dire quoi ?",
    gotIt: "C'est bon", word: "Mot", sentence: "Phrase", check: "Vérifier", next: "Suivant", choices: "Propose-moi des choix", hear: "Écouter",
    almost: "Presque ! Vérifie l'orthographe.", tryAgain: "Pas tout à fait. Un indice :", answerIs: "La réponse :",
    copyIt: "Écris-la une fois pour la retenir.", great: "Oui !", lastTime: "La dernière fois, tu as écrit :",
    letters: n => `${n} lettres`, sayTitle: "À l'oral", sayListen: "1. Écoute",
    sayOwn: w => `2. Fais ta propre phrase avec « ${w} ». Dis-la à voix haute.`,
    sayAgain: "3. Redis-la et ajoute un détail : quand, où ou pourquoi ?",
    record: "Enregistrer", stop: "Arrêter", play: "M'écouter", skip: "Passer", done: "Terminé",
    endTitle: "Bravo", endScore: (a, b) => `${a} sur ${b} justes du premier coup`,
    tricky: "Les difficiles (ils reviennent bientôt) :", noTricky: "Aucune difficulté aujourd'hui.",
    copy: "Copier pour ma prof", copied: "Copié. Colle-le dans notre chat ou dans Notion.", home: "Accueil",
    vidHint: "La vidéo s'arrête à chaque trou. Écris le mot qui manque.", hearAgain: "Réécouter", cont: "Continuer",
    vidDone: "Vidéo terminée", vidOffline: "La vidéo ne se charge pas. Tu peux quand même faire les trous :",
    vidSay: "Parlons-en", search: "Chercher un mot",
    sFont: "Police", sSize: "Taille du texte", sSpace: "Espacement", sBg: "Fond", sAuto: "Lecture automatique", sCalm: "Mode calme (sans animations)",
    normal: "Normal", wide: "Large", light: "Clair", cream: "Crème", dark: "Sombre", on: "Oui", off: "Non",
    reset: "Effacer ma progression", resetQ: "Effacer toute ta progression sur cet appareil ?",
    noCode: "Demande ton lien personnel à ta prof.", from: "Leçon :", fixLbl: "erreur",
    day: n => `Jour ${n}`, chTitle: "Défi mémoire de 30 jours", chSub: "Chaque expression revient ces jours-là, avec un nouvel exercice à chaque fois.",
    stage: ["Choisir", "Construire", "Écouter", "Écrire", "Retrouver", "Parler"], wait: n => `${n} ici`,
    badge: (n, next) => next ? `Jours d'entraînement : ${n}. Prochain badge : ${next} jours.` : `Jours d'entraînement : ${n}. Tous les badges sont gagnés !`,
    build: "Construis la phrase", buildSub: "Touche les mots dans le bon ordre.", undo: "Annuler", listen: "Écoute et écris", listenSub: "Appuie sur Écouter. Écris la partie que tu entends.", noSound: "Je ne peux pas écouter",
    recall: "Retrouve l'expression", starts: (a, n) => `Commence par « ${a} », ${n} ${n === 1 ? "mot" : "mots"}`, pick: "Quelle phrase est correcte ?", rule: "C'est quelle règle ?",
    use: "À l'oral", useW: "Tu te souviens de l'expression ? Utilise-la dans ta propre phrase, vraie ou inventée.", useF: "Dis la phrase entière à voix haute. Puis fais ta propre phrase avec la même grammaire.",
    reveal: "Voir l'expression", revealF: "Voir la phrase", useAgain: "Compare. Redis ta phrase et ajoute un détail.", used: "C'est réussi", notYet: "Pas encore",
  }
};

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const today = () => new Date().toLocaleDateString("en-CA");
const addDays = (d, n) => { const x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + n); return x.toLocaleDateString("en-CA"); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hash = s => { let h = 5381; for (const ch of s) h = (h * 33 ^ ch.charCodeAt(0)) >>> 0; return h.toString(36); };
const ICON = {
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>',
};

/* ---------- student code + data ---------- */
const qs = new URLSearchParams(location.search);
let code = (qs.get("s") || location.hash.replace(/^#\/?s=/, "") || localStorage.getItem("wr:last") || "").replace(/[^a-z0-9]/gi, "");
let D = null, VID = {}, L = T.en, S = null;
const KEY = () => "wr:" + code;

function loadState() {
  try { S = JSON.parse(localStorage.getItem(KEY())) || {}; } catch { S = {}; }
  S.cards ||= {}; S.log ||= []; S.vids ||= {};
  S.set ||= { font: "lexend", size: 18, space: "normal", bg: "light", auto: false, calm: false };
}
const save = () => localStorage.setItem(KEY(), JSON.stringify(S));

function applySettings() {
  const r = document.documentElement, s = S.set;
  r.dataset.font = s.font; r.dataset.space = s.space; r.dataset.bg = s.bg; r.dataset.calm = s.calm ? "1" : "0";
  r.dataset.accent = D?.accent || "rose";
  r.style.setProperty("--fs", s.size + "px");
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(r).getPropertyValue("--bg").trim() || "#FBFAF7";
}

/* items → stable ids */
function prepItems() {
  D.items.forEach(it => {
    it.t ||= "w";
    it.id = it.id || hash(it.t + "|" + (it.c || it.q));
    if (it.t === "w") {
      const parts = []; it.e.replace(/\[\[(.+?)\]\]/g, (_, g) => parts.push(g));
      it.ans = parts.length ? parts : [it.c];
    }
  });
}

/* ---------- speech ---------- */
let voices = [];
const loadVoices = () => { voices = speechSynthesis.getVoices(); };
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/\[\[|\]\]/g, "").replace(/…/g, ""));
  const lang = D?.voice || "en-GB";
  u.lang = lang; u.rate = .92;
  const v = voices.find(v => v.lang === lang && /natural|neural|online/i.test(v.name)) || voices.find(v => v.lang === lang) || voices.find(v => v.lang.startsWith(lang.slice(0, 2)));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
const sayBtn = (text, label) => `<button class="say" data-say="${esc(text)}">${ICON.spk}<span>${esc(label || L.hear)}</span></button>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) speak(b.dataset.say); });

/* ---------- answer checking ---------- */
function norm(s) {
  return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"')
    .replace(/won't/g, "will not").replace(/can't/g, "can not").replace(/cannot/g, "can not").replace(/n't/g, " not")
    .replace(/'ll\b/g, " will").replace(/'m\b/g, " am").replace(/'ve\b/g, " have").replace(/'re\b/g, " are")
    .replace(/[.!?,;:"()]/g, "").replace(/…/g, "").replace(/\s+/g, " ").trim();
}
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
/* returns "ok" | "near" | "no" */
function judge(given, accepted) {
  const g = norm(given); if (!g) return "no";
  for (const a of accepted) for (const alt of String(a).split("|")) if (norm(alt) === g) return "ok";
  for (const a of accepted) for (const alt of String(a).split("|")) { const n = norm(alt); if (n.length > 3 && lev(n, g) <= (n.length > 8 ? 2 : 1)) return "near"; }
  return "no";
}
const letterHint = a => a.split(" ").map(w => w[0] + "·".repeat(Math.max(0, w.length - 1))).join("  ");

/* ---------- spaced review ---------- */
/* box n = the next checkpoint. Reviews land on day 1, 3, 7, 10, 15 and 30 after the first meeting, then every 60 days. */
const DAYS = [0, 1, 3, 7, 10, 15, 30];
const STEPS = [0, 1, 2, 4, 3, 5, 15, 60]; // days to wait after reaching box n
const BADGES = [3, 7, 10, 15, 30], NEW_PER_DAY = 5;
const practiceDays = () => new Set(S.log.map(x => x.d)).size;
function stats() {
  let n = 0, l = 0, k = 0;
  D.items.forEach(it => { const c = S.cards[it.id]; if (!c) n++; else if (c.b >= 5) k++; else l++; });
  return { n, l, k };
}
function buildSession(extra) {
  const t = today();
  const due = D.items.filter(it => S.cards[it.id] && S.cards[it.id].due <= t)
    .sort((a, b) => S.cards[a.id].due.localeCompare(S.cards[b.id].due));
  const fresh = D.items.filter(it => !S.cards[it.id]).sort((a, b) => b.d.localeCompare(a.d));
  let q = [];
  if (extra) {
    q = shuffle(D.items.filter(it => S.cards[it.id])).slice(0, 10);
    if (q.length < 10) q = q.concat(fresh.slice(0, 10 - q.length));
  } else {
    q = due.slice(0, 10);
    const newToday = Object.values(S.cards).filter(c => c.n === t).length;
    const room = Math.min(10 - q.length, (D.newPerDay || NEW_PER_DAY) - newToday);
    if (room > 0) q = q.concat(interleave(fresh).slice(0, room));
  }
  return shuffle(q);
}
/* mix word cards and mistake cards so the new ones are not all the same type */
function interleave(list) {
  const w = list.filter(i => i.t === "w"), f = list.filter(i => i.t === "fix").sort((a, b) => !!b.w - !!a.w), out = []; // their own mistakes first
  while (w.length || f.length) { if (w.length) out.push(w.shift()); if (w.length) out.push(w.shift()); if (f.length) out.push(f.shift()); }
  return out;
}
function grade(it, result) { // result: "first" | "second" | "missed"
  const c = S.cards[it.id] || { b: 0, seen: 0, miss: 0, n: today() };
  c.seen++;
  if (c.due && c.due > today()) { // extra practice before the due day: don't move the checkpoint
    if (result === "missed") { c.miss++; c.due = addDays(today(), 1); }
    S.cards[it.id] = c; return save();
  }
  if (result === "first") c.b = Math.min(c.b + 1, STEPS.length - 1);
  else if (result === "second") c.b = Math.max(c.b, 1);
  else { c.b = Math.max(1, c.b - 2); c.miss++; }
  c.due = addDays(today(), result === "missed" ? 1 : STEPS[c.b]);
  S.cards[it.id] = c; save();
}

/* ---------- screens ---------- */
function top(left, right) {
  return `<div class="top">${left}${right || ""}</div>`;
}
const brand = () => `<div class="brand"><span class="dot"></span>Word Room</div>`;
const iconBtn = (act, icon, label) => `<button class="iconbtn" data-act="${act}" aria-label="${esc(label)}">${ICON[icon]}</button>`;

function home() {
  stopPlayer();
  const st = stats(), sess = buildSession(false);
  const n = sess.length;
  const vids = (D.videos || []).filter(id => VID[id]);
  app.innerHTML = `<div class="wrap fade">
    ${top(brand(), iconBtn("settings", "gear", L.settings))}
    <h1>${esc(L.hi(D.name))}</h1>
    <p class="sub">${esc(L.todaySub)}</p>
    <div class="card hero">
      ${n ? `<div class="big">${n}</div><div class="meta">${esc(L.cards)} · ${esc(L.minutes(Math.max(3, Math.round(n * .6))))}</div>
        <button class="btn primary wide" data-act="start">${esc(L.start)}</button>`
      : `<div class="big" style="font-size:1.6rem">${esc(L.allDone)}</div><div class="meta">${esc(L.allDoneSub)}</div>
        <button class="btn wide" data-act="extra">${esc(L.extra)}</button>`}
    </div>
    <div class="stats">
      <div class="stat"><b>${st.l}</b><span>${esc(L.learning)}</span></div>
      <div class="stat"><b>${st.k}</b><span>${esc(L.known)}</span></div>
      <div class="stat"><b>${st.n}</b><span>${esc(L.newW)}</span></div>
    </div>
    ${challengeHTML()}
    ${vids.length ? `<h2>${esc(L.videos)}</h2><div class="list">${vids.map(id => {
      const v = VID[id], done = (S.vids[id]?.done || []).length;
      return `<button class="tile" data-act="video" data-id="${id}">
        <img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy">
        <div><div class="tt">${esc(v.title)}</div>
        <div class="ts"><span class="tag">${esc(v.topic)}</span> · ${v.minutes} min · ${done}/${v.gaps.length}</div></div></button>`;
    }).join("")}</div>` : ""}
    <h2>${esc(L.myWords)}</h2>
    <button class="btn wide ghost" data-act="words">${esc(L.myWords)} · ${D.items.length}</button>
  </div>`;
}

function challengeHTML() {
  const at = [0, 0, 0, 0, 0, 0, 0], n = practiceDays(), next = BADGES.find(b => b > n);
  D.items.forEach(it => { const c = S.cards[it.id]; if (c && c.b >= 1 && c.b <= 6) at[c.b]++; });
  return `<h2>${esc(L.chTitle)}</h2><div class="card ch"><p class="sub">${esc(L.chSub)}</p>
    <div class="steps">${DAYS.slice(1).map((d, i) => `<div class="step${at[i + 1] ? " on" : ""}"><b>${esc(L.day(d))}</b><span>${esc(L.stage[i])}</span><i>${esc(L.wait(at[i + 1]))}</i></div>`).join("")}</div>
    <div class="badges" aria-hidden="true">${BADGES.map(b => `<span class="badge${n >= b ? " got" : ""}">${b}</span>`).join("")}</div>
    <p class="muted" style="margin:10px 0 0;font-size:.9rem">${esc(L.badge(n, next))}</p></div>`;
}

/* ---------- review session ---------- */
let Q = null; // {list, i, first:{id:true}, tricky:[], total}
function startSession(extra) {
  const list = buildSession(extra);
  if (!list.length) return home();
  Q = { list, i: 0, firstOk: 0, total: list.length, tricky: [], requeued: new Set(), done: [] };
  nextCard();
}
function progress() {
  const pct = Math.round(Q.i / Q.list.length * 100);
  return top(`${iconBtn("home", "x", L.home)}<div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>`,
    `<div class="count">${Math.min(Q.i + 1, Q.list.length)} / ${Q.list.length}</div>`);
}
function nextCard() {
  if (Q.i >= Q.list.length) return speakStep();
  const it = Q.list[Q.i], c = S.cards[it.id], fix = it.t === "fix";
  Q.label = "";
  if (Q.requeued.has(it.id)) return fix ? cardFix(it) : cardChoose(it);
  if (!c) return fix ? cardFix(it) : cardMeet(it);
  let b = c.b;
  if (c.due > today()) b = 1 + (Math.random() * 6 | 0);          // extra practice: any task
  else if (b >= 1 && b <= 6) Q.label = L.day(DAYS[b]) + " · ";
  if (b >= 7) b = 4 + (Math.random() * 3 | 0);                   // finished the 30 days: one of the harder tasks
  // a new kind of task at every checkpoint, from recognising to using
  if (fix) return [cardFix, cardPick, cardBuild, cardHearFix, cardFix, cardRule, cardUse][b](it);
  return [cardChoose, cardChoose, cardBuild, cardHear, cardType, cardRecall, cardUse][b](it);
}
function finishCard(it, result, wrongGiven) {
  if (!Q.requeued.has(it.id)) {
    grade(it, result);
    if (result === "first") Q.firstOk++;
    else Q.tricky.push({ it, given: wrongGiven });
    if (result === "missed") { Q.requeued.add(it.id); Q.list.push(it); }
    Q.done.push(it);
  }
  Q.i++; nextCard();
}
const exampleHTML = (it, mode) => {
  let k = 0;
  return esc(it.e).replace(/\[\[(.+?)\]\]/g, (_, g) => mode === "mark" ? `<mark>${g}</mark>`
    : mode === "blank" ? `<span class="blank">&nbsp;</span>`
    : `<input class="gap" data-k="${k++}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="gap" size="${Math.max(4, g.length)}">`);
};
const plain = it => it.e.replace(/\[\[|\]\]/g, "");

function cardMeet(it) {
  app.innerHTML = `<div class="wrap fade">${progress()}
    <div class="kind">${esc(L.meet)}</div>
    <div class="card">
      <div class="chunk">${esc(it.c)}</div>
      <p class="mean">${esc(it.m)}</p>
      <p class="ex">${exampleHTML(it, "mark")}</p>
      <div class="row">${sayBtn(it.c, L.word)}${sayBtn(plain(it), L.sentence)}</div>
      <p class="muted" style="font-size:.85rem;margin:16px 0 0">${esc(L.from)} ${esc(it.src)}</p>
    </div>
    <div class="actions"><button class="btn primary" data-act="meetok">${esc(L.gotIt)}</button></div></div>`;
  if (S.set.auto) speak(plain(it));
  $("[data-act=meetok]").focus();
  $("[data-act=meetok]").onclick = () => cardMeaning(it);
}
function distractors(it, n, field) {
  const pool = D.items.filter(x => x.t === "w" && x.id !== it.id);
  const same = shuffle(pool.filter(x => x.src === it.src)), other = shuffle(pool.filter(x => x.src !== it.src));
  const out = []; for (const x of same.concat(other)) { const v = field(x); if (v !== field(it) && !out.includes(v)) out.push(v); if (out.length >= n) break; }
  return out;
}
function cardMeaning(it) {
  const opts = shuffle([it.m, ...distractors(it, 2, x => x.m)]);
  mcScreen(it, L.meaning, `<div class="chunk">${esc(it.c)}</div>`, opts, it.m, true);
}
function cardChoose(it) {
  const ans = it.ans.join(" … ");
  const opts = shuffle([ans, ...distractors(it, 2, x => x.ans.join(" … "))]);
  mcScreen(it, L.choose, `<p class="ex">${exampleHTML(it, "blank")}</p><p class="mean">${esc(it.m)}</p>`, opts, ans, false, letterHint(it.ans[0]));
}
/* multiple choice: wrong → hint → second try; a second miss shows the answer */
function mcScreen(it, kind, body, opts, right, practiceOnly, hint, helped) {
  let tries = 0;
  app.innerHTML = `<div class="wrap fade">${progress()}<div class="kind">${esc((Q.label || "") + kind)}</div>
    <div class="card">${body}<div class="opts">${opts.map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>
    <div id="fb"></div></div><div class="actions" id="act"></div></div>`;
  app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    if (b.disabled) return;
    tries++;
    const fb = $("#fb");
    if (b.dataset.v === right) {
      b.classList.add("ok"); app.querySelectorAll(".opt").forEach(x => x.disabled = true);
      fb.innerHTML = `<div class="fb ok"><b>${esc(L.great)}</b> ${it.e ? esc(plain(it)) : ""} ${it.e ? sayBtn(plain(it)) : ""}</div>`;
      if (S.set.auto && it.e) speak(plain(it));
      done(practiceOnly ? null : (tries === 1 && !helped ? "first" : "second"));
    } else {
      b.classList.add("no"); b.disabled = true;
      if (tries === 1) fb.innerHTML = `<div class="fb hint">${hint ? `${esc(L.tryAgain)} <b>${esc(hint)}</b>` : esc(L.tryAgain.replace(/[.:]\s*[^.:]*:$/, "."))}</div>`;
      if (tries >= 2) {
        app.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.dataset.v === right) x.classList.add("ok"); });
        fb.innerHTML = `<div class="fb show">${esc(L.answerIs)} <b>${esc(right)}</b></div>`;
        done(practiceOnly ? null : "missed", b.dataset.v);
      }
    }
  });
  function done(res, given) {
    $("#act").innerHTML = `<button class="btn primary" id="nx">${esc(L.next)}</button>`;
    $("#nx").focus();
    $("#nx").onclick = () => {
      if (res === null) { // meaning check after a new card: counts as the first look
        if (!S.cards[it.id]) { S.cards[it.id] = { b: 0, seen: 0, miss: 0, n: today(), due: today() }; grade(it, tries === 1 ? "first" : "second"); }
        Q.done.push(it); if (tries === 1) Q.firstOk++; else Q.tricky.push({ it });
        Q.i++; return nextCard();
      }
      finishCard(it, res, given);
    };
  }
}
function cardType(it) { typeScreen(it, L.type, `<p class="ex">${exampleHTML(it, "input")}</p><p class="mean">${esc(it.m)}</p>`, it.ans.map(a => [a]), () => letterHint(it.ans[0])); }
const gapInput = it => `<input class="gap" data-k="0" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="gap" size="${Math.max(5, it.a[0].length)}">`;
function cardFix(it) {
  const body = (it.w ? `<p class="was">${esc(L.lastTime)} <s>${esc(it.w)}</s></p>` : "") + `
    <p class="ex">${esc(it.q).replace("___", gapInput(it))}</p>`;
  typeScreen(it, it.w ? L.fix : L.gram, body, [it.a], () => it.tip);
}
/* typing: hint after 1st miss, answer after 2nd. "Give me choices" turns it into multiple choice. */
function typeScreen(it, kind, body, answers, hintFn, field) {
  let tries = 0;
  app.innerHTML = `<div class="wrap fade">${progress()}<div class="kind">${esc((Q.label || "") + kind)}</div>
    <div class="card">${body}<div id="fb"></div></div>
    <div class="actions" id="act"><button class="btn ghost" id="ch">${esc(L.choices)}</button><button class="btn primary" id="ck">${esc(L.check)}</button></div></div>`;
  const inputs = [...app.querySelectorAll(".gap")];
  inputs[0]?.focus();
  inputs.forEach((inp, i) => inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); (inputs[i + 1] && !inputs[i + 1].value) ? inputs[i + 1].focus() : check(); } }));
  $("#ck").onclick = check;
  $("#ch").onclick = () => {
    const right = answers.map(a => String(a[0]).split("|")[0]).join(" … ");
    const wrong = it.t === "fix" ? wrongForms(it) : distractors(it, 2, field || (x => x.ans.join(" … ")));
    const opts = shuffle([right, ...wrong.slice(0, 2)]);
    mcScreen(it, kind, body.replace(/<input[^>]*>/g, '<span class="blank">&nbsp;</span>'), opts, right, false, hintFn(), true);
  };
  function check() {
    const res = inputs.map((inp, i) => judge(inp.value, answers[i] || answers[0]));
    const fb = $("#fb");
    if (res.every(r => r === "ok")) {
      inputs.forEach(i => { i.classList.add("ok"); i.readOnly = true; });
      const full = it.t === "fix" ? fullFix(it, inputs[0].value) : plain(it);
      fb.innerHTML = `<div class="fb ok"><b>${esc(L.great)}</b> ${esc(full)} ${sayBtn(full)}</div>`;
      if (S.set.auto) speak(full);
      return next(tries === 0 ? "first" : "second");
    }
    tries++;
    if (res.some(r => r === "near") && tries === 1) { fb.innerHTML = `<div class="fb hint">${esc(L.almost)}${it.t === "fix" ? " " + esc(it.tip) : ""}</div>`; return; }
    if (tries === 1) {
      fb.innerHTML = `<div class="fb hint">${esc(L.tryAgain)} <b>${esc(hintFn())}</b></div>`;
      const bad = inputs.find((_, i) => res[i] !== "ok"); bad?.select(); return;
    }
    const given = inputs.map(i => i.value || "(empty)").join(" … ");
    const right = answers.map(a => String(a[0]).split("|")[0]);
    inputs.forEach((inp, i) => { inp.value = ""; inp.placeholder = right[i] || ""; });
    fb.innerHTML = `<div class="fb show">${esc(L.answerIs)} <b>${esc(right.join(" … "))}</b><br><span class="muted">${esc(L.copyIt)}</span></div>`;
    inputs[0].focus();
    $("#ch").remove();
    $("#ck").textContent = L.next;
    $("#ck").onclick = () => finishCard(it, "missed", given);
  }
  function next(res) {
    $("#act").innerHTML = `<button class="btn primary" id="nx">${esc(L.next)}</button>`;
    $("#nx").focus(); $("#nx").onclick = () => finishCard(it, res);
  }
}

/* ---------- the other checkpoint tasks ---------- */
/* a grammar card as a finished sentence: "If I ___ (know)…" + "had known" → "If I had known…" */
function fullFix(it, form) {
  return it.q.replace("___", String(form).trim()).replace(/\s*\([^)]*\)/g, "").replace(/\s+'(ll|m|s|ve|re|d)\b/g, "'$1").replace(/\s{2,}/g, " ").trim()
    .replace(/(^|[.!?]\s+)(['"“‘]?)([a-zà-ÿ])/g, (_, a, q, b) => a + q + b.toUpperCase());
}
const sentence = it => it.t === "fix" ? fullFix(it, it.a[0]) : plain(it);
/* wrong options for a grammar card: her own old mistake, the bare verb, then other answers of the same length */
function wrongForms(it) {
  const ok = it.a.flatMap(a => String(a).split("|")).map(norm), right = it.a[0];
  const cue = (it.q.match(/\(([^)]+)\)/) || [])[1] || "";
  const base = cue === cue.toLowerCase() || cue === cue.toUpperCase() ? cue.toLowerCase().replace(/\s*\/\s*/g, " ") : ""; // "(not / wear)" → "not wear"
  const verb = x => /\([a-z]/.test(x.q); // verb cards get verb forms, preposition cards get prepositions
  const rest = shuffle(D.items.filter(x => x.t === "fix" && x.id !== it.id)).sort((x, y) => (verb(y) === verb(it)) - (verb(x) === verb(it))).map(x => x.a[0].split("|")[0]);
  const len = s => s.split(" ").length, out = [];
  const add = x => { if (x && !ok.includes(norm(x)) && !out.some(o => norm(o) === norm(x))) out.push(x); };
  add(it.w !== "(empty)" ? it.w : ""); (it.x || [base]).forEach(add); // x = wrong options written by hand
  if (out.length) return out; // another card's answer could make a correct sentence here, so only real mistakes
  [...rest.filter(x => len(x) === len(right)), ...rest].forEach(add);
  return out;
}
/* grammar, day 1: judge whole sentences */
function cardPick(it) {
  const right = sentence(it);
  mcScreen(it, L.pick, "", shuffle([right, ...wrongForms(it).slice(0, 2).map(w => fullFix(it, w))]), right, false, it.tip);
}
/* grammar, day 15: name the rule behind a right sentence (the other rules are the least similar ones) */
function cardRule(it) {
  const bag = s => new Set(norm(s).split(" ").filter(w => w.length > 3)), mine = bag(it.tip);
  const tips = [...new Set(D.items.filter(x => x.t === "fix" && x.tip !== it.tip).map(x => x.tip))]
    .map(s => [s, [...bag(s)].filter(w => mine.has(w)).length]).sort((a, b) => a[1] - b[1]).filter((x, i, a) => x[1] === 0 || i < 4).map(x => x[0]);
  if (tips.length < 2) return cardFix(it);
  mcScreen(it, L.rule, `<p class="ex" style="margin-top:0">${esc(sentence(it))}</p>`, shuffle([it.tip, ...shuffle(tips).slice(0, 2)]), it.tip);
}
/* word order: tap the pieces */
function cardBuild(it) {
  const full = sentence(it), words = full.replace(/[.!?]+$/, "").split(/\s+/);
  if (words.length < 4) return it.t === "fix" ? cardFix(it) : cardType(it);
  const size = Math.ceil(words.length / 8), right = [];
  for (let i = 0; i < words.length; i += size) right.push(words.slice(i, i + size).join(" "));
  let order = shuffle(right.map((_, i) => i));
  if (order.every((x, i) => x === i)) order.reverse();
  let picked = [], tries = 0;
  app.innerHTML = `<div class="wrap fade">${progress()}<div class="kind">${esc((Q.label || "") + L.build)}</div>
    <div class="card"><p class="mean">${esc(it.t === "fix" ? L.buildSub : it.m)}</p>${it.t === "fix" ? "" : `<p class="muted" style="font-size:.9rem;margin:0">${esc(L.buildSub)}</p>`}
      <div class="built" id="bl" aria-live="polite"></div><div class="pieces" id="pc"></div><div id="fb"></div></div>
    <div class="actions" id="act"><button class="btn ghost" id="un">${esc(L.undo)}</button><button class="btn primary" id="ck">${esc(L.check)}</button></div></div>`;
  const draw = () => {
    $("#bl").textContent = picked.map(i => right[i]).join(" ") || " ";
    $("#pc").innerHTML = order.map(i => `<button class="piece" data-i="${i}" ${picked.includes(i) ? "disabled" : ""}>${esc(right[i])}</button>`).join("");
    $("#ck") && ($("#ck").disabled = picked.length < right.length);
  };
  $("#pc").onclick = e => { const b = e.target.closest(".piece"); if (b && !b.disabled) { picked.push(+b.dataset.i); draw(); } };
  $("#un").onclick = () => { picked.pop(); draw(); };
  $("#ck").onclick = () => {
    if (picked.map(i => right[i]).join(" ") === right.join(" ")) return end("ok", `<b>${esc(L.great)}</b> ${esc(full)} ${sayBtn(full)}`, tries ? "second" : "first");
    if (++tries === 1) { // keep the part that is right, put the rest back
      let k = 0; while (right[picked[k]] === right[k]) k++;
      picked = picked.slice(0, k); draw();
      $("#fb").innerHTML = `<div class="fb hint">${esc(L.tryAgain)} <b>${esc(right.slice(0, k + 1).join(" "))} …</b></div>`; return;
    }
    end("show", `${esc(L.answerIs)} <b>${esc(full)}</b> ${sayBtn(full)}`, "missed");
  };
  function end(cls, html, res) {
    $("#pc").innerHTML = ""; $("#fb").innerHTML = `<div class="fb ${cls}">${html}</div>`;
    $("#act").innerHTML = `<button class="btn primary" id="nx">${esc(L.next)}</button>`;
    $("#nx").focus(); $("#nx").onclick = () => finishCard(it, res);
  }
  draw();
}
/* dictation: hear the sentence, write the phrase. No sound → the same gap without audio */
const canSpeak = () => "speechSynthesis" in window && voices.some(v => v.lang.slice(0, 2) === (D.voice || "en-GB").slice(0, 2));
function hearScreen(it, gapHTML, answers, hint, plan) {
  if (!canSpeak()) return plan(it);
  typeScreen(it, L.listen, `<p class="mean">${esc(L.listenSub)}</p><div class="row">${sayBtn(sentence(it), L.hear)}<button class="say ns" id="ns">${esc(L.noSound)}</button></div><p class="ex">${gapHTML}</p>`, answers, hint);
  $("#ns").onclick = () => plan(it);
  speak(sentence(it));
}
function cardHear(it) { hearScreen(it, exampleHTML(it, "input"), it.ans.map(a => [a]), () => letterHint(it.ans[0]), cardType); }
function cardHearFix(it) { hearScreen(it, esc(it.q.replace(/\s*\([^)]*\)/g, "")).replace("___", gapInput(it)), [it.a], () => it.tip, cardFix); }
/* from meaning only: no sentence to lean on */
function cardRecall(it) {
  const c = it.c.replace(/^…\s*/, ""), core = c.replace(/^(an?|the|to|les?|la|une?|des)\s+|^l['’]/i, "");
  const ok = [c, core, ...(it.ans.length === 1 ? [it.ans[0], it.ans[0].replace(/^(an?|the|to)\s+/i, "")] : [])];
  typeScreen(it, L.recall, `<p class="ex" style="margin-top:0">${esc(it.m)}</p><p class="muted">${esc(L.starts(core[0], core.split(/\s+/).length))}</p><p class="ex"><input class="gap" data-k="0" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(L.recall)}" size="${Math.max(10, Math.min(24, c.length))}"></p>`,
    [ok], () => letterHint(core), x => x.c);
}
/* day 30: use it in speech, compare with the model, say it again */
function cardUse(it) {
  const fix = it.t === "fix";
  app.innerHTML = `<div class="wrap fade">${progress()}<div class="kind">${esc((Q.label || "") + L.use)}</div>
    <div class="card"><p class="ex" style="margin-top:0">${esc(fix ? it.q.replace("___", "_____") : it.m)}</p><p><b>${esc(fix ? L.useF : L.useW)}</b></p>
      <div class="row"><button class="btn small" id="r1">● ${esc(L.record)}</button><span id="o1"></span></div><div id="rv"></div></div>
    <div class="actions" id="act"><button class="btn primary" id="sh">${esc(fix ? L.revealF : L.reveal)}</button></div></div>`;
  $("#r1").onclick = () => toggleRec($("#r1"), $("#o1"));
  $("#sh").onclick = () => {
    if (rec && rec.state === "recording") rec.stop();
    $("#rv").innerHTML = `<div class="fb show">${fix ? `<b>${esc(sentence(it))}</b><br>${esc(it.tip)}` : `<b>${esc(it.c)}</b><br>${exampleHTML(it, "mark")}`}<div class="row" style="margin-top:10px">${sayBtn(sentence(it), L.hear)}</div></div>
      <p><b>${esc(L.useAgain)}</b></p><div class="row"><button class="btn small" id="r2">● ${esc(L.record)}</button><span id="o2"></span></div>`;
    $("#r2").onclick = () => toggleRec($("#r2"), $("#o2"));
    $("#act").innerHTML = `<button class="btn" id="ny">${esc(L.notYet)}</button><button class="btn primary" id="us">${esc(L.used)}</button>`;
    const go = res => { if (rec && rec.state === "recording") rec.stop(); finishCard(it, res); };
    $("#ny").onclick = () => go("missed"); $("#us").onclick = () => go("first");
  };
}

/* ---------- speaking: model → own sentence → repeat with more ---------- */
let rec = null, recChunks = [], recUrl = null;
async function toggleRec(btn, out) {
  if (rec && rec.state === "recording") { rec.stop(); return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recChunks = []; rec = new MediaRecorder(stream);
    rec.ondataavailable = e => recChunks.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      if (recUrl) URL.revokeObjectURL(recUrl);
      recUrl = URL.createObjectURL(new Blob(recChunks, { type: rec.mimeType }));
      btn.innerHTML = "● " + esc(L.record);
      out.innerHTML = `<button class="say" id="pl">▶ ${esc(L.play)}</button>`;
      out.querySelector("#pl").onclick = () => new Audio(recUrl).play();
    };
    rec.start(); btn.innerHTML = `<span class="rec"></span> ${esc(L.stop)}`;
  } catch { btn.disabled = true; btn.textContent = "🎙 ✕"; }
}
function speakStep() {
  const words = Q.done.filter(i => i.t === "w");
  if (!words.length) return endScreen();
  const pick = (Q.tricky.map(x => x.it).find(i => i.t === "w")) || shuffle(words)[0];
  app.innerHTML = `<div class="wrap fade">${top(iconBtn("home", "x", L.home))}
    <div class="kind">${esc(L.sayTitle)}</div>
    <div class="card">
      <div class="chunk">${esc(pick.c)}</div>
      <p><b>${esc(L.sayListen)}</b></p><p class="ex">${exampleHTML(pick, "mark")}</p>${sayBtn(plain(pick), L.hear)}
      <p style="margin-top:22px"><b>${esc(L.sayOwn(pick.c))}</b></p>
      <div class="row"><button class="btn small" id="r1">● ${esc(L.record)}</button><span id="o1"></span></div>
      <p style="margin-top:22px"><b>${esc(L.sayAgain)}</b></p>
      <div class="row"><button class="btn small" id="r2">● ${esc(L.record)}</button><span id="o2"></span></div>
    </div>
    <div class="actions"><button class="btn ghost" id="sk">${esc(L.skip)}</button><button class="btn primary" id="dn">${esc(L.done)}</button></div></div>`;
  if (S.set.auto) speak(plain(pick));
  $("#r1").onclick = () => toggleRec($("#r1"), $("#o1"));
  $("#r2").onclick = () => toggleRec($("#r2"), $("#o2"));
  $("#sk").onclick = $("#dn").onclick = () => { if (rec && rec.state === "recording") rec.stop(); endScreen(pick.c); };
}
function endScreen(spoke) {
  const day = new Date().toLocaleDateString(D.ui === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "short" });
  S.log.push({ d: today(), ok: Q.firstOk, n: Q.total, tricky: Q.tricky.map(x => x.it.id) }); save();
  const lines = Q.tricky.map(x => x.it.t === "fix"
    ? `- ${x.it.q} → "${x.given || "?"}" (correct: ${x.it.a[0]})`
    : `- ${x.it.c}${x.given ? ` → "${x.given}"` : ""}`);
  const report = `${D.name} · Word Room · ${day}: ${Q.firstOk}/${Q.total}\n` + (lines.length ? "Tricky:\n" + lines.join("\n") : "No mistakes!") + (spoke ? `\nSpoke: own sentence with "${spoke}"` : "");
  app.innerHTML = `<div class="wrap fade">${top(brand())}
    <h1>${esc(L.endTitle)}</h1><p class="sub">${esc(L.endScore(Q.firstOk, Q.total))}</p>
    <div class="card">${Q.tricky.length ? `<p><b>${esc(L.tricky)}</b></p><div class="words">${Q.tricky.map(x => `<div class="w"><div><b>${esc(x.it.t === "fix" ? sentence(x.it) : x.it.c)}</b><span>${esc(x.it.t === "fix" ? x.it.tip : x.it.m)}</span></div></div>`).join("")}</div>` : `<p>${esc(L.noTricky)}</p>`}</div>
    <div class="actions"><button class="btn" id="cp">${esc(L.copy)}</button><button class="btn primary" data-act="home">${esc(L.home)}</button></div>
    <p class="muted center" id="cpm"></p></div>`;
  $("#cp").onclick = () => copy(report);
}
function copy(text) {
  (navigator.clipboard?.writeText(text) || Promise.reject()).then(() => $("#cpm").textContent = L.copied).catch(() => {
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); $("#cpm").textContent = L.copied;
  });
}

/* ---------- video gap-fill ---------- */
let player = null, timer = null, ytReady = null;
function loadYT() {
  if (ytReady) return ytReady;
  ytReady = new Promise((res, rej) => {
    window.onYouTubeIframeAPIReady = res;
    const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = rej; document.head.appendChild(s);
    setTimeout(() => rej(new Error("timeout")), 9000);
  });
  return ytReady;
}
function stopPlayer() { clearInterval(timer); timer = null; if (player) { try { player.destroy(); } catch { } player = null; } }
function video(id) {
  stopPlayer();
  const v = VID[id], st = (S.vids[id] ||= { done: [], miss: [] });
  let k = 0, waiting = false, replayTo = null;
  app.innerHTML = `<div class="wrap fade">${top(iconBtn("home", "back", L.back))}
    <h1 style="font-size:1.35rem">${esc(v.title)}</h1><p class="sub">${esc(L.vidHint)}</p>
    <div class="player"><div id="yt"></div></div>
    <div class="chips" aria-hidden="true">${v.gaps.map((_, i) => `<span class="chip${st.done.includes(i) ? " done" : ""}"></span>`).join("")}</div>
    <div id="gp" class="gappanel"></div></div>`;
  const chips = [...app.querySelectorAll(".chip")];
  loadYT().then(() => {
    player = new YT.Player("yt", {
      videoId: id, host: "https://www.youtube-nocookie.com",
      playerVars: { rel: 0, modestbranding: 1, playsinline: 1, iv_load_policy: 3, cc_load_policy: 0 },
      events: { onStateChange: e => { if (e.data === YT.PlayerState.ENDED) finished(); } }
    });
    timer = setInterval(tick, 200);
  }).catch(offline);

  function tick() {
    if (!player?.getCurrentTime || waiting) return;
    const t = player.getCurrentTime();
    if (replayTo !== null) { if (t >= replayTo) { player.pauseVideo(); replayTo = null; } return; }
    while (k < v.gaps.length && t > v.gaps[k].p + 4) k++; // jumped forward past gaps
    if (k < v.gaps.length && t >= v.gaps[k].p) { player.pauseVideo(); waiting = true; showGap(k); }
  }
  function showGap(i) {
    const g = v.gaps[i]; let tries = 0;
    chips.forEach((c, j) => c.classList.toggle("now", j === i));
    $(".player").classList.add("cover"); // hide subtitles so they don't give the answer away
    $("#gp").innerHTML = `<div class="card fade"><p class="ex" style="margin-top:0">${esc(g.line).replace("___", `<input class="gap" id="vg" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="gap" size="${Math.max(5, g.a[0].length)}">`)}</p>
      <div id="vfb"></div>
      <div class="row"><button class="btn small" id="ha">↺ ${esc(L.hearAgain)}</button><button class="btn small ghost" id="vc">${esc(L.choices)}</button><button class="btn small primary" id="vk" style="margin-left:auto">${esc(L.check)}</button></div></div>`;
    const inp = $("#vg"); inp.focus();
    inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); if (!inp.readOnly) check(); } };
    $("#vk").onclick = check;
    $("#ha").onclick = () => { replayTo = g.p; player.seekTo(Math.max(0, g.p - 6), true); player.playVideo(); inp.focus(); };
    $("#vc").onclick = () => {
      const others = shuffle(v.gaps.filter(x => x !== g).map(x => x.a[0])).slice(0, 2);
      $("#vc").remove();
      inp.insertAdjacentHTML("afterend", "");
      $("#vfb").innerHTML = `<div class="opts">${shuffle([g.a[0], ...others]).map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      app.querySelectorAll("#vfb .opt").forEach(b => b.onclick = () => { inp.value = b.dataset.v; check(); });
    };
    function check() {
      const r = judge(inp.value, g.a);
      if (r === "ok") {
        inp.classList.add("ok"); inp.readOnly = true;
        if (!st.done.includes(i)) st.done.push(i); save();
        chips[i].classList.add("done");
        $("#vfb").innerHTML = `<div class="fb ok"><b>${esc(L.great)}</b></div>`;
        return cont();
      }
      tries++;
      if (r === "near" && tries === 1) { $("#vfb").innerHTML = `<div class="fb hint">${esc(L.almost)}</div>`; return; }
      if (tries === 1) { $("#vfb").innerHTML = `<div class="fb hint">${esc(L.tryAgain)} <b>${esc(letterHint(g.a[0]))}</b></div>`; inp.select(); return; }
      if (!st.miss.includes(i)) st.miss.push(i); save();
      $("#vfb").innerHTML = `<div class="fb show">${esc(L.answerIs)} <b>${esc(g.a[0])}</b></div>`;
      cont();
    }
    function cont() {
      const row = $("#gp .row"); row.innerHTML = `<button class="btn small" id="ha2">↺ ${esc(L.hearAgain)}</button><button class="btn primary small" id="go" style="margin-left:auto">▶ ${esc(L.cont)}</button>`;
      $("#ha2").onclick = () => { replayTo = g.p + .5; player.seekTo(Math.max(0, g.p - 6), true); player.playVideo(); };
      const shownAt = Date.now(); // the Enter that checked the answer must not also press Continue
      setTimeout(() => $("#go")?.focus(), 400);
      $("#go").onclick = () => {
        if (Date.now() - shownAt < 400) return; $(".player").classList.remove("cover"); k = i + 1; waiting = false; replayTo = null; $("#gp").innerHTML = ""; chips[i].classList.remove("now"); player.playVideo(); };
    }
  }
  function finished() {
    clearInterval(timer);
    const day = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    const report = `${D.name} · Word Room video · ${v.title} · ${day}: ${st.done.length}/${v.gaps.length}` +
      (st.miss.length ? "\nMissed: " + st.miss.map(i => v.gaps[i].a[0]).join(", ") : "");
    $("#gp").innerHTML = `<div class="card fade"><div class="kind" style="margin-top:0">${esc(L.vidDone)} · ${st.done.length}/${v.gaps.length}</div>
      <p><b>${esc(L.vidSay)}</b></p>${(v.say || []).map(p => `<p class="ex" style="font-size:1.05rem">${esc(p)}</p>`).join("")}
      <div class="row"><button class="btn small" id="r1">● ${esc(L.record)}</button><span id="o1"></span></div>
      <div class="actions"><button class="btn" id="cp">${esc(L.copy)}</button><button class="btn primary" data-act="home">${esc(L.home)}</button></div>
      <p class="muted center" id="cpm"></p></div>`;
    $("#r1").onclick = () => toggleRec($("#r1"), $("#o1"));
    $("#cp").onclick = () => copy(report);
  }
  function offline() { // plan B: no YouTube → the gap lines as a reading task
    $(".player").remove();
    $("#gp").innerHTML = `<p class="muted">${esc(L.vidOffline)}</p><div class="list">${v.gaps.map((g, i) => `<div class="card"><p class="ex" style="margin:0">${esc(g.line).replace("___", `<input class="gap" data-i="${i}" size="${Math.max(5, g.a[0].length)}" aria-label="gap">`)}</p></div>`).join("")}</div>
      <div class="actions"><button class="btn primary" id="ok">${esc(L.check)}</button></div>`;
    $("#ok").onclick = () => app.querySelectorAll("#gp .gap").forEach(inp => {
      const g = v.gaps[+inp.dataset.i]; if (judge(inp.value, g.a) === "ok") inp.classList.add("ok"); else inp.placeholder = letterHint(g.a[0]);
    });
  }
}

/* ---------- word list ---------- */
function words() {
  const groups = {};
  D.items.filter(i => i.t === "w").forEach(i => (groups[i.src] ||= []).push(i));
  const render = f => Object.entries(groups).map(([src, list]) => {
    const l = list.filter(i => !f || (i.c + " " + i.m).toLowerCase().includes(f));
    if (!l.length) return "";
    return `<h2>${esc(src)}</h2><div class="card words" style="padding:8px 18px">${l.map(i => {
      const b = S.cards[i.id]?.b || 0;
      return `<div class="w"><div><b>${esc(i.c)}</b><span>${esc(i.m)}</span></div><span class="lvl" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map(n => `<i class="${b >= n ? "on" : ""}"></i>`).join("")}</span>${sayBtn(plain(i), "")}</div>`;
    }).join("")}</div>`;
  }).join("");
  app.innerHTML = `<div class="wrap fade">${top(iconBtn("home", "back", L.back))}<h1>${esc(L.myWords)}</h1>
    <input class="search" id="sq" placeholder="${esc(L.search)}" aria-label="${esc(L.search)}"><div id="wl">${render("")}</div></div>`;
  $("#sq").oninput = e => $("#wl").innerHTML = render(e.target.value.trim().toLowerCase());
}

/* ---------- settings ---------- */
function settings() {
  const s = S.set;
  const seg = (key, opts) => `<div class="seg">${opts.map(([v, lbl]) => `<button data-k="${key}" data-v="${v}" aria-pressed="${String(s[key]) === String(v)}">${esc(lbl)}</button>`).join("")}</div>`;
  app.innerHTML = `<div class="wrap fade">${top(iconBtn("home", "back", L.back))}<h1>${esc(L.settings)}</h1>
    <div class="card set">
      <div><label class="h">${esc(L.sFont)}</label>${seg("font", [["lexend", "Lexend"], ["atkinson", "Atkinson"], ["system", "System"]])}</div>
      <div><label class="h">${esc(L.sSize)}</label>${seg("size", [[16, "A"], [18, "A+"], [21, "A++"], [24, "A+++"]])}</div>
      <div><label class="h">${esc(L.sSpace)}</label>${seg("space", [["normal", L.normal], ["wide", L.wide]])}</div>
      <div><label class="h">${esc(L.sBg)}</label>${seg("bg", [["light", L.light], ["cream", L.cream], ["dark", L.dark]])}</div>
      <div><label class="h">${esc(L.sAuto)}</label>${seg("auto", [[true, L.on], [false, L.off]])}</div>
      <div><label class="h">${esc(L.sCalm)}</label>${seg("calm", [[true, L.on], [false, L.off]])}</div>
    </div>
    <div class="actions"><button class="btn ghost" id="rs">${esc(L.reset)}</button></div></div>`;
  app.querySelectorAll(".seg button").forEach(b => b.onclick = () => {
    let v = b.dataset.v; if (v === "true") v = true; else if (v === "false") v = false; else if (/^\d+$/.test(v)) v = +v;
    s[b.dataset.k] = v; save(); applySettings(); settings();
  });
  $("#rs").onclick = () => { if (confirm(L.resetQ)) { const keep = S.set; S = { set: keep }; loadState(); save(); home(); } };
}

/* ---------- routing ---------- */
app.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act;
  if (a === "home") { if (rec && rec.state === "recording") rec.stop(); home(); }
  else if (a === "start") startSession(false);
  else if (a === "extra") startSession(true);
  else if (a === "settings") settings();
  else if (a === "words") words();
  else if (a === "video") video(b.dataset.id);
});

function askCode(wrong) {
  app.innerHTML = `<div class="wrap">${top(brand())}<h1>Word Room</h1>
    <p class="sub">${wrong ? "This code didn't work. Check it and try again." : esc(T.en.noCode)}</p>
    <div class="card"><label for="cd">Your code</label>
    <p class="ex"><input id="cd" class="gap" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="e.g. ab12cd3"></p>
    <div class="actions"><button class="btn primary" id="go">Open my page</button></div></div></div>`;
  const inp = $("#cd"), go = () => { const v = inp.value.trim().replace(/[^a-z0-9]/gi, ""); if (v) location.href = location.pathname + "?s=" + v; };
  $("#go").onclick = go; inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); go(); } }; inp.focus();
}
async function boot() {
  if (!code) return askCode();
  try {
    const [d, v] = await Promise.all([
      fetch(`data/${code}.json`, { cache: "no-cache" }).then(r => { if (!r.ok) throw 0; return r.json(); }),
      fetch("data/videos.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : {}).catch(() => ({}))
    ]);
    D = d; VID = v;
  } catch {
    localStorage.removeItem("wr:last"); return askCode(true);
  }
  localStorage.setItem("wr:last", code);
  if (qs.get("s") !== code) history.replaceState(null, "", location.pathname + "?s=" + code);   // keep the code in the link (sharing, bookmarks, home screen)
  L = T[D.ui] || T.en;
  document.documentElement.lang = D.ui || "en";
  loadState(); prepItems(); applySettings(); home();
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => { });
}
boot();
})();
