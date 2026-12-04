(() => {
  const BASE = 12000;
  const WA = "6281234567890"; // ganti dengan nomor WhatsApp kedai (format 62...)
  const levels = ["Tidak pedas", "Sedang", "Pedas", "Pedas banget", "Neraka", "Ampun"];
  const toppings = [
    { id: "ceker", name: "Ceker", price: 5000 },
    { id: "bakso", name: "Bakso", price: 4000 },
    { id: "sosis", name: "Sosis", price: 3000 },
    { id: "telur", name: "Telur", price: 3000 },
    { id: "mie", name: "Mie", price: 2000 },
    { id: "makaroni", name: "Makaroni", price: 2000 },
    { id: "sawi", name: "Sawi", price: 2000 },
    { id: "dimsum", name: "Dimsum", price: 5000 },
  ];
  const packages = [
    { name: "Original", desc: "Kerupuk, kencur, cabai. Sederhana dan juara.", level: 2, tops: [] },
    { name: "Jeletot", desc: "Level neraka dengan sosis dan makaroni.", level: 4, tops: ["sosis", "makaroni"] },
    { name: "Komplit", desc: "Ceker, bakso, telur, dan mie.", level: 2, tops: ["ceker", "bakso", "telur", "mie"] },
    { name: "Anak sekolah", desc: "Tidak pedas, telur dan sosis.", level: 0, tops: ["telur", "sosis"] },
  ];

  const $ = (s) => document.querySelector(s);
  const rp = (n) => "Rp" + n.toLocaleString("id-ID");
  const level = $("#level"), qtyEl = $("#qty");
  let qty = 1;

  // topping chips
  $("#toppings").innerHTML = toppings.map((t) =>
    `<label><input type="checkbox" value="${t.id}"><span>${t.name}<small>+${t.price / 1000}rb</small></span></label>`
  ).join("");

  // package cards
  $("#cards").innerHTML = packages.map((p, i) => {
    const price = BASE + p.tops.reduce((s, id) => s + toppings.find((t) => t.id === id).price, 0);
    return `<button class="card" data-i="${i}" type="button"><h3>${p.name}</h3><p>${p.desc}</p><b>${rp(price)}</b></button>`;
  }).join("");

  function selected() {
    return [...document.querySelectorAll("#toppings input:checked")].map((c) => toppings.find((t) => t.id === c.value));
  }

  function update() {
    const lv = +level.value, tops = selected();
    $("#levelName").textContent = levels[lv];
    $("#flames").textContent = lv === 0 ? "🥛" : "🌶️".repeat(lv);
    const unit = BASE + tops.reduce((s, t) => s + t.price, 0);
    const total = unit * qty;
    qtyEl.textContent = qty;
    $("#summary").innerHTML =
      `<li><span>Seblak kerupuk</span><span>${rp(BASE)}</span></li>` +
      `<li><span>Level: ${levels[lv]}</span><span></span></li>` +
      tops.map((t) => `<li><span>${t.name}</span><span>+${rp(t.price)}</span></li>`).join("") +
      `<li><span>Porsi</span><span>× ${qty}</span></li>`;
    $("#total").textContent = rp(total);
    const msg = `Halo, saya mau pesan seblak:\n- Level pedas: ${levels[lv]}\n- Topping: ${tops.length ? tops.map((t) => t.name).join(", ") : "tanpa tambahan"}\n- Jumlah: ${qty} porsi\n- Total: ${rp(total)}`;
    $("#order").href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  }

  level.addEventListener("input", update);
  $("#toppings").addEventListener("change", update);
  $("#plus").onclick = () => { qty = Math.min(qty + 1, 20); update(); };
  $("#minus").onclick = () => { qty = Math.max(qty - 1, 1); update(); };
  $("#cards").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const p = packages[card.dataset.i];
    level.value = p.level;
    document.querySelectorAll("#toppings input").forEach((c) => (c.checked = p.tops.includes(c.value)));
    update();
    $("#racik").scrollIntoView({ behavior: "smooth" });
  });

  // jam buka
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const hours = ["10.00–22.00", "11.00–21.00", "11.00–21.00", "11.00–21.00", "11.00–21.00", "11.00–23.00", "10.00–23.00"];
  const today = new Date().getDay();
  $("#hours").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((i) =>
    `<tr class="${i === today ? "today" : ""}"><td>${days[i]}</td><td>${hours[i]}</td></tr>`
  ).join("");

  update();
})();