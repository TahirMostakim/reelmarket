{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SHOP = window.SHOP, SKILLS = window.SKILLS;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const phone = matchMedia("(max-width:760px)");
const skill = id => SKILLS.find(s => s.id === id);

$$("[data-shop=name]").forEach(e => e.textContent = SHOP.name);

/* ---- দাম আর WhatsApp ---- */
const priceHTML = s => s.price == null
  ? `<span class="price ask">দাম জানতে মেসেজ দিন</span>`
  : `<span class="price">৳${esc(Number(s.price).toLocaleString("bn-BD"))}</span>`;
const message = s => !s ? `আসসালামু আলাইকুম, ${SHOP.name} এর স্কিল নিয়ে জানতে চাই।`
  : s.status === "soon" ? `আসসালামু আলাইকুম, “${s.name}” স্কিলটা চাই। রেডি হলে জানাবেন।`
  : `আসসালামু আলাইকুম, “${s.name}” স্কিলটা কিনতে চাই।`;
const number = String(SHOP.whatsapp || "").replace(/\D/g, "");
const waLink = s => number ? `https://wa.me/${number}?text=${encodeURIComponent(message(s))}` : "#";
function wireWa(root = document) {
  $$("[data-wa]", root).forEach(a => {
    a.href = waLink(skill(a.dataset.wa));
    if (number) { a.target = "_blank"; a.rel = "noopener"; }
    else a.onclick = e => { e.preventDefault(); note("WhatsApp নম্বর এখনো বসানো হয়নি। data.js ফাইলে whatsapp ঘরে নম্বর দিলে এই বাটন চালু হবে।"); };
  });
}
function note(t) { $("#note p").textContent = t; $("#note").showModal(); }

/* ---- ভিডিও ---- */
const yt = u => (String(u).match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
const thumb = s => s.poster || (yt(s.video) ? `https://i.ytimg.com/vi/${yt(s.video)}/hqdefault.jpg` : "");
const clip = s => yt(s.video) || !s.video
  ? `<img src="${esc(thumb(s))}" alt="" loading="lazy">`
  : `<video src="${esc(s.video)}" poster="${esc(thumb(s))}" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>`;
const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: i }) => {
  if (i && !calm) { v.muted = true; v.play().catch(() => {}); } else v.pause();
}), { threshold: .5 });
const watch = root => $$("video:not([controls])", root).forEach(v => seen.observe(v));
const unwatch = root => $$("video", root).forEach(v => { seen.unobserve(v); v.pause(); });

/* ---- প্রথম স্ক্রিনের স্টাইল সারি (প্রথম ৬টা স্কিল) ---- */
const stage = $("#stage");
stage.innerHTML = SKILLS.slice(0, 6).map((s, i) =>
  `<div class="strip${i ? "" : " on"}" style="background:${esc(s.color)}">${clip(s)}<a href="#${esc(s.id)}">${esc(s.name)} <i>ডেমো দেখুন</i></a></div>`).join("");
const open = el => { if (!el || phone.matches) return; $$(".strip", stage).forEach(x => x.classList.toggle("on", x === el)); };
stage.addEventListener("pointerover", e => { if (e.pointerType === "mouse") open(e.target.closest(".strip")); });
stage.addEventListener("focusin", e => open(e.target.closest(".strip")));
stage.addEventListener("click", e => {
  const el = e.target.closest(".strip"); if (!el) return;
  if (e.target.closest("a")) return;
  const link = el.querySelector("a");
  if (el.classList.contains("on") || phone.matches) link.click(); else open(el);
});
watch(stage);

/* ---- স্কিলের তালিকা ---- */
const card = s => `<article class="item" style="--c:${esc(s.color)}">
  <a class="shot" href="#${esc(s.id)}" tabindex="-1" aria-hidden="true">${clip(s)}${s.status === "soon" ? `<span class="tag">শীঘ্রই আসছে</span>` : ""}</a>
  <h3><a href="#${esc(s.id)}">${esc(s.name)}</a></h3><p>${esc(s.line)}</p>
  <div class="row">${priceHTML(s)}<a class="more" href="#${esc(s.id)}" aria-label="${esc(s.name)}: ডেমো দেখুন">ডেমো দেখুন</a></div></article>`;
const ALL = "সব";
const uses = [ALL, ...new Set(SKILLS.flatMap(s => s.uses))];
function list(use) {
  unwatch($("#grid"));
  $("#chips").innerHTML = uses.map(u => `<button type="button" aria-pressed="${u === use}">${esc(u)}</button>`).join("");
  const xs = SKILLS.filter(s => use === ALL || s.uses.includes(use));
  $("#grid").innerHTML = xs.map(card).join("") + (xs.some(s => s.sample) ? `<p class="sample">ক্লিপগুলো স্টাইল বোঝানোর নমুনা।</p>` : "");
  watch($("#grid"));
}
$("#chips").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const u = b.textContent; list(u); $$("#chips button").find(x => x.textContent === u).focus();
});
list(ALL);
$("#bubble").textContent = message(SKILLS[0]);

/* ---- একটা স্কিলের পাতা ---- */
const view = $("#skill-view"), home = $("#home-view");
function page(s) {
  const id = yt(s.video), soon = s.status === "soon";
  view.style.cssText = `--c:${s.color};--i:${s.ink}`;
  view.innerHTML = `<section class="lead"><div class="wrap"><a class="back" href="#skills">সব স্কিল</a><div class="duo">
    <div class="player">${id ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1" title="${esc(s.name)} ডেমো" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
      : `<video src="${esc(s.video)}" poster="${esc(thumb(s))}" controls muted loop playsinline ${calm ? "" : "autoplay"} aria-label="${esc(s.name)} ডেমো ভিডিও"></video>`}</div>
    <div><h1 tabindex="-1">${esc(s.name)}</h1><p class="say">${esc(s.line)}</p><p class="about">${esc(s.about)}</p>
      <div class="deal">${soon && s.price == null ? "" : priceHTML(s)}<a class="btn wa" data-wa="${esc(s.id)}">${soon ? "রেডি হলে জানতে মেসেজ দিন" : "WhatsApp এ কিনুন"}</a>
      ${soon ? `<p class="soon">স্কিলটা তৈরি হচ্ছে।${s.sample ? " ভিডিওটা স্টাইলের নমুনা।" : ""}</p>` : s.sample ? `<p class="soon">ভিডিওটা স্টাইলের নমুনা।</p>` : ""}</div></div>
  </div></div></section>
  <div class="wrap facts">
    <section><h2>যে কাজে ভালো মানায়</h2><ul>${s.good.map(g => `<li>${esc(g)}</li>`).join("")}</ul></section>
    <section><h2>Claude কে এভাবে বলবেন</h2><blockquote>${esc(s.prompt)}</blockquote><button class="copy" type="button">লেখাটা কপি করুন</button></section>
    <section><h2>যা পাবেন</h2><ul><li>স্কিলের .zip ফাইল</li><li>বাংলায় ইনস্টল করার নিয়ম</li></ul></section>
  </div>
  <section class="others"><div class="wrap"><h2>আরও স্টাইল</h2><div class="grid">${[...SKILLS, ...SKILLS].slice(SKILLS.indexOf(s) + 1).filter((x, i, a) => x !== s && a.indexOf(x) === i).slice(0, 3).map(card).join("")}</div></div></section>`;
  wireWa(view); watch($(".others", view));
  $(".copy", view).onclick = async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(s.prompt); b.textContent = "কপি হয়েছে"; } catch { b.textContent = "কপি হয়নি, লেখাটা ধরে সিলেক্ট করুন"; }
    setTimeout(() => b.textContent = "লেখাটা কপি করুন", 2500);
  };
}
function route(first) {
  const h = decodeURIComponent(location.hash.slice(1)), s = skill(h);
  unwatch(view); home.hidden = !!s; view.hidden = !s;
  document.title = s ? `${s.name}: ${SHOP.name}` : `${SHOP.name}: Claude ভিডিও এডিটিং স্কিল`;
  if (s) { page(s); scrollTo({ top: 0, behavior: "instant" }); if (first !== true) $("h1", view).focus({ preventScroll: true }); }
  else { view.innerHTML = ""; if (h && document.getElementById(h)) document.getElementById(h).scrollIntoView({ behavior: "instant" }); }
}
addEventListener("hashchange", route);
wireWa(); route(true);
}
