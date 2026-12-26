// Ma's Market. Store details: config.js. Menu: products.js.
{
const SHOP = window.SHOP, PRODUCTS = window.PRODUCTS, AREA = window.DELIVERY;

// The site only goes live when the details New York requires are filled in.
const LIVE = Boolean(SHOP.live && SHOP.license && SHOP.address && SHOP.phone);
const LIMIT = { flower: 85, concentrate: 24 }; // grams per adult per day

const WARNINGS = [ // rotating health warnings, 9 NYCRR 129.2
  "Cannabis can be addictive.",
  "Cannabis can impair concentration and coordination. Do not operate a vehicle or machinery under the influence of cannabis.",
  "There may be health risks associated with consumption of this product.",
  "Cannabis is not recommended for use by persons who are pregnant or nursing.",
];

// ---------- helpers ----------
const $ = id => document.getElementById(id);
const usd = n => "$" + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const storage = {
  get(kind, key) { try { return window[kind].getItem(key); } catch { return null; } },
  set(kind, key, val) { try { window[kind].setItem(key, val); } catch { /* private mode */ } },
};

const covered = zip => {
  const n = Number(zip);
  return /^\d{5}$/.test(zip) && (AREA.zips.includes(zip) || AREA.ranges.some(([a, b]) => n >= a && n <= b));
};

// ---------- state ----------
// The bag maps "productIndex-sizeIndex" to a quantity.
const itemFor = key => { const [i, s] = key.split("-"); return { product: PRODUCTS[i], size: PRODUCTS[i]?.sizes[s] }; };
let bag = {}, category = "All", step = 1; // step: 1 bag, 2 details, 3 done
try {
  const saved = JSON.parse(storage.get("localStorage", "mas-bag") || "{}");
  for (const key in saved) if (itemFor(key).size && saved[key] > 0) bag[key] = saved[key] | 0;
} catch { /* ignore a broken saved bag */ }

const totals = () => {
  const t = { count: 0, subtotal: 0, flower: 0, concentrate: 0 };
  for (const key in bag) {
    const { size } = itemFor(key), q = bag[key];
    t.count += q;
    t.subtotal += size.price * q;
    t.flower += size.flower * q;
    t.concentrate += size.concentrate * q;
  }
  t.fee = !t.subtotal || t.subtotal >= SHOP.noFeeOver ? 0 : SHOP.fee;
  t.tax = Math.round(t.subtotal * SHOP.tax * 100) / 100;
  t.total = t.subtotal + t.fee + t.tax;
  return t;
};

// ---------- menu ----------
const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];

const drawCategories = () => {
  $("cats").innerHTML = categories.map(c => `<button aria-pressed="${c === category}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
};

const buyButton = (p, i) => LIVE && SHOP.orderUrl
  ? `<a class="btn" href="${esc(SHOP.orderUrl)}">Order online</a>`
  : `<button class="btn" data-add="${i}" aria-label="Add ${esc(p.name)} to bag">Add to bag</button>`;

const drawMenu = () => {
  const q = $("q").value.trim().toLowerCase(), type = $("type").value, sort = $("sort").value;
  const list = PRODUCTS.map((p, i) => [p, i]).filter(([p]) =>
    (category === "All" || p.category === category) &&
    (!type || p.type === type) &&
    (!q || [p.name, p.category, p.type, p.detail].join(" ").toLowerCase().includes(q)));
  if (sort) list.sort(([a], [b]) => (a.sizes[0].price - b.sizes[0].price) * (sort === "lo" ? 1 : -1));
  $("none").hidden = list.length > 0;
  $("grid").innerHTML = list.map(([p, i]) => {
    const price = p.sizes.length > 1
      ? `<select id="sz${i}" aria-label="Size of ${esc(p.name)}">${p.sizes.map((s, j) => `<option value="${j}">${esc(s.label)}, $${s.price}</option>`).join("")}</select>`
      : `<p><b>$${p.sizes[0].price}</b> <span class="meta">${esc(p.sizes[0].label)}</span></p>`;
    return `<article class="item">
      <div class="bay"><img src="img/${esc(p.photo)}" alt="" width="640" height="480" loading="lazy"></div>
      <h3>${esc(p.name)}</h3>
      <p class="meta">${esc(p.type)} ${esc(p.category.toLowerCase())}<br>${esc(p.detail)}</p>
      <div class="buy">${price}${buyButton(p, i)}</div>
    </article>`;
  }).join("");
};

// ---------- bag ----------
let toastTimer;
const toast = msg => {
  $("toast").textContent = msg;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $("toast").hidden = true; }, 2200);
};

const change = (key, by) => {
  const { size } = itemFor(key), t = totals();
  if (by > 0 && (t.flower + size.flower > LIMIT.flower || t.concentrate + size.concentrate > LIMIT.concentrate + 1e-6)) {
    const msg = "That would go over the daily limit for one adult.";
    if ($("bag").open) $("err").textContent = msg; else toast(msg);
    return false;
  }
  bag[key] = (bag[key] || 0) + by;
  if (bag[key] < 1) delete bag[key];
  $("err").textContent = "";
  storage.set("localStorage", "mas-bag", JSON.stringify(bag));
  drawBag();
  return true;
};

const drawBag = () => {
  const t = totals(), empty = !t.count, short = !empty && t.subtotal < SHOP.min;
  $("count").textContent = t.count;
  $("s1").hidden = step !== 1;
  $("co").hidden = step !== 2;
  $("done").hidden = step !== 3;
  $("bt").textContent = ["", "Your bag", "Checkout", "Preview complete"][step];
  $("lines").innerHTML = empty
    ? "<p>Nothing in here yet. Head to the shelves and pick something out.</p>"
    : Object.keys(bag).map(key => {
      const { product, size } = itemFor(key), name = esc(product.name);
      return `<div class="ln"><div><strong>${name}</strong><br><small>${esc(size.label)}, $${size.price} each</small></div>
        <div class="qty"><button data-d="-1" data-k="${key}" aria-label="One less ${name}">−</button><span>${bag[key]}</span><button data-d="1" data-k="${key}" aria-label="One more ${name}">+</button></div></div>`;
    }).join("");
  $("lim").textContent = empty ? "" : `Daily limit: ${+t.flower.toFixed(2)} of ${LIMIT.flower} g flower, ${+t.concentrate.toFixed(2)} of ${LIMIT.concentrate} g concentrated.`;
  $("sum").hidden = empty || step === 3;
  $("sum").innerHTML = `<div><span>Subtotal</span><span>${usd(t.subtotal)}</span></div>
    <div><span>Delivery</span><span>${t.fee ? usd(t.fee) : "No fee"}</span></div>
    <div><span>Cannabis tax, ${+(SHOP.tax * 100).toFixed(2)}%</span><span>${usd(t.tax)}</span></div>
    <div class="t"><span>Total</span><span>${usd(t.total)}</span></div>`;
  $("next").textContent = step === 3 ? "Back to the store"
    : empty ? "See the menu"
    : short ? `Add ${usd(SHOP.min - t.subtotal)} more to check out`
    : LIVE ? `Call to order: ${SHOP.phone}`
    : step === 2 ? "Continue to payment" : "Go to checkout";
  $("prev").hidden = step !== 2;
};

// ---------- checkout (preview only: nothing is sent) ----------
const drawSlots = () => {
  const label = h => (h % 12 || 12) + (h < 12 ? " am" : " pm"), slots = [];
  let hour = Math.max(SHOP.open, new Date().getHours() + 1), day = "Today";
  if (hour >= SHOP.close) { hour = SHOP.open; day = "Tomorrow"; }
  for (; hour < SHOP.close; hour++) slots.push(`${day}, ${label(hour)} to ${label(hour + 1)}`);
  const chosen = $("fSlot").value;
  $("fSlot").innerHTML = slots.map(s => `<option>${s}</option>`).join("");
  if (slots.includes(chosen)) $("fSlot").value = chosen;
};

const go = to => {
  step = to;
  $("err").textContent = "";
  if (to === 2) { drawSlots(); if (!$("fZip").value) $("fZip").value = $("zip").value; }
  drawBag();
  $("bag").scrollTop = 0;
};

const formOk = () => {
  const fail = (id, msg) => { $("err").textContent = msg; $(id).focus(); return false; };
  if (!$("fName").value.trim()) return fail("fName", "Add the name on your ID.");
  if ($("fTel").value.replace(/\D/g, "").length < 10) return fail("fTel", "Add a 10-digit mobile number so the driver can reach you.");
  if (!$("fAddr").value.trim()) return fail("fAddr", "Add your street address.");
  if (!covered($("fZip").value.trim())) return fail("fZip", "We only deliver in Queens and Nassau County right now.");
  if (!$("fAge").checked) return fail("fAge", "Confirm that you're 21 or older.");
  return true;
};

$("next").onclick = () => {
  const t = totals();
  if (step === 3) { $("bag").close(); return; }
  if (!t.count || t.subtotal < SHOP.min) { $("bag").close(); $("menu").scrollIntoView(); return; }
  if (LIVE) { location.href = "tel:" + SHOP.phone.replace(/[^\d+]/g, ""); return; }
  if (step === 1) go(2); else if (formOk()) go(3);
};
$("prev").onclick = () => go(1);
$("co").onsubmit = e => { e.preventDefault(); $("next").click(); };

// ---------- age gate ----------
const enter = instant => {
  $("site").inert = false;
  storage.set("sessionStorage", "mas-21", "1");
  $("gate").classList.add("up");
  document.body.style.overflow = "";
  setTimeout(() => { $("gate").hidden = true; }, instant ? 0 : 1000);
};
$("yes").onclick = () => enter(false);
$("no").onclick = () => { $("ask").hidden = true; $("nope").hidden = false; $("back").focus(); };
$("back").onclick = () => { $("ask").hidden = false; $("nope").hidden = true; $("yes").focus(); };

// ---------- events ----------
$("cats").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  category = b.dataset.c;
  drawCategories(); drawMenu();
  $("cats").querySelector("[aria-pressed=true]").focus();
};
for (const id of ["q", "type", "sort"]) $(id).addEventListener("input", drawMenu);
$("grid").onclick = e => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const i = b.dataset.add;
  if (change(`${i}-${$("sz" + i)?.value || 0}`, 1)) toast(PRODUCTS[i].name + " is in your bag");
};
$("lines").onclick = e => {
  const b = e.target.closest("[data-k]");
  if (!b) return;
  const { k, d } = b.dataset;
  change(k, Number(d));
  $("lines").querySelector(`[data-k="${k}"][data-d="${d}"]`)?.focus();
};
$("bagBtn").onclick = () => { go(1); $("bag").showModal(); };
$("close").onclick = () => $("bag").close();
$("bag").onclick = e => { if (e.target === $("bag")) $("bag").close(); };
$("zipForm").onsubmit = e => {
  e.preventDefault();
  const zip = $("zip").value.trim();
  $("zipMsg").textContent = !/^\d{5}$/.test(zip) ? "Enter a 5-digit ZIP code."
    : covered(zip) ? `Yes, we deliver to ${zip}.`
    : "Not yet. We deliver in Queens and Nassau County for now.";
};

// ---------- store details ----------
const rows = list => list.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
$("hours").innerHTML = rows(SHOP.hours);
$("info").innerHTML = rows([
  ["Address", SHOP.address || SHOP.addressJoke],
  ["Phone", SHOP.phone || "Coming soon"],
  ["At the door", "21+ with valid ID"],
]);
$("feeText").textContent = `Orders start at $${SHOP.min}. Delivery is $${SHOP.fee}, with no delivery fee at $${SHOP.noFeeOver} or more.`;
$("lic").textContent = SHOP.license ? `Licensed by New York State. License number: ${SHOP.license}.` : "License number: to be added before launch.";
if (SHOP.license) $("tag").textContent = "Licensed cannabis, picked with care and brought to you by our own drivers.";
$("rot").textContent = WARNINGS[Math.floor(Date.now() / 864e5) % WARNINGS.length];
$("draft").hidden = LIVE;
$("bagBtn").hidden = Boolean(LIVE && SHOP.orderUrl);

// ---------- start ----------
drawCategories();
drawMenu();
drawBag();
if (storage.get("sessionStorage", "mas-21")) enter(true);
else { document.body.style.overflow = "hidden"; $("yes").focus({ preventScroll: true }); }
}
