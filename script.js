const ME = "Azbayar";
const HER = "";
const QUESTION = "Will you officially be mine?";
const NTFY_TOPIC = "for-her-b95f606982bc";

function notify(message) {
  fetch("https://ntfy.sh/" + NTFY_TOPIC, { method: "POST", body: message }).catch(() => {});
}

notify("👀 She opened the page");

const chapters = [
  {
    when: "16 November",
    title: "It started with a text",
    text: "One message. I had no idea that one small conversation would turn into the thing I look forward to most every day."
  },
  {
    when: "the weeks after",
    title: "You became my favourite notification",
    text: "Three weeks of late-night texts, random little updates, and me smiling at my phone like an idiot. Somewhere in there, talking to you stopped being something I did and became something I needed."
  },
  {
    when: "6 December",
    title: "Our first date",
    text: "After all those texts, I finally got a whole day with you. It was even better than I imagined. You were exactly who I hoped you'd be, and I didn't want it to end."
  },
  {
    when: "right now",
    title: "So here we are",
    text: "I don't want to just be 'talking' or 'dating' anymore. I want to be the person you text first, good news or bad. So I made you this, because you deserve more than a text."
  }
];

const reasons = [
  "The way you laugh at my worst jokes",
  "How you really listen",
  "Your naughty side, hehe",
  "How calm I feel next to you",
  "That you gave me a chance",
  "Your smile. Obviously."
];

const letter = [
  "I've thought a lot about how to say this properly, so I'll keep it simple.",
  "It's only been a few weeks, but they've been the happiest weeks I've had in a long time. You make me want to be better, and you make ordinary days feel worth remembering. And after today, I'm sure.",
  "I'm not asking for perfect. I'm asking for us: to keep choosing each other, to be honest, to laugh a lot, and to show up for each other on the hard days too.",
  "I'm ready to call you mine, and to be yours."
];

const promises = [
  "To always be honest with you",
  "To make you laugh, especially on the bad days",
  "To choose you, every single day"
];

const noLines = ["No", "Are you sure?", "Think again", "Really?", "Look at the other button", "Pretty please?", "Last chance"];

const $ = (id) => document.getElementById(id);
const herName = HER.trim() || "you";
const scenes = ["intro", "story", "reasons", "letter", "ask", "yes"];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

function show(id) {
  scenes.forEach((s) => $(s).classList.toggle("on", s === id));
  window.scrollTo(0, 0);
  if (id === "letter") typeLetter();
}

$("envName").textContent = "For " + herName;
if (HER.trim()) $("introTitle").textContent = HER.trim() + ", I wrote you something";

const env = $("env");
env.addEventListener("click", () => {
  if (env.classList.contains("open")) return;
  env.classList.add("open");
  notify("💌 She opened the envelope");
  setTimeout(() => {
    current = 0;
    renderChapter();
    show("story");
  }, 1700);
});

let current = 0;
$("chapDots").innerHTML = chapters.map(() => "<i></i>").join("");

function renderChapter() {
  const c = chapters[current];
  $("chapWhen").textContent = c.when;
  $("chapTitle").textContent = c.title;
  $("chapText").textContent = c.text;
  [...$("chapDots").children].forEach((d, i) => d.classList.toggle("on", i <= current));
  const story = $("story");
  story.classList.remove("on");
  void story.offsetWidth;
  story.classList.add("on");
}

$("chapNext").addEventListener("click", () => {
  if (current < chapters.length - 1) {
    current++;
    renderChapter();
  } else {
    show("reasons");
  }
});

$("chapPrev").addEventListener("click", () => {
  if (current > 0) {
    current--;
    renderChapter();
  } else {
    env.classList.remove("open");
    show("intro");
  }
});

const heartIcon = '<svg viewBox="0 0 32 29"><path d="M16 29 3 16A8 8 0 0 1 16 5a8 8 0 0 1 13 11z" fill="#ff5d8f"/></svg>';
const grid = $("reasonGrid");
grid.innerHTML = reasons.map((_, i) => `<button class="heart" aria-label="Reason ${i + 1}">${heartIcon}<span></span></button>`).join("");

[...grid.children].forEach((btn, i) => {
  btn.querySelector("span").textContent = reasons[i];
  btn.addEventListener("click", () => {
    if (btn.classList.contains("open")) return;
    btn.classList.add("open");
    const r = btn.getBoundingClientRect();
    sparkle(r.left + r.width / 2, r.top + r.height / 2, 14);
    const opened = grid.querySelectorAll(".open").length;
    $("reasonCount").textContent = opened === reasons.length
      ? "and honestly, a lot more than that"
      : `${opened} of ${reasons.length}`;
  });
});

$("reasonPrev").addEventListener("click", () => {
  current = chapters.length - 1;
  renderChapter();
  show("story");
});
$("reasonNext").addEventListener("click", () => show("letter"));

const letterBody = $("letterBody");
const letterSign = $("letterSign");
const letterNext = $("letterNext");
letterSign.textContent = "— " + ME;
let typed = false;
let typingTimer = null;

function finishLetter() {
  clearTimeout(typingTimer);
  letterBody.innerHTML = "";
  letter.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBody.appendChild(p);
  });
  typed = true;
  letterSign.classList.add("show");
  letterNext.classList.remove("wait");
}

function typeLetter() {
  if (typed || calm) return finishLetter();
  letterBody.innerHTML = "";
  letterSign.classList.remove("show");
  letterNext.classList.add("wait");
  const caret = document.createElement("span");
  caret.className = "caret";
  let para = 0;
  let char = 0;
  let p = document.createElement("p");
  letterBody.appendChild(p);

  const step = () => {
    const text = letter[para];
    p.textContent = text.slice(0, ++char);
    p.appendChild(caret);
    let delay = 24;
    const ch = text[char - 1];
    if (ch === "," || ch === ":") delay = 160;
    if (ch === "." || ch === "?") delay = 320;
    if (char >= text.length) {
      para++;
      char = 0;
      if (para >= letter.length) return finishLetter();
      p = document.createElement("p");
      letterBody.appendChild(p);
      delay = 600;
    }
    typingTimer = setTimeout(step, delay);
  };
  step();
}

$("letter").querySelector(".paper").addEventListener("click", (e) => {
  if (!typed && !e.target.closest("button")) finishLetter();
});
$("letterPrev").addEventListener("click", () => {
  if (!typed) finishLetter();
  show("reasons");
});
letterNext.addEventListener("click", () => {
  notify("❓ She's looking at the question right now");
  show("ask");
});

$("question").textContent = QUESTION;

const yesBtn = $("yesBtn");
const noBtn = $("noBtn");
const arena = $("arena");
let tries = 0;

function runAway() {
  tries++;
  notify(`🙈 She tried to press No (attempt ${tries})`);
  if (tries >= noLines.length) {
    noBtn.style.display = "none";
    $("noMsg").textContent = "Looks like there's only one answer left.";
  } else {
    noBtn.textContent = noLines[tries];
    noBtn.classList.add("free");
    const maxX = arena.clientWidth - noBtn.offsetWidth;
    const maxY = arena.clientHeight - noBtn.offsetHeight;
    noBtn.style.left = Math.max(0, Math.random() * maxX) + "px";
    noBtn.style.top = Math.max(0, Math.random() * maxY) + "px";
  }
  yesBtn.style.transform = `scale(${Math.min(1 + tries * 0.15, 2)})`;
}

noBtn.addEventListener("pointerenter", (e) => {
  if (e.pointerType === "mouse") runAway();
});
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  runAway();
});

function formatDate(d) {
  const date = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return date + " · " + time;
}

yesBtn.addEventListener("click", () => {
  let saved = null;
  try {
    saved = localStorage.getItem("officiallyUsAt");
    if (!saved) {
      saved = new Date().toISOString();
      localStorage.setItem("officiallyUsAt", saved);
    }
  } catch (e) {
    saved = new Date().toISOString();
  }

  const start = new Date(saved);
  const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((today - startDay) / 86400000) + 1;

  $("names").textContent = ME + " & " + herName;
  $("stamp").textContent = formatDate(start);
  $("dayCount").textContent = "Day " + days;
  $("promises").innerHTML = "";
  promises.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    $("promises").appendChild(li);
  });

  notify(`❤️ SHE SAID YES! (${formatDate(new Date())})`);
  show("yes");
  celebrate();
});

$("again").addEventListener("click", () => {
  tries = 0;
  noBtn.textContent = noLines[0];
  noBtn.style.display = "";
  noBtn.classList.remove("free");
  noBtn.style.left = "";
  noBtn.style.top = "";
  yesBtn.style.transform = "";
  $("noMsg").textContent = "";
  [...grid.children].forEach((b) => b.classList.remove("open"));
  $("reasonCount").textContent = "tap each heart";
  typed = false;
  env.classList.remove("open");
  show("intro");
});

let seed = 7;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function buildCity() {
  const W = 1200;
  const H = 240;
  let far = "";
  let near = "";
  let lights = "";

  for (let x = -20; x < W; ) {
    const w = 40 + rand() * 70;
    const h = 70 + rand() * 120;
    far += `<rect x="${x}" y="${H - h}" width="${w}" height="${h}"/>`;
    x += w - 4;
  }

  for (let x = -10; x < W; ) {
    const w = 34 + rand() * 60;
    const h = 30 + rand() * 110;
    const top = H - h;
    near += `<rect x="${x}" y="${top}" width="${w}" height="${h}"/>`;
    for (let wy = top + 8; wy < H - 10; wy += 13) {
      for (let wx = x + 6; wx < x + w - 8; wx += 11) {
        if (rand() < 0.22) {
          lights += `<rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="5" height="7" opacity="${(0.45 + rand() * 0.5).toFixed(2)}"/>`;
        }
      }
    }
    x += w + 2;
  }

  const tower = `<path d="M700 ${H} V70 Q735 40 770 8 Q776 60 776 ${H} Z"/>`;
  const towerLights = Array.from({ length: 12 }, (_, i) => `<rect x="${712 + (i % 3) * 18}" y="${90 + Math.floor(i / 3) * 34}" width="9" height="4" opacity="0.8"/>`).join("");

  $("city").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
      <g fill="#2a0e2c" opacity="0.85">${far}</g>
      <g fill="#0c0612">${tower}${near}</g>
      <g fill="#ffc86b">${lights}${towerLights}</g>
    </svg>`;
}
buildCity();

const sky = $("sky");
const sctx = sky.getContext("2d");
let stars = [];
let flakes = [];

function sizeSky() {
  const k = devicePixelRatio;
  sky.width = innerWidth * k;
  sky.height = innerHeight * k;
  stars = Array.from({ length: 110 }, () => ({
    x: Math.random() * sky.width,
    y: Math.random() * sky.height * 0.7,
    r: (Math.random() * 1.2 + 0.3) * k,
    t: Math.random() * Math.PI * 2
  }));
  flakes = Array.from({ length: 80 }, () => ({
    x: Math.random() * sky.width,
    y: Math.random() * sky.height,
    r: (Math.random() * 2 + 0.8) * k,
    v: (Math.random() * 0.6 + 0.35) * k,
    d: Math.random() * Math.PI * 2
  }));
}

function drawSky() {
  sctx.clearRect(0, 0, sky.width, sky.height);
  stars.forEach((s) => {
    s.t += 0.02;
    sctx.globalAlpha = calm ? 0.7 : 0.35 + Math.sin(s.t) * 0.35 + 0.3;
    sctx.fillStyle = "#fff";
    sctx.beginPath();
    sctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    sctx.fill();
  });
  if (!calm) {
    flakes.forEach((f) => {
      f.y += f.v;
      f.d += 0.01;
      f.x += Math.sin(f.d) * 0.4;
      if (f.y > sky.height) {
        f.y = -5;
        f.x = Math.random() * sky.width;
      }
      sctx.globalAlpha = 0.75;
      sctx.fillStyle = "#fff";
      sctx.beginPath();
      sctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      sctx.fill();
    });
  }
  sctx.globalAlpha = 1;
  if (!calm) requestAnimationFrame(drawSky);
}

addEventListener("resize", () => {
  sizeSky();
  resizeConfetti();
  if (calm) drawSky();
});
sizeSky();
drawSky();

const canvas = $("confetti");
const ctx = canvas.getContext("2d");
let hearts = [];
let animating = false;
const colors = ["#c2185b", "#ff5d8f", "#f3c26b", "#ffffff", "#ff3d6e"];

function resizeConfetti() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
}
resizeConfetti();

function drawHeart(x, y, size, rot, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(size, size);
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(-14, -4, -6, -14, 0, -6);
  ctx.bezierCurveTo(6, -14, 14, -4, 0, 6);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function addHeart(x, y, vx, vy, size, life) {
  hearts.push({
    x, y, vx, vy, size,
    rot: Math.random() * 6,
    spin: (Math.random() - 0.5) * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 0,
    max: life
  });
}

function startLoop() {
  if (!animating) {
    animating = true;
    requestAnimationFrame(loop);
  }
}

function sparkle(cx, cy, n) {
  if (calm) return;
  const k = devicePixelRatio;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = (2 + Math.random() * 5) * k;
    addHeart(cx * k, cy * k, Math.cos(a) * s, Math.sin(a) * s - 3 * k, (0.5 + Math.random() * 0.6) * k, 60);
  }
  startLoop();
}

function celebrate() {
  if (calm) return;
  const W = canvas.width;
  const H = canvas.height;
  const k = devicePixelRatio;
  const burst = (cx, cy) => {
    for (let i = 0; i < 90; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = (4 + Math.random() * 14) * k;
      addHeart(cx, cy, Math.cos(a) * s, Math.sin(a) * s - 6 * k, (0.7 + Math.random() * 1.3) * k, 260);
    }
    startLoop();
  };
  burst(W / 2, H * 0.5);
  setTimeout(() => burst(W * 0.25, H * 0.35), 450);
  setTimeout(() => burst(W * 0.75, H * 0.3), 900);
  for (let i = 0; i < 70; i++) {
    addHeart(Math.random() * W, -20 * k - Math.random() * H * 0.6, (Math.random() - 0.5) * 2 * k, (2 + Math.random() * 3) * k, (0.6 + Math.random()) * k, 500);
  }
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach((h) => {
    h.vy += 0.32 * devicePixelRatio;
    h.vx *= 0.98;
    h.vy *= 0.98;
    h.x += h.vx;
    h.y += h.vy;
    h.rot += h.spin;
    h.life++;
    const fade = Math.max(0, 1 - h.life / h.max);
    drawHeart(h.x, h.y, h.size, h.rot, h.color, Math.min(1, fade * 2));
  });
  hearts = hearts.filter((h) => h.y < canvas.height + 40 && h.life < h.max);

  if (hearts.length) {
    requestAnimationFrame(loop);
  } else {
    animating = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
