// npm run check: catches menu mistakes, and lists what's missing before launch.
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = f => readFileSync(new URL(f, root), "utf8");
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["js/config.js", "js/products.js"]) vm.runInContext(read(f), ctx, { filename: f });
const { SHOP, PRODUCTS, DELIVERY } = ctx.window;

const errors = [], todo = [];
for (const p of PRODUCTS) {
  if (!p.name || !p.category || !p.type) errors.push(`Product is missing a name, category or type: ${JSON.stringify(p)}`);
  if (!existsSync(new URL("img/" + p.photo, root))) errors.push(`${p.name}: photo img/${p.photo} not found`);
  if (!p.sizes?.length) errors.push(`${p.name}: no sizes`);
  for (const s of p.sizes ?? []) {
    if (!(s.price > 0)) errors.push(`${p.name} ${s.label}: price must be above 0`);
    if (!(s.flower > 0 || s.concentrate > 0)) errors.push(`${p.name} ${s.label}: needs flower or concentrate grams`);
  }
}
for (const z of DELIVERY.zips) if (!/^\d{5}$/.test(z)) errors.push(`Bad ZIP: "${z}"`);

const hidden = read("index.html").includes('content="noindex"');
if (!SHOP.license) todo.push("license: OCM license number");
if (!SHOP.address) todo.push("address: real street address");
if (!SHOP.phone) todo.push("phone: store phone number");
if (!SHOP.orderUrl) todo.push("orderUrl: online ordering link (without it, customers call to order)");
if (hidden) todo.push('index.html: remove the "noindex" line so Google can list the site');
if (SHOP.live && (!SHOP.license || !SHOP.address || !SHOP.phone)) errors.push("live is true, but license, address or phone is empty. The site will stay in preview.");

console.log(`${PRODUCTS.length} products checked.`);
if (todo.length) console.log("\nBefore launch:\n" + todo.map(t => "  - " + t).join("\n"));
if (errors.length) { console.error("\nFix these:\n" + errors.map(e => "  - " + e).join("\n")); process.exit(1); }
console.log("\nNo errors.");
