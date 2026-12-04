const TAX_RATE = 0.10; // ubah kalau pajaknya beda
const API_BASE = window.API_BASE || "http://localhost:3000";
const OUTLET = "WEB";
const rupiah = n => "Rp " + n.toLocaleString("id-ID");

// Diisi dari API (atau fallback ke products.js kalau API tidak tersedia).
let products = [];
let groups = [];

function buildGroups(list) {
  groups = [];
  const byName = new Map();
  for (const p of list) {
    if (!byName.has(p.name)) {
      const g = { name: p.name, category: p.category, items: [] };
      byName.set(p.name, g);
      groups.push(g);
    }
    byName.get(p.name).items.push(p);
  }
}

// Ambil daftar produk dari backend; kalau gagal, pakai data lokal products.js.
async function loadProducts() {
  try {
    const res = await fetch(`${API_BASE}/products`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    products = await res.json();
    if (!Array.isArray(products) || products.length === 0) {
      throw new Error("Daftar produk kosong");
    }
  } catch (err) {
    console.warn("Gagal memuat produk dari API, pakai data lokal:", err);
    products = typeof PRODUCTS !== "undefined" ? PRODUCTS : [];
  }
  buildGroups(products);
}

const cart = new Map(); // id -> { product, qty }

const $grid = document.getElementById("grid");
const $filters = document.getElementById("filters");
const $list = document.getElementById("orderList");
const $tax = document.getElementById("tax");
const $total = document.getElementById("total");
const $ok = document.getElementById("btnOk");
const $overlay = document.getElementById("overlay");
const $popupTitle = document.getElementById("popupTitle");
const $variantList = document.getElementById("variantList");

let activeCategory = "Semua";

// ---------- Filter kategori ----------
function renderFilters() {
  const cats = ["Semua", ...new Set(products.map(p => p.category))];
  $filters.innerHTML = "";
  for (const c of cats) {
    const b = document.createElement("button");
    b.textContent = c;
    if (c === activeCategory) b.classList.add("active");
    b.onclick = () => { activeCategory = c; renderFilters(); renderGrid(); };
    $filters.appendChild(b);
  }
}

// ---------- Tombol produk ----------
function renderGrid() {
  $grid.innerHTML = "";
  for (const g of groups) {
    if (activeCategory !== "Semua" && g.category !== activeCategory) continue;
    const b = document.createElement("button");
    b.className = "product-btn";
    b.textContent = g.name;
    if (g.items.length > 1) {
      const s = document.createElement("small");
      s.textContent = g.items.length + " varian";
      b.appendChild(s);
    } else {
      const s = document.createElement("small");
      s.textContent = rupiah(g.items[0].price);
      b.appendChild(s);
    }
    b.onclick = () => g.items.length > 1 ? openPopup(g) : addToCart(g.items[0]);
    $grid.appendChild(b);
  }
}

// ---------- Popup varian ----------
function openPopup(g) {
  $popupTitle.textContent = g.name;
  $variantList.innerHTML = "";
  for (const p of g.items) {
    const b = document.createElement("button");
    b.className = "variant-btn";
    b.innerHTML =
      `<span class="v-name"></span><span class="v-price"></span><span class="v-desc"></span>`;
    b.querySelector(".v-name").textContent = p.variant === "-" ? "Standar" : p.variant;
    b.querySelector(".v-price").textContent = rupiah(p.price);
    b.querySelector(".v-desc").textContent = p.desc;
    b.onclick = () => { addToCart(p); closePopup(); };
    $variantList.appendChild(b);
  }
  $overlay.hidden = false;
}
function closePopup() { $overlay.hidden = true; }
document.getElementById("popupClose").onclick = closePopup;
$overlay.addEventListener("click", e => { if (e.target === $overlay) closePopup(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closePopup(); });

// ---------- Keranjang ----------
function addToCart(p) {
  const row = cart.get(p.id);
  if (row) row.qty++; else cart.set(p.id, { product: p, qty: 1 });
  renderCart();
}
function changeQty(id, d) {
  const row = cart.get(id);
  if (!row) return;
  row.qty += d;
  if (row.qty <= 0) cart.delete(id);
  renderCart();
}

function renderCart() {
  $list.innerHTML = "";
  let subtotal = 0;
  if (cart.size === 0) {
    $list.innerHTML = `<li class="empty">Belum ada pesanan</li>`;
  }
  for (const { product: p, qty } of cart.values()) {
    subtotal += p.price * qty;
    const li = document.createElement("li");
    li.className = "order-item";
    li.innerHTML = `
      <span class="name"></span>
      <span class="line-price"></span>
      <span class="variant"></span>
      <div class="qty">
        <button aria-label="Kurangi">&minus;</button>
        <span>${qty}</span>
        <button aria-label="Tambah">+</button>
      </div>`;
    li.querySelector(".name").textContent = p.name;
    li.querySelector(".line-price").textContent = rupiah(p.price * qty);
    li.querySelector(".variant").textContent = p.variant === "-" ? "" : p.variant;
    const [minus, plus] = li.querySelectorAll(".qty button");
    minus.onclick = () => changeQty(p.id, -1);
    plus.onclick = () => changeQty(p.id, +1);
    $list.appendChild(li);
  }
  const tax = Math.round(subtotal * TAX_RATE);
  $tax.textContent = rupiah(tax);
  $total.textContent = rupiah(subtotal + tax);
  $ok.disabled = cart.size === 0;
}

document.getElementById("btnClear").onclick = () => { cart.clear(); renderCart(); };

$ok.onclick = async () => {
  if (cart.size === 0) return;

  const items = [...cart.values()].map(({ product, qty }) => ({
    productId: product.id,
    quantity: qty,
  }));

  $ok.disabled = true;
  try {
    const res = await fetch(`${API_BASE}/receipts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        outlet: OUTLET,
        paymentMethod: "CASH",
        useLoyaltyCard: false,
        items,
      }),
    });
    if (!res.ok) {
      const msg = await res.text();
      throw new Error(`HTTP ${res.status}: ${msg}`);
    }
    const receipt = await res.json();
    alert(
      `Pesanan tersimpan.\nNo. Struk: ${receipt.receiptNumber}\nTotal: ${rupiah(receipt.total)}`
    );
    cart.clear();
    renderCart();
  } catch (err) {
    console.error(err);
    alert("Gagal menyimpan pesanan: " + err.message);
    $ok.disabled = false;
  }
};

// ---------- Mulai ----------
(async function init() {
  await loadProducts();
  renderFilters();
  renderGrid();
  renderCart();
})();
