"use strict";

/* ============ Fill these in before you publish ============ */
const CONFIG = {
  herName: "",      // her first name, shown at the top: "Hey Lena"
  fromName: "",     // your first name: "Send it to Max 🐾"
  whatsapp: "",     // your WhatsApp number, international format, digits only: "4915112345678"
  email: "",        // your email address, for the "Email" option
  web3formsKey: "", // optional: free key from https://web3forms.com, then her answer is emailed to you automatically
};
/* ========================================================== */

const IDEAS = [
  { group: "Simple & cosy ☕", id: "park", icon: "🌳", title: "Park walk", desc: "Tiergarten, Tempelhofer Feld or along the Spree. Slow steps, long talks." },
  { group: "Simple & cosy ☕", id: "chai", icon: "☕", title: "Chai & a long chat", desc: "A cosy café, two cups, phones away." },
  { group: "Simple & cosy ☕", id: "cinema", icon: "🎬", title: "Cinema & cocoa", desc: "Shared popcorn, opinions about the ending." },
  { group: "Simple & cosy ☕", id: "games", icon: "🎲", title: "Board game café", desc: "Cosy corner. Competitive streak." },
  { group: "Festive December 🎄", id: "market", icon: "🍷", title: "Christmas market", desc: "Glühwein, roasted almonds, far too many fairy lights." },
  { group: "Festive December 🎄", id: "skate", icon: "⛸️", title: "Ice skating", desc: "Hand-holding strictly for balance." },
  { group: "Festive December 🎄", id: "hike", icon: "🥾", title: "Winter hike", desc: "Crisp air, a thermos of cocoa, maybe snow." },
  { group: "Festive December 🎄", id: "stars", icon: "🔭", title: "Stargazing", desc: "Blankets, hot cocoa, the longest nights of the year." },
  { group: "Fun & loud 🎉", id: "club", icon: "🪩", title: "Clubbing or a rave", desc: "Berlin nights, loud music, dancing till late." },
  { group: "Fun & loud 🎉", id: "karaoke", icon: "🎤", title: "Karaoke", desc: "One duet. Non-negotiable." },
  { group: "Fun & loud 🎉", id: "bowling", icon: "🎳", title: "Bowling", desc: "Questionable technique, very strong opinions." },
  { group: "Fun & loud 🎉", id: "escape", icon: "🔐", title: "Escape room", desc: "Sixty minutes to prove we're a good team." },
  { group: "Something different ✨", id: "shelter", icon: "🐕", title: "Shelter dog walk", desc: "Borrow a good boy for an afternoon stroll." },
  { group: "Something different ✨", id: "paint", icon: "🎨", title: "Paint & sip", desc: "Questionable art, very good wine." },
  { group: "Something different ✨", id: "museum", icon: "🏛️", title: "Museum Island", desc: "A little culture, then Kaffee und Kuchen." },
  { group: "Something different ✨", id: "surprise", icon: "🎁", title: "Surprise me", desc: "You plan it, I'll show up." },
];
// what she types in "your own idea" shows with a lightbulb
const ideaOf = (id) => IDEAS.find((i) => i.id === id) || { icon: "💡", title: id };
const TIMES = [["12:30", "Lunch"], ["15:00", "Afternoon"], ["17:00", "Lights on ✨"], ["19:00", "Dinner"], ["flex", "I'm flexible"]];
const CUISINES = [
  { id: "indian", icon: "🍛", name: "Indian", dishes: ["Chole bhature", "Amritsari kulche", "Butter chicken with naan", "Dal makhani", "Shahi paneer", "Paneer tikka", "Tandoori platter", "Rajma chawal", "Golgappe and chaat", "Biryani", "Chai and samosa"] },
  { id: "japanese", icon: "🍣", name: "Japanese", dishes: ["Sushi", "Ramen", "Katsu curry", "Gyoza", "Okonomiyaki"] },
  { id: "italian", icon: "🍝", name: "Italian", dishes: ["Pizza", "Fresh pasta", "Risotto", "Lasagne", "Burrata and bread"] },
  { id: "mexican", icon: "🌮", name: "Mexican", dishes: ["Tacos", "Burritos", "Quesadillas", "Nachos to share", "Enchiladas"] },
  { id: "thai", icon: "🥥", name: "Thai", dishes: ["Pad thai", "Green curry", "Massaman curry", "Tom yum", "Mango sticky rice"] },
  { id: "korean", icon: "🍲", name: "Korean", dishes: ["Korean BBQ", "Bibimbap", "Fried chicken", "Tteokbokki", "Kimchi stew"] },
  { id: "chinese", icon: "🥟", name: "Chinese", dishes: ["Dumplings", "Hot pot", "Dim sum", "Peking duck", "Mapo tofu"] },
  { id: "vietnamese", icon: "🍜", name: "Vietnamese", dishes: ["Pho", "Banh mi", "Summer rolls", "Bun cha"] },
  { id: "mezze", icon: "🥙", name: "Middle Eastern", dishes: ["Berlin döner", "Mezze platter", "Shawarma", "Falafel", "Hummus and warm bread"] },
  { id: "german", icon: "🥨", name: "German", dishes: ["Käsespätzle", "Schnitzel", "Flammkuchen", "Currywurst"] },
  { id: "burgers", icon: "🍔", name: "Burgers", dishes: ["Classic cheeseburger", "Smash burger", "Veggie burger", "Loaded fries"] },
  { id: "dessert", icon: "🧇", name: "Just dessert", dishes: ["Crêpes", "Waffles", "Gelato", "Cheesecake", "Gulab jamun", "Jalebi with rabri"] },
];
const SPICE = [["0", "🥛", "No heat"], ["1", "🌶️", "A little kick"], ["2", "🌶️🌶️", "Proper spicy"], ["3", "🔥", "Bring the fire"]];
const NO_LINES = ["No", "Are you sure?", "Really sure?", "Think again 🥺", "The puppy is watching", "Last chance!", "That's a bit mean", "Puppy is crying 😢", "Can't catch me", "Just press Yes 🐾"];
const HOLIDAYS = { "12-24": "Xmas Eve", "12-25": "Christmas", "12-26": "Boxing Day", "12-31": "NYE", "01-01": "New Year" };
const NEED_HINT = { idea: "Pick a date idea first 🐾", day: "Pick a day first 📅", time: "And a time ⏰", food: "Pick a cuisine first 🍛" };

const pad = (n) => String(n).padStart(2, "0");
const fmt = (d, opt) => d.toLocaleDateString("en-GB", opt);

/** The n days after `from`. Built from local date parts: toISOString() is UTC and would shift the day. */
function nextDays(from, n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    const md = `${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    out.push({ iso: `${d.getFullYear()}-${md}`, wd: fmt(d, { weekday: "short" }), day: d.getDate(), mon: fmt(d, { month: "short" }), weekend: d.getDay() % 6 === 0, tag: HOLIDAYS[md] || "" });
  }
  return out;
}

function dayLabel(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return `${fmt(dt, { weekday: "short" })} ${d} ${fmt(dt, { month: "short" })}`;
}

const whenText = (p) => `${dayLabel(p.day)}, ${p.time === "flex" ? "time's flexible" : p.time}`;

/** A random spot for the No button: inside the viewport, clear of every rect in `avoid`. */
function pickSpot(view, size, avoid, rand = Math.random) {
  const m = 16, gap = 20;
  const maxX = Math.max(m, view.w - size.width - m), maxY = Math.max(m, view.h - size.height - m);
  let spot;
  for (let i = 0; i < 40; i++) {
    spot = { x: m + rand() * (maxX - m), y: m + rand() * (maxY - m) };
    const l = spot.x - gap, t = spot.y - gap, r = spot.x + size.width + gap, b = spot.y + size.height + gap;
    if (!avoid.some((a) => l < a.right && r > a.left && t < a.bottom && b > a.top)) return spot;
  }
  return spot; // tiny screen: accept an overlap rather than loop forever
}

/** Her food pick as one line: what she typed, or "Indian · Biryani". */
function foodText(p) {
  if (p.custom) return { icon: "🍽️", text: p.custom };
  const c = CUISINES.find((x) => x.id === p.cuisine);
  return { icon: c.icon, text: p.dish ? `${c.name} · ${p.dish}` : c.name };
}

/** The text she sends him (Insta DMs show plain text, so layout is emoji + line breaks only). */
function buildMessage(p) {
  const idea = ideaOf(p.idea);
  const food = foodText(p), spice = SPICE.find(([v]) => v === p.spice);
  const [y, m, d] = p.day.split("-").map(Number);
  return [
    "🐶 YES! It's a date",
    "",
    `${idea.icon} What: ${idea.title}`,
    `📅 When: ${fmt(new Date(y, m - 1, d), { weekday: "long", day: "numeric", month: "long" })}`,
    `⏰ Time: ${p.time === "flex" ? "flexible, you pick" : p.time}`,
    `${food.icon} Food: ${food.text}`,
    ...(spice ? [`🌶️ Spice: ${spice[2]}`] : []),
    ...(p.note ? ["", `💬 ${p.note}`] : []),
  ].join("\n");
}

function init() {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  // GSAP only decorates: every state change below happens in plain DOM first, so a blocked CDN or reduced motion still works.
  const anim = !!window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const R = anim && gsap.utils.random;
  const pick = { idea: null, day: null, time: null, cuisine: null, dish: null, spice: null, custom: "", note: "" };
  const yes = $("#yes"), no = $("#no"), slot = $(".no-slot"), askPhoto = $(".ask .arch");

  // ---- personalise + hide send options that aren't set up
  if (CONFIG.herName) $("#hey").textContent = `Hey ${CONFIG.herName}`;
  if (CONFIG.fromName) $$(".from").forEach((el) => (el.textContent = CONFIG.fromName));
  if (CONFIG.herName && CONFIG.fromName) {
    const amp = document.createElement("em");
    amp.textContent = "&";
    $("#names").replaceChildren(`${CONFIG.herName} `, amp, ` ${CONFIG.fromName}`);
  }
  $('[data-via="whatsapp"]').hidden = !CONFIG.whatsapp;
  $('[data-via="email"]').hidden = !CONFIG.email;
  $('[data-via="share"]').hidden = !navigator.share;

  // ---- options (static data only, so innerHTML is safe; anything she types goes through textContent)
  const opts = (name, cls, items) => items.map((o) =>
    `<label class="opt ${cls} ${o.cls || ""}"><input type="radio" name="${name}" value="${o.value}">${o.html}</label>`).join("");
  const add = (el, name, cls, items) => el.insertAdjacentHTML("beforeend", opts(name, cls, items));
  for (const g of new Set(IDEAS.map((i) => i.group))) {
    const cards = opts("idea", "idea", IDEAS.filter((i) => i.group === g).map((i) => ({ value: i.id, html: `<span class="ico" aria-hidden="true">${i.icon}</span><span class="t">${i.title}</span><span class="d">${i.desc}</span>` })));
    $(".grid-ideas").insertAdjacentHTML("beforeend", `<p class="group-title">${g}</p><div class="idea-row">${cards}</div>`);
  }
  add($(".day-row"), "day", "day", nextDays(new Date(), 21).map((d) => ({ value: d.iso, cls: d.weekend ? "weekend" : "", html: `<span class="wd">${d.wd}</span><span class="dn">${d.day}</span><span class="mo">${d.mon}</span>${d.tag ? `<span class="tag">${d.tag}</span>` : ""}` })));
  add($(".times .chip-row"), "time", "chip", TIMES.map(([t, l]) => ({ value: t, html: t === "flex" ? `<span class="tt">${l}</span>` : `<span class="tt">${t}</span><span class="tl">${l}</span>` })));
  add($(".cuisine-row"), "cuisine", "cuisine", CUISINES.map((c) => ({ value: c.id, html: `<span class="ci" aria-hidden="true">${c.icon}</span>${c.name}` })));
  add($(".spice-row"), "spice", "lvl", SPICE.map(([v, i, l]) => ({ value: v, html: `<span class="si" aria-hidden="true">${i}</span>${l}` })));

  $$(".paws").forEach((el) => {
    const n = +el.dataset.step;
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", n > 3 ? "All done" : `Step ${n} of 3`);
    el.innerHTML = [1, 2, 3].map((i) => `<svg class="${i <= n ? "on" : ""}" viewBox="0 0 64 64"><use href="#paw"/></svg>`).join("");
  });

  // ---- picking
  const hint = (screen, msg) => { const h = screen && $(".hint", screen); if (h) h.textContent = msg; };
  const other = $("#food-other"), dishes = $(".dishes"), dishRow = $(".dishes .chip-row");
  function showDishes(id) {
    const c = CUISINES.find((x) => x.id === id);
    pick.dish = null;
    dishRow.replaceChildren();
    add(dishRow, "dish", "chip", c.dishes.map((d) => ({ value: d, html: d })));
    $(".dish-of").textContent = c.name;
    dishes.hidden = false;
    if (anim) gsap.from([dishes, ...dishRow.children], { y: 12, opacity: 0, duration: 0.45, stagger: 0.04, ease: "power2.out", clearProps: "all" });
  }
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (!t.name || !(t.name in pick)) return;
    pick[t.name] = t.value;
    if (own[t.name]) own[t.name].value = "";
    if (t.name === "cuisine") { other.value = pick.custom = ""; showDishes(t.value); }
    if (t.name === "spice") {
      $(".spice-meter").style.setProperty("--lvl", +t.value + 1);
      if (anim && t.value === "3") burst(t.closest(".opt"), ["🔥", "🌶️"]);
    }
    hint(t.closest("[data-screen]"), "");
    if (anim) gsap.fromTo(t.closest(".opt"), { scale: 0.94 }, { scale: 1, duration: 0.5, ease: "back.out(3)", clearProps: "transform" });
  });
  // her own idea / another date: typing replaces the cards (a card tap clears the field, above)
  const own = { idea: $("#idea-other"), day: $("#day-other") };
  own.day.min = nextDays(new Date(), 1)[0].iso;
  own.day.max = nextDays(new Date(), 120)[119].iso;
  for (const [key, input] of Object.entries(own)) input.addEventListener("input", () => {
    pick[key] = (input.checkValidity() && input.value.trim()) || null; // a typed past date fails min, so it doesn't count
    if (!pick[key]) return;
    $$(`input[name="${key}"]`).forEach((r) => (r.checked = false));
    hint(input.closest("[data-screen]"), "");
  });
  other.addEventListener("input", () => {
    pick.custom = other.value.trim();
    if (!pick.custom) return;
    $$('input[name="cuisine"], input[name="dish"]').forEach((r) => (r.checked = false));
    pick.cuisine = pick.dish = null;
    dishes.hidden = true;
    hint($("#food"), "");
  });

  // ---- navigation
  let busy = false;
  const enter = (screen) => {
    gsap.from($$("[data-in]", screen), { y: 26, opacity: 0, duration: 0.75, stagger: 0.07, ease: "power3.out", clearProps: "all" });
    const paw = $$(".paws svg.on", screen).pop();
    if (paw) gsap.from(paw, { scale: 2.4, rotation: -30, opacity: 0, duration: 0.6, delay: 0.3, ease: "back.out(2)", transformOrigin: "50% 50%", clearProps: "all" });
  };
  function go(id) {
    if (busy) return;
    const cur = $("[data-screen]:not([hidden])"), next = $("#" + id);
    if (id === "summary") fillSummary();
    const swap = () => {
      cur.hidden = true;
      next.hidden = false;
      window.scrollTo(0, 0);
      $("h1, h2", next).focus({ preventScroll: true });
      if (anim) enter(next);
      if (anim && id === "sent") roses();
      busy = false;
    };
    busy = true;
    if (anim) gsap.to(cur, { opacity: 0, duration: 0.22, ease: "power1.in", onComplete: () => { swap(); gsap.set(cur, { clearProps: "opacity" }); } });
    else swap();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b) return;
    const has = (k) => (k === "food" ? pick.cuisine || pick.custom : pick[k]);
    const missing = (b.dataset.need || "").split(" ").filter((k) => k && !has(k));
    if (!missing.length) return go(b.dataset.go);
    hint(b.closest("[data-screen]"), NEED_HINT[missing[0]]);
    if (anim) gsap.fromTo(b, { x: -8 }, { x: 0, duration: 0.6, ease: "elastic.out(1, 0.3)", clearProps: "transform" });
  });

  // ---- the question
  function burst(el, bits = ["🐾", "♥", "✦", "♥"]) {
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 28; i++) {
      const s = document.createElement("span");
      s.className = "bit";
      s.setAttribute("aria-hidden", "true");
      s.textContent = bits[i % bits.length];
      s.style.cssText = `left:${cx}px;top:${cy}px;color:${["#f0c36d", "#e2526a", "#f7efe3"][i % 3]}`;
      document.body.append(s);
      const a = R(0, Math.PI * 2), d = R(80, 240), t = R(1, 1.6);
      gsap.set(s, { xPercent: -50, yPercent: -50 });
      gsap.to(s, { x: Math.cos(a) * d, rotation: R(-120, 120), duration: t, ease: "power1.out" });
      gsap.to(s, { y: Math.sin(a) * d - 60, duration: t * 0.45, ease: "power2.out" });
      gsap.to(s, { y: "+=220", opacity: 0, duration: t * 0.55, delay: t * 0.45, ease: "power2.in", onComplete: () => s.remove() });
    }
  }
  yes.addEventListener("click", () => { if (anim) burst(yes); go("yay"); });

  /** Rose petals (and a few roses) drift down once the date is set. */
  function roses() {
    for (let i = 0; i < 40; i++) {
      const p = document.createElement("i");
      p.className = i % 5 ? "petal" : "petal rose";
      if (!(i % 5)) p.textContent = "🌹";
      p.setAttribute("aria-hidden", "true");
      document.body.append(p);
      const t = R(4.5, 7.5), wait = R(0, 2.5);
      gsap.set(p, { x: R(0, innerWidth), y: -40, rotation: R(0, 360), scale: R(0.7, 1.25) });
      gsap.to(p, { y: innerHeight + 60, duration: t, delay: wait, ease: "none", onComplete: () => p.remove() });
      gsap.to(p, { x: "+=" + R(-90, 90), rotation: "+=" + R(180, 540), duration: t, delay: wait, ease: "sine.inOut" });
    }
  }

  let dodges = 0;
  function dodge(e) {
    const from = no.getBoundingClientRect();
    if (!no.classList.contains("loose")) {
      slot.style.width = from.width + "px"; // keep the row from shifting under her finger
      slot.style.height = from.height + "px";
      no.classList.add("loose");
      // once her finger has left the old spot, let Yes take the middle
      setTimeout(() => (anim ? gsap.to(slot, { width: 0, marginLeft: -14, duration: 0.6, ease: "power3.inOut" }) : Object.assign(slot.style, { width: "0px", marginLeft: "-14px" })), 700);
    }
    dodges++;
    no.textContent = NO_LINES[Math.min(dodges, NO_LINES.length - 1)];
    $("#no-say").textContent = no.textContent;
    yes.style.setProperty("--grow", Math.min(1 + dodges * 0.07, 1.5));

    // off-limits: Yes at its biggest (it scales from its centre), the old spot, and the pointer
    const y = yes.getBoundingClientRect(), cx = (y.left + y.right) / 2, cy = (y.top + y.bottom) / 2;
    const yw = yes.offsetWidth * 0.75, yh = yes.offsetHeight * 0.75;
    const avoid = [{ left: cx - yw, right: cx + yw, top: cy - yh, bottom: cy + yh }, from];
    if (!(e.type === "click" && e.detail === 0)) avoid.push({ left: e.clientX - 70, right: e.clientX + 70, top: e.clientY - 70, bottom: e.clientY + 70 });
    const spot = pickSpot({ w: document.documentElement.clientWidth, h: window.innerHeight }, no.getBoundingClientRect(), avoid);
    no.style.left = spot.x + "px";
    no.style.top = spot.y + "px";
    if (anim) {
      gsap.from(no, { x: from.left - spot.x, y: from.top - spot.y, duration: 0.5, ease: "back.out(1.6)", clearProps: "transform" });
      gsap.fromTo(askPhoto, { rotation: -5 }, { rotation: 0, duration: 1, ease: "elastic.out(1, 0.35)" });
    }
  }
  no.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") dodge(e); });
  no.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { e.preventDefault(); dodge(e); } });
  no.addEventListener("click", (e) => { e.preventDefault(); dodge(e); }); // keyboard, or a click that slipped through: still a dodge
  addEventListener("resize", () => {
    if (!no.classList.contains("loose")) return;
    const r = no.getBoundingClientRect(), W = document.documentElement.clientWidth, H = window.innerHeight;
    no.style.left = Math.max(16, Math.min(r.left, W - r.width - 16)) + "px";
    no.style.top = Math.max(16, Math.min(r.top, H - r.height - 16)) + "px";
  });

  // ---- summary + sending
  function fillSummary() {
    const idea = ideaOf(pick.idea);
    $("#s-idea").textContent = `${idea.icon} ${idea.title}`;
    $("#s-when").textContent = whenText(pick);
    const food = foodText(pick), spice = SPICE.find(([v]) => v === pick.spice);
    $("#s-food").textContent = `${food.icon} ${food.text}${spice ? ` · ${spice[1]}` : ""}`;
    $("#sent-when").textContent = `See you on ${dayLabel(pick.day)}${pick.time === "flex" ? "" : ` at ${pick.time}`}.`;
    status("");
  }
  const status = (msg) => ($("#status").textContent = msg);
  const message = () => { pick.note = $("#note").value.trim(); return buildMessage(pick); };

  /** Opens one way of sending. Resolves true when she has (probably) sent it. */
  async function via(kind) {
    const msg = message();
    $("#sent-note").textContent = "";
    if (kind === "whatsapp") { window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener"); return true; }
    if (kind === "email") { location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Our date 🐾")}&body=${encodeURIComponent(msg)}`; return true; }
    if (kind === "share") {
      try { await navigator.share({ text: msg }); return true; }
      catch (err) { if (err.name === "AbortError") return false; } // anything else: fall through to copy
    }
    try {
      await navigator.clipboard.writeText(msg);
      $("#sent-note").textContent = "📋 Your answer is copied. Now paste it in our Insta chat 💬";
      return true;
    } catch {
      // some in-app browsers (Instagram's included) can block the clipboard: show the text so she can copy it by hand
      const box = $("#share-text");
      box.hidden = false;
      box.value = msg;
      box.select();
      status("Long-press the text below to copy it, then paste it in our Insta chat 💬");
      return false;
    }
  }

  $("#send").addEventListener("click", async () => {
    if (!CONFIG.web3formsKey) {
      const kind = CONFIG.whatsapp ? "whatsapp" : CONFIG.email ? "email" : navigator.share ? "share" : "copy";
      if (await via(kind)) go("sent");
      return;
    }
    const btn = $("#send");
    btn.disabled = true;
    status("Sending…");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: CONFIG.web3formsKey, subject: "🐶 She said yes! Here's the plan", from_name: "Date invite", message: message() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message);
      status("");
      go("sent");
    } catch {
      status("That didn't go through 😕 Try one of the options below."); // she must know it wasn't sent
    } finally {
      btn.disabled = false;
    }
  });
  $$("[data-via]").forEach((b) => b.addEventListener("click", async () => { if (await via(b.dataset.via)) go("sent"); }));

  // ---- decoration: string lights always, motion only when allowed
  const path = $(".garland path"), len = path.getTotalLength(), colors = ["#f0c36d", "#e2526a", "#f7efe3", "#8fd1a8"];
  for (let i = 1; i < 30; i++) {
    const p = path.getPointAtLength((len * i) / 30);
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", p.x);
    c.setAttribute("cy", p.y + 5);
    c.setAttribute("r", 4.5);
    c.setAttribute("class", "bulb");
    c.setAttribute("fill", "currentColor");
    c.style.color = colors[i % 4];
    path.parentNode.append(c);
  }
  if (!anim) return;

  gsap.to(".bulb", { opacity: 0.3, duration: 0.9, ease: "sine.inOut", stagger: { each: 0.12, from: "random", repeat: -1, yoyo: true } });
  const snow = $(".snow");
  for (let i = 0, n = innerWidth < 600 ? 28 : 50; i < n; i++) {
    const f = document.createElement("i");
    const s = R(2, 5);
    f.className = "flake";
    gsap.set(f, { width: s, height: s, opacity: R(0.25, 0.8), x: R(0, innerWidth), y: -10 });
    snow.append(f);
    gsap.to(f, { y: innerHeight + 20, duration: R(9, 18), ease: "none", repeat: -1 }).progress(Math.random());
    gsap.to(f, { x: "+=" + R(-40, 40), duration: R(2.5, 5), ease: "sine.inOut", yoyo: true, repeat: -1 });
  }
  enter($("#ask"));
  gsap.to(askPhoto, { y: -8, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.5 });
}

if (typeof module === "object" && module.exports) module.exports = { nextDays, dayLabel, pickSpot, buildMessage };
else init();
