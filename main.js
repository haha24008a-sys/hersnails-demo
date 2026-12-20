// Hers Nails concept demo. Prices are SAMPLE figures; booking is a demo (nothing is sent until the user taps Open WhatsApp).
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = "6596966645";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

const SVC = [
  { id: "gel", name: "Gel Manicure", desc: "Shape, cuticle care and a long-wear gel colour.", time: "1 h", price: 38, img: "g08" },
  { id: "art", name: "Nail Artistry", desc: "Hand-painted art, 3D details, charms and stickers.", time: "1.5–2 h", price: 58, img: "g13" },
  { id: "chrome", name: "Chrome & Cat-eye", desc: "Mirror chrome, aurora and magnetic cat-eye finishes.", time: "1.5 h", price: 52, img: "g09" },
  { id: "bridal", name: "Bridal Nails", desc: "A trial set, then your wedding-day nails done to match.", time: "2 h", price: 88, img: "g01" },
  { id: "pedi", name: "Gel Pedicure", desc: "Dead skin removal, cuticle care and gel colour.", time: "1.5 h", price: 55, img: "g22" },
  { id: "remove", name: "Removal + Care", desc: "Safe gel removal, buffing and nail strengthening.", time: "30 min", price: 15, img: "g19" },
];
// gallery tags picked by looking at each photo
const GAL = { g01: "art", g02: "art", g03: "art", g04: "chrome", g05: "soft", g06: "chrome", g07: "soft", g08: "soft", g09: "chrome",
  g10: "art", g11: "art", g12: "soft", g13: "art", g14: "chrome", g15: "art", g16: "art", g17: "soft", g18: "soft",
  g19: "soft", g20: "soft", g21: "toes", g22: "toes", g23: "toes", g24: "toes" };
const money = (n) => "S$" + n;

// ---------- hero letters ----------
const h1 = $(".split");
if (h1) {
  let i = 0;
  h1.innerHTML = h1.innerHTML.split(/(<br>)/).map((p) => p === "<br>" ? p :
    p.split(" ").filter(Boolean).map((w) => `<span style="white-space:nowrap">${[...w].map((c) => `<span class="ch" style="animation-delay:${i++ * 32}ms">${c}</span>`).join("")}</span>`).join(" ")).join("");
}

// ---------- service cards ----------
$("#cards").innerHTML = SVC.map((s) => `
  <button class="card" type="button" data-svc="${s.id}" aria-label="${s.name}, from ${money(s.price)}. See the procedure">
    <img src="assets/${s.img}.jpg?v=3" alt="" loading="lazy">
    <span class="txt"><h3>${s.name}</h3><span class="pr"><span>${s.time}</span><span>from ${money(s.price)}</span></span></span>
  </button>`).join("");
const cards = $("#cards");
const step = () => cards.firstElementChild.getBoundingClientRect().width + 16;
$("#next").onclick = () => cards.scrollBy({ left: step(), behavior: "smooth" });
$("#prev").onclick = () => cards.scrollBy({ left: -step(), behavior: "smooth" });
// what happens in each appointment (typical steps, to confirm with Christine) + which photos to show
const PROC = {
  gel: { steps: ["Shape and file to the length you like", "Cuticle care and gentle buff", "Base coat, cured under the lamp", "Two coats of gel colour, each cured", "Glossy top coat and cuticle oil"], pics: ["g08", "g07", "g05", "g12", "g18", "g20"] },
  art: { steps: ["Show your inspo or pick from her designs", "Prep, shape and base colour", "Hand-painted art, 3D flowers, charms or stickers", "Every detail sealed so it lasts", "Top coat and cuticle oil"], pics: ["g13", "g01", "g02", "g03", "g10", "g11", "g15", "g16"] },
  chrome: { steps: ["Prep, shape and base coat", "Gel colour chosen to suit the finish", "Chrome powder buffed in, or a magnet pulls the cat-eye line", "Sealed with a no-wipe top coat", "Final check under the light"], pics: ["g09", "g04", "g06", "g14", "g12"] },
  bridal: { steps: ["Chat about your dress, flowers and theme", "Trial set about two weeks before the wedding", "Adjust colour, length and details", "Final set in your wedding week", "Aftercare tips so they last the whole day"], pics: ["g01", "g17", "g18", "g19", "g20", "g11"] },
  pedi: { steps: ["Warm soak to soften the skin", "Dead skin and callus removal", "Cuticle care, shape and buff", "Gel colour or chrome on the toes", "Moisturise and top coat"], pics: ["g21", "g22", "g23", "g24"] },
  remove: { steps: ["Top layer filed down gently", "Soak-off wraps lift the gel", "Old gel pushed off without peeling", "Buff and strengthening treatment", "Cuticle oil to rehydrate"], pics: ["g19", "g20", "g07", "g08"] },
};

// mouse drag scrolls a row sideways (touch already swipes natively); a drag doesn't count as a click
function dragScroll(el) {
  let down = false, x0 = 0, s0 = 0, moved = false;
  el.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft; el.classList.add("grab"); });
  addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) moved = true; el.scrollLeft = s0 - dx; });
  addEventListener("pointerup", () => { down = false; el.classList.remove("grab"); });
  el.addEventListener("click", (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  el.addEventListener("dragstart", (e) => e.preventDefault());
}
dragScroll(cards);

const dlg = $("#svcDlg"), strip = $("#dlgStrip");
dragScroll(strip);
// mouse wheel scrolls the photo strip sideways
strip.addEventListener("wheel", (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); strip.scrollLeft += e.deltaY; } }, { passive: false });
function openSvc(id) {
  const s = find(id), p = PROC[id];
  $("#dlgName").textContent = s.name;
  $("#dlgMeta").textContent = `${s.time} · from ${money(s.price)}`;
  $("#dlgDesc").textContent = s.desc;
  $("#dlgSteps").innerHTML = p.steps.map((t) => `<li>${t}</li>`).join("");
  strip.innerHTML = p.pics.map((k) => `<img src="assets/${k}.jpg?v=3" alt="${s.name} by Hers Nails" draggable="false">`).join("");
  strip.scrollLeft = 0;
  $("#dlgBook").onclick = () => { dlg.close(); sel.value = id; estimate(); $("#book").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); };
  dlg.showModal();
}
if (matchMedia("(hover: none)").matches) $(".hint").textContent = "Swipe to see more";
$("#dlgClose").onclick = () => dlg.close();
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
$$(".card").forEach((c) => {
  c.addEventListener("touchstart", () => c.classList.add("touch"), { passive: true });
  c.addEventListener("click", () => openSvc(c.dataset.svc));
});

// ---------- gallery ----------
function renderGrid(f) {
  $("#grid").innerHTML = Object.entries(GAL).filter(([, t]) => f === "all" || t === f)
    .map(([k], i) => `<figure style="animation-delay:${i * 35}ms"><img src="assets/${k}.jpg?v=3" alt="Hers Nails ${GAL[k] === "toes" ? "pedicure" : "manicure"} set" loading="lazy"></figure>`).join("");
}
renderGrid("all");

$$(".filters button").forEach((b) => b.addEventListener("click", () => {
  $$(".filters button").forEach((o) => o.setAttribute("aria-pressed", o === b)); renderGrid(b.dataset.f);
}));

// ---------- dome widens as it scrolls in, reveals ----------
const dome = $("#dome");
if (!reduce) addEventListener("scroll", () => {
  const r = dome.getBoundingClientRect(), k = Math.min(1, Math.max(0, 1 - r.top / innerHeight));
  dome.style.setProperty("--dx", (0.86 + 0.14 * k).toFixed(3));
}, { passive: true });
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.3 });
$$(".reveal").forEach((el) => io.observe(el));

// ---------- side rail + fab ----------
const rail = $$(".rail a");
const railIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  rail.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  $("#fab").classList.toggle("hide", e.target.id === "book");
}), { rootMargin: "-50% 0px -50% 0px" });
["top", "intro", "services", "studio", "gallery", "reviews", "book", "visit"].forEach((id) => railIO.observe(document.getElementById(id)));

// ---------- open now (Singapore time), shown as hint only ----------
const sgH = +new Intl.DateTimeFormat("en-SG", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Singapore" }).format(new Date());
$("#openNow").textContent = sgH >= 9 && sgH < 21 ? "taking bookings today" : "message now, she replies from 9 am";

// ---------- booking ----------
const sel = $("#svcSel");
sel.innerHTML = SVC.map((s) => `<option value="${s.id}">${s.name} · from ${money(s.price)}</option>`).join("");
sel.value = "art";
const find = (id) => SVC.find((s) => s.id === id);
function estimate() { $("#est").textContent = "from " + money(find(sel.value).price); }
sel.addEventListener("change", estimate); estimate();

const SLOTS = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"];
const today = new Date();
const days = Array.from({ length: 12 }, (_, i) => { const d = new Date(today); d.setDate(d.getDate() + i + 1); return d; });
let day = 0, slot = null;
const fmtD = (d) => d.toLocaleDateString("en-SG", { weekday: "short", day: "numeric", month: "short" });
// fake availability, stable per date
const busy = (d, i) => ((d.getDate() * 7 + i * 3) % 5) === 0;
$("#days").innerHTML = days.map((d, i) => `<button type="button" aria-pressed="${i === 0}" data-i="${i}">${d.toLocaleDateString("en-SG", { weekday: "short" })}<small>${d.getDate()} ${d.toLocaleDateString("en-SG", { month: "short" })}</small></button>`).join("");
function renderSlots() {
  $("#slots").innerHTML = SLOTS.map((t, i) => `<button type="button" aria-pressed="${slot === i}" data-i="${i}" ${busy(days[day], i) ? "disabled aria-label='" + t + " taken'" : ""}>${t}</button>`).join("");
}
renderSlots();
$("#days").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  day = +b.dataset.i; slot = null;
  $$("#days button").forEach((o) => o.setAttribute("aria-pressed", o === b)); renderSlots();
});
$("#slots").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || b.disabled) return;
  slot = +b.dataset.i; $$("#slots button").forEach((o) => o.setAttribute("aria-pressed", o === b));
});

const form = $("#bookForm");
try { const me = JSON.parse(localStorage.getItem("hn-me") || "{}"); if (me.name) form.name.value = me.name; if (me.phone) form.phone.value = me.phone; } catch {}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const err = $("#err"), name = form.name.value.trim(), ph = form.phone.value.replace(/\D/g, "");
  if (slot === null) return (err.textContent = "Pick a time slot.");
  if (!name) return (err.textContent = "Add your name so Christine knows who's coming.");
  if (!/^[89]\d{7}$/.test(ph)) return (err.textContent = "Enter an 8-digit Singapore mobile starting with 8 or 9.");
  err.textContent = "";
  const s = find(sel.value), when = `${fmtD(days[day])}, ${SLOTS[slot]}`, ref = "HN-" + Math.floor(1000 + Math.random() * 9000);
  const note = form.note.value.trim(), convo = $(".chips [aria-checked=true]").dataset.c;
  const bd = form.bday.value ? new Date(form.bday.value + "T00:00").toLocaleDateString("en-SG", { day: "numeric", month: "short" }) : "";
  try { localStorage.setItem("hn-me", JSON.stringify({ name, phone: ph, bday: form.bday.value })); } catch {}
  const msg = `Hi Christine, I'd like to book:\n${s.name}\n${when}\nName: ${name}\nMobile: ${ph}` +
    (note ? "\nInspo: " + note : "") + (pics.length ? `\nInspo photos: ${pics.length} (sending in this chat)` : "") +
    (bd ? "\nBirthday: " + bd : "") + "\nDuring the appointment: " + convo + `\nRef: ${ref}`;
  $("#doneRef").textContent = ref;
  $("#doneTxt").textContent = `${s.name}, ${when}`;
  $("#b1").textContent = msg;
  $("#b2").textContent = `Hi ${name.split(" ")[0]}! You're booked for ${s.name} on ${when}. See you at the studio ✨${convo.startsWith("Quiet") ? " I'll keep it a quiet, relaxing session for you." : ""}${bd ? " We'll also send you a little birthday treat in " + bd.split(" ")[1] + "." : ""}`;
  $("#b3").textContent = `Reminder: your appointment is tomorrow at ${SLOTS[slot]}. Reply 1 to confirm or 2 to reschedule.`;
  $("#doneWa").href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  form.hidden = true; $("#done").hidden = false;
  const bubs = ["#b1", "#b2", "#b3"].map((q) => $(q)), fl = $$("#flow li");
  bubs.forEach((b) => b.classList.remove("show")); fl.forEach((l) => l.classList.remove("on"));
  [0, 1, 2, 3].forEach((k) => setTimeout(() => { fl[k].classList.add("on"); if (bubs[k]) bubs[k].classList.add("show"); }, reduce ? 0 : 500 + k * 900));
});
$("#again").addEventListener("click", () => { $("#done").hidden = true; form.hidden = false; slot = null; renderSlots(); });

// inspo photos: picked from the phone camera roll, previewed here; nothing is uploaded anywhere
let pics = [];
function renderThumbs() {
  $("#thumbs").innerHTML = pics.map((f, i) => `<figure><img src="${URL.createObjectURL(f)}" alt="Inspo photo ${i + 1}"><button type="button" data-i="${i}" aria-label="Remove photo ${i + 1}">×</button></figure>`).join("");
}
$("#inspo").addEventListener("change", (e) => { pics = [...pics, ...e.target.files].filter((f) => f.type.startsWith("image/")).slice(0, 5); e.target.value = ""; renderThumbs(); });
$("#thumbs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { pics.splice(+b.dataset.i, 1); renderThumbs(); } });
// on phones, share the photos + booking text straight into WhatsApp; elsewhere open the chat and attach them there
$("#doneWa").addEventListener("click", async (e) => {
  if (!pics.length || !navigator.canShare?.({ files: pics })) return;
  e.preventDefault();
  try { await navigator.share({ files: pics, text: $("#b1").textContent }); } catch { open($("#doneWa").href, "_blank", "noopener"); }
});

// chatty or quiet appointment
$$(".chips button").forEach((b) => b.addEventListener("click", () => $$(".chips button").forEach((o) => o.setAttribute("aria-checked", o === b))));
try { const me = JSON.parse(localStorage.getItem("hn-me") || "{}"); if (me.bday) form.bday.value = me.bday; } catch {}

// card titles run up the side in one line; shrink any that would overflow the card
function fitTitles() {
  $$(".card h3").forEach((h) => {
    h.style.fontSize = "";
    const max = h.closest(".card").clientHeight - 36;
    let fs = parseFloat(getComputedStyle(h).fontSize);
    while (h.getBoundingClientRect().height > max && fs > 18) h.style.fontSize = (fs -= 1) + "px";
  });
}
addEventListener("resize", fitTitles);

// reviews section pins; while pinned, each card rises from below the screen, past the headline and out the top, one after another
const revSec = $("#reviews"), quotes = $$(".q");
function floatQuotes() {
  const r = revSec.getBoundingClientRect(), travel = r.height - innerHeight;
  const p = Math.min(1, Math.max(0, -r.top / travel)), n = quotes.length, span = 1.9 / (n + 1);
  quotes.forEach((q, i) => {
    const t = (p - i * (1 - span) / (n - 1)) / span; // 0 = just below the screen, 1 = gone off the top
    q.style.setProperty("--ry", ((1 - 2 * Math.min(1, Math.max(0, t))) * innerHeight * 0.75).toFixed(1) + "px");
  });
}
if (!reduce) { addEventListener("scroll", floatQuotes, { passive: true }); addEventListener("resize", floatQuotes); floatQuotes(); }
document.fonts.ready.then(fitTitles);
