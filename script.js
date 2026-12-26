/* ==========================================================
   PENGATURAN — bagian yang paling sering kamu ubah
   ========================================================== */
const CONFIG = {
  // Nama si ulang tahun (bisa juga diketuk & diedit langsung di halaman)
  name: "Nispi Laila Harmi (pipi)",

  // Foto: taruh file di folder asset/images lalu samakan nama file-nya.
  // Tambah / hapus baris sesuai kebutuhan (disarankan 5–10 foto).
  // Jika file belum ada, otomatis tampil kotak placeholder.
  photos: [
    { src: "photo1.jpg", caption: "Simply Beautiful" },
    { src: "photo2.jpg", caption: "That Sweet Smile" },
    { src: "photo3.jpg", caption: "Lost in Her Own World" },
    { src: "photo4.jpg", caption: "A Little Goofball" },
    { src: "photo5.jpg", caption: "Pretty in Every Way" },
    { src: "photo6.jpg", caption: "My Happy Little Sunshine" },
    { src: "photo7.jpg", caption: "Cute Without Tryingt" },
    { src: "photo8.jpg", caption: "Forever This Adorable" },
  ],

  // Ucapan di halaman utama (tiap string = satu paragraf)
  wish: [
    "Happy Birthday, Beautiful! ♡",
    "Today is your special day, and I just want to remind you how wonderful you are..",
    "Selamat ulang tahun! Semoga di usia barumu ini, kamu selalu diberikan kebahagiaan, kesehatan, dan segala hal baik yang selama ini kamu harapkan.",
    "Terima kasih sudah menjadi seseorang dengan senyum yang begitu indah dan kepribadian yang begitu unik. Jangan pernah merasa bahwa dirimu kurang berharga, karena kamu punya banyak hal istimewa yang mungkin tidak selalu kamu sadari.",
    "Semoga setiap langkah yang kamu ambil membawa kamu lebih dekat dengan impianmu. Semoga hari-harimu dipenuhi cerita indah, orang-orang baik, dan alasan untuk terus tersenyum.",
    "Keep being yourself, keep shining, and never stop being the wonderful person you are.",
    "Once again, happy birthday! I hope this year brings you countless beautiful memories. ♡",
  ],

  // Isi surat (tiap string = satu paragraf). {name} otomatis diganti nama di atas.
  letter: [
    "Dear {name},",
    "Mungkin ini cuma sebuah website sederhana, tapi aku berharap hal kecil ini bisa menjadi salah satu bagian manis dari hari spesialmu.",
    "Aku nggak tahu bagaimana cara terbaik untuk menyampaikan semua ini, tapi satu hal yang ingin aku katakan adalah: tetaplah menjadi dirimu sendiri.",
    "Jangan terlalu keras pada dirimu sendiri, jangan lupa bahagia, dan jangan pernah merasa sendirian ketika keadaan sedang tidak baik-baik saja.",
    "Aku harap kamu selalu dikelilingi hal-hal baik. Semoga semua doa yang diam-diam kamu simpan bisa menemukan jalannya untuk menjadi kenyataan.",
    "Terima kasih sudah menjadi bagian dari cerita dan kenangan yang indah. Semoga suatu hari nanti, ketika kamu melihat kembali foto-foto ini, kamu bisa tersenyum dan mengingat bahwa ada seseorang yang pernah berusaha membuat hari ulang tahunmu terasa sedikit lebih spesial.",
    "Enjoy your day, pretty girl!",
    "With all my hopes,I am the one wishing the very best for you. ♡"
  ],
};

/* ==========================================================
   Utilitas
   ========================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rand = (a, b) => Math.random() * (b - a) + a;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const bgm = $("#bgm"), musicBtn = $("#musicBtn"), toastEl = $("#toast");

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove("show"), 3800);
}
const paragraphs = (arr) => arr.map((t) => `<p>${t}</p>`).join("");

/* ==========================================================
   Isi konten dari CONFIG
   ========================================================== */
function fillContent() {
  $$(".name").forEach((n) => (n.textContent = CONFIG.name));
  $("#wishText").innerHTML = paragraphs(CONFIG.wish);
  $("#letterText").innerHTML = paragraphs(CONFIG.letter).replace(/{name}/g, `<span class="name">${CONFIG.name}</span>`);
}
// Nama yang diedit di halaman ucapan ikut berubah di surat
$("#wish .name").addEventListener("input", (e) => {
  $$(".name").forEach((n) => { if (n !== e.target) n.textContent = e.target.textContent; });
});
$("#wish .name").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.target.blur(); } });

/* ==========================================================
   Dekorasi: bintang, hati melayang, sparkle
   ========================================================== */
function makeStars() {
  const box = $("#stars");
  for (let i = 0; i < 38; i++) {
    const s = document.createElement("i");
    s.className = "star";
    s.style.cssText = `left:${rand(0, 100)}%;top:${rand(0, 100)}%;animation-delay:${rand(0, 3)}s;animation-duration:${rand(2.5, 5)}s`;
    box.appendChild(s);
  }
}
function spawnHeart(fast) {
  const box = $("#hearts");
  if (box.children.length > 26) return;
  const h = document.createElement("span");
  h.className = "heart";
  h.textContent = Math.random() > 0.5 ? "♥" : "♡";
  const dur = fast ? rand(5, 8) : rand(9, 15);
  h.style.cssText = `left:${rand(0, 100)}%;font-size:${rand(12, 28)}px;animation-duration:${dur}s;--sway:${rand(-60, 60)}px;color:${Math.random() > 0.35 ? "var(--rose)" : "#b79be6"}`;
  box.appendChild(h);
  setTimeout(() => h.remove(), dur * 1000);
}
function heartBurst(n) { for (let i = 0; i < n; i++) setTimeout(() => spawnHeart(true), i * 90); }

let lastSpark = 0;
function sparkle(x, y) {
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = Math.random() > 0.5 ? "✦" : "✧";
  s.style.cssText = `left:${x}px;top:${y}px;font-size:${rand(10, 20)}px`;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
}
addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && Date.now() - lastSpark > 90) { lastSpark = Date.now(); sparkle(e.clientX, e.clientY); } });
addEventListener("pointerdown", (e) => { for (let i = 0; i < 3; i++) sparkle(e.clientX + rand(-18, 18), e.clientY + rand(-18, 18)); });

/* Balon (halaman ucapan) */
function releaseBalloons() {
  const box = $("#balloons"), colors = ["#ffb3cd", "#d9c8f5", "#ffd9a8", "#f59bbb", "#cfe8ff", "#fff0b8"];
  box.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    const dur = rand(9, 14);
    b.style.cssText = `left:${rand(3, 92)}%;background:${colors[i % colors.length]};animation-duration:${dur}s;animation-delay:${rand(0, 3)}s;--sway:${rand(-40, 40)}px`;
    box.appendChild(b);
  }
}

/* Confetti (canvas) */
const cv = $("#confetti"), ctx = cv.getContext("2d");
let pieces = [], running = false;
function sizeCanvas() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", sizeCanvas); sizeCanvas();
function confetti(n = 130) {
  if (reduceMotion) n = 40;
  const colors = ["#ff9ec0", "#d9c8f5", "#fff", "#ffd9a8", "#e36b97", "#b79be6"];
  for (let i = 0; i < n; i++) {
    pieces.push({ x: innerWidth / 2 + rand(-60, 60), y: innerHeight * 0.35, vx: rand(-7, 7), vy: rand(-11, -2), g: rand(0.12, 0.22), w: rand(6, 11), h: rand(4, 8), r: rand(0, 6), vr: rand(-0.25, 0.25), c: colors[(Math.random() * colors.length) | 0], life: rand(130, 220) });
  }
  if (!running) { running = true; requestAnimationFrame(tick); }
}
function tick() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  pieces = pieces.filter((p) => p.life > 0 && p.y < cv.height + 20);
  pieces.forEach((p) => {
    p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.r += p.vr; p.life--;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.life / 40);
    ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
  });
  if (pieces.length) requestAnimationFrame(tick); else { running = false; ctx.clearRect(0, 0, cv.width, cv.height); }
}

/* ==========================================================
   Transisi antar halaman
   ========================================================== */
let current = "intro", busy = false;
function goTo(id) {
  if (busy || id === current) return;
  busy = true;
  const from = $("#" + current), to = $("#" + id);
  from.classList.remove("active"); from.classList.add("leaving");
  setTimeout(() => {
    from.classList.remove("leaving");
    to.classList.add("active");
    current = id; busy = false;
    scrollTo({ top: 0 });
    onEnter(id);
  }, reduceMotion ? 10 : 480);
}
function onEnter(id) {
  if (id === "wish") { releaseBalloons(); confetti(); }
  if (id === "closing") { heartBurst(24); confetti(90); }
  if (id === "letter") resetLetter();
}
$$("[data-go]").forEach((b) => b.addEventListener("click", () => goTo(b.dataset.go)));

/* ==========================================================
   Musik — mulai setelah tombol pembuka ditekan
   ========================================================== */
function setPlaying(on) { musicBtn.classList.toggle("playing", on); musicBtn.textContent = on ? "♪" : "♫"; musicBtn.style.opacity = on ? 1 : 0.7; }
function playMusic() {
  bgm.play().then(() => setPlaying(true)).catch(() => { setPlaying(false); toast("Musik belum ada. Taruh file di asset/music/birthday.mp3"); });
}
musicBtn.addEventListener("click", () => { if (bgm.paused) playMusic(); else { bgm.pause(); setPlaying(false); } });

$("#openBtn").addEventListener("click", () => {
  musicBtn.classList.remove("hidden");
  bgm.volume = 0.6;
  playMusic();
  goTo("wish");
});

/* ==========================================================
   Galeri polaroid + lightbox
   ========================================================== */
const lb = $("#lightbox"), lbFig = $("#lbFig");
let lbIndex = 0;

function photoNode(p, i, cls) {
  const img = new Image();
  img.className = cls; img.alt = p.caption; img.loading = "lazy"; img.src = p.src;
  img.onerror = () => img.replaceWith(placeholder(i, cls));
  return img;
}
function placeholder(i, cls) {
  const d = document.createElement("div");
  d.className = "ph " + cls; d.innerHTML = `♡<small>foto ${i + 1}</small>`;
  return d;
}
function buildGallery() {
  const box = $("#polaroids");
  CONFIG.photos.forEach((p, i) => {
    const b = document.createElement("button");
    b.className = "polaroid"; b.type = "button"; b.setAttribute("aria-label", "Buka foto: " + p.caption);
    b.style.setProperty("--tilt", (i % 2 ? 1 : -1) * rand(1.5, 5) + "deg");
    b.appendChild(photoNode(p, i, "pic"));
    const cap = document.createElement("span"); cap.className = "cap"; cap.textContent = p.caption;
    b.appendChild(cap);
    b.addEventListener("click", () => openLightbox(i));
    box.appendChild(b);
  });
}
function showPhoto(i) {
  lbIndex = (i + CONFIG.photos.length) % CONFIG.photos.length;
  const p = CONFIG.photos[lbIndex];
  lbFig.innerHTML = "";
  lbFig.style.animation = "none"; void lbFig.offsetWidth; lbFig.style.animation = "";
  lbFig.appendChild(photoNode(p, lbIndex, "pic"));
  const cap = document.createElement("span"); cap.className = "cap"; cap.textContent = p.caption;
  lbFig.appendChild(cap);
}
function openLightbox(i) { showPhoto(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); }
function closeLightbox() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); }
$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => showPhoto(lbIndex - 1));
$("#lbNext").addEventListener("click", () => showPhoto(lbIndex + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
  if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
});

/* ==========================================================
   Amplop & surat
   ========================================================== */
const env = $("#envelope"), letterCard = $("#letterCard");
function resetLetter() {
  env.classList.remove("open", "gone");
  letterCard.classList.add("hidden");
  $("#envHint").classList.remove("hidden");
}
env.addEventListener("click", () => {
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  $("#envHint").classList.add("hidden");
  heartBurst(8);
  setTimeout(() => env.classList.add("gone"), 1300);
  setTimeout(() => { letterCard.classList.remove("hidden"); letterCard.scrollIntoView({ behavior: "smooth", block: "center" }); }, 1700);
});

/* ==========================================================
   Replay
   ========================================================== */
$("#replayBtn").addEventListener("click", () => {
  bgm.pause(); bgm.currentTime = 0; setPlaying(false);
  musicBtn.classList.add("hidden");
  goTo("intro");
});

/* ==========================================================
   Mulai
   ========================================================== */
fillContent(); makeStars(); buildGallery();
setInterval(() => spawnHeart(false), 1100);
