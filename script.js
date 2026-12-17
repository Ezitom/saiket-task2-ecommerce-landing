(function () {
  "use strict";

  var FREE_DELIVERY_THRESHOLD = 50000;
  var DELIVERY_FEE = 2500;

  var ICONS = {
    Phones: '<rect x="7" y="2" width="10" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/>',
    Audio: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1"/><rect x="17" y="14" width="4" height="7" rx="1"/>',
    Wearables: '<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4"/><path d="M12 10v3l2 1"/>',
    Accessories: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M13 7l-3 5h4l-3 5"/>',
    Computing: '<rect x="4" y="5" width="16" height="11" rx="1"/><path d="M2 20h20"/>'
  };
  var TILES = { Phones: "tile-a", Audio: "tile-b", Wearables: "tile-c", Accessories: "tile-d", Computing: "tile-b" };
  var STAR_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  var EYE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';

  var PRODUCTS = [
    {
      id: 1,
      name: "Nova X5 Smartphone",
      cat: "Phones",
      price: 189000,
      rating: 4.8,
      reviews: 94,
      badge: "Popular",
      desc: "Bright 6.6-inch OLED screen, 50MP main camera, and a full-day 5000mAh battery with fast charging.",
      specs: ["128GB Storage", "6.6\" OLED 120Hz", "5000mAh Battery"]
    },
    {
      id: 2,
      name: "Pulse ANC Headphones",
      cat: "Audio",
      price: 45000,
      rating: 4.9,
      reviews: 142,
      badge: "Best Seller",
      desc: "Comfortable over-ear wireless headphones with hybrid active noise cancelling and crisp call mics.",
      specs: ["40h Battery", "Hybrid ANC", "USB-C Fast Charge"]
    },
    {
      id: 3,
      name: "Fit Band 7",
      cat: "Wearables",
      price: 28000,
      rating: 4.6,
      reviews: 61,
      badge: "",
      desc: "Lightweight daily fitness tracker with heart-rate monitoring, sleep insights, and 14-day battery.",
      specs: ["14-Day Battery", "5ATM Water Resistant", "AMOLED Display"]
    },
    {
      id: 4,
      name: "Boom Mini Speaker",
      cat: "Audio",
      price: 19500,
      rating: 4.7,
      reviews: 78,
      badge: "",
      desc: "Pocket-sized Bluetooth speaker engineered for punchy bass and outdoor durability.",
      specs: ["12h Playtime", "IP67 Dust/Waterproof", "Bluetooth 5.3"]
    },
    {
      id: 5,
      name: "Volt 20000mAh Power Bank",
      cat: "Accessories",
      price: 16500,
      rating: 4.8,
      reviews: 115,
      badge: "Top Rated",
      desc: "High-capacity power bank with dual USB-C and USB-A ports to recharge phones up to four times.",
      specs: ["20000mAh Capacity", "22.5W Fast Output", "Dual USB-C + USB-A"]
    },
    {
      id: 6,
      name: "Slate 14 Laptop",
      cat: "Computing",
      price: 420000,
      rating: 4.9,
      reviews: 39,
      badge: "New",
      desc: "Slim aluminum 14-inch laptop built for work, coding, and study with quiet all-day performance.",
      specs: ["16GB RAM", "512GB NVMe SSD", "14\" IPS Anti-Glare"]
    },
    {
      id: 7,
      name: "Orbit Smartwatch",
      cat: "Wearables",
      price: 62000,
      rating: 4.7,
      reviews: 53,
      badge: "",
      desc: "Classic round bezel smartwatch with Bluetooth calling, GPS tracking, and crisp always-on display.",
      specs: ["Built-in GPS", "Bluetooth Calls", "7-Day Battery"]
    },
    {
      id: 8,
      name: "Dash 65W Fast Charger",
      cat: "Accessories",
      price: 12500,
      rating: 4.8,
      reviews: 87,
      badge: "",
      desc: "Compact GaN wall adapter capable of charging laptops, tablets, and phones safely at full speed.",
      specs: ["65W GaN Tech", "Dual USB-C Ports", "Surge Protection"]
    }
  ];

  function $(id) { return document.getElementById(id); }
  function naira(n) { return "\u20A6" + n.toLocaleString("en-NG"); }
  function icon(cat) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[cat] + "</svg>";
  }
  function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }

  /* ---------- Theme ---------- */
  var root = document.documentElement;
  var themeBtn = $("themeToggle");
  if (!themeBtn.querySelector(".theme-icon")) {
    themeBtn.classList.add("theme-toggle");
    themeBtn.innerHTML =
      '<svg class="theme-icon icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' +
      '<svg class="theme-icon icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  }
  function applyTheme(t) {
    var label = t === "dark" ? "Switch to light mode" : "Switch to dark mode";
    root.setAttribute("data-theme", t);
    root.setAttribute("data-bs-theme", t);
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
    themeBtn.setAttribute("aria-pressed", String(t === "dark"));
  }
  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("shopTheme", next); } catch (e) {}
  });
  $("year").textContent = new Date().getFullYear();

  /* ---------- Cart state ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem("shopCart")) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (i) { return byId(i.id) && i.qty > 0; });

  function saveCart() { try { localStorage.setItem("shopCart", JSON.stringify(cart)); } catch (e) {} }

  function showCartView() {
    $("cartView").hidden = false;
    $("checkoutForm").hidden = true;
    $("deliveryMeter").hidden = false;
  }

  function addToCart(id) {
    var found = cart.filter(function (i) { return i.id === id; })[0];
    if (found) found.qty += 1; else cart.push({ id: id, qty: 1 });
    $("cartOrderSuccess").hidden = true;
    saveCart();
    renderCart();
    var badge = $("cartCount");
    badge.classList.remove("is-pop");
    void badge.offsetWidth;
    badge.classList.add("is-pop");
  }

  function changeQty(id, delta) {
    cart.forEach(function (i) { if (i.id === id) i.qty += delta; });
    cart = cart.filter(function (i) { return i.qty > 0; });
    saveCart();
    renderCart();
  }

  function calcCartTotals() {
    var subtotal = 0, count = 0;
    cart.forEach(function (item) {
      var p = byId(item.id);
      subtotal += p.price * item.qty;
      count += item.qty;
    });
    var delivery = (cart.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD) ? 0 : DELIVERY_FEE;
    return { subtotal: subtotal, delivery: delivery, total: subtotal + delivery, count: count };
  }

  function renderCart() {
    var list = $("cartItems");
    list.innerHTML = "";
    cart.forEach(function (item) {
      var p = byId(item.id);
      var li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML =
        "<h3>" + p.name + '</h3><span class="price">' + naira(p.price * item.qty) + "</span>" +
        '<div class="qty"><button type="button" data-act="dec" aria-label="Decrease quantity of ' + p.name + '">-</button>' +
        "<span>" + item.qty + '</span><button type="button" data-act="inc" aria-label="Increase quantity of ' + p.name + '">+</button></div>' +
        '<button type="button" class="remove-btn justify-self-end" data-act="rm">Remove</button>';
      li.setAttribute("data-id", p.id);
      list.appendChild(li);
    });

    var totals = calcCartTotals();
    $("cartCount").textContent = totals.count;
    $("cartSubtotal").textContent = naira(totals.subtotal);
    $("cartDelivery").textContent = cart.length === 0 ? naira(0) : (totals.delivery === 0 ? "Free" : naira(totals.delivery));
    $("cartTotal").textContent = naira(totals.total);
    $("checkoutTotal").textContent = naira(totals.total);

    var pct = Math.min(100, Math.round((totals.subtotal / FREE_DELIVERY_THRESHOLD) * 100));
    var fill = $("deliveryFill");
    fill.style.transform = "scaleX(" + (pct / 100) + ")";
    fill.classList.toggle("is-complete", totals.subtotal >= FREE_DELIVERY_THRESHOLD);
    $("deliveryTrack").setAttribute("aria-valuenow", String(pct));
    if (totals.subtotal >= FREE_DELIVERY_THRESHOLD) {
      $("deliveryText").textContent = "You unlocked free nationwide delivery!";
    } else {
      var remaining = FREE_DELIVERY_THRESHOLD - totals.subtotal;
      $("deliveryText").textContent = "Add " + naira(remaining) + " more for free delivery";
    }

    $("cartEmpty").hidden = cart.length > 0;
    $("clearCart").disabled = cart.length === 0;
    $("checkoutToggle").disabled = cart.length === 0;
    if (cart.length === 0 && !$("checkoutForm").hidden) showCartView();
  }

  $("cartItems").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-act]");
    if (!btn) return;
    var id = Number(btn.closest("li").getAttribute("data-id"));
    var act = btn.getAttribute("data-act");
    if (act === "inc") changeQty(id, 1);
    else if (act === "dec") changeQty(id, -1);
    else { cart = cart.filter(function (i) { return i.id !== id; }); saveCart(); renderCart(); }
  });

  $("clearCart").addEventListener("click", function () {
    cart = [];
    $("cartOrderSuccess").hidden = true;
    saveCart();
    renderCart();
  });

  /* ---------- Cart checkout ---------- */
  var coFields = {
    coName: function (v) {
      if (!v) return "Enter your full name.";
      if (v.length < 2) return "Enter at least 2 characters.";
      return "";
    },
    coPhone: function (v) {
      var digits = v.replace(/\D/g, "");
      if (!v) return "Enter your phone number.";
      if (digits.length < 7) return "Enter a valid phone number.";
      return "";
    },
    coAddress: function (v) {
      if (!v) return "Enter your delivery address and city.";
      if (v.length < 5) return "Please include street and city.";
      return "";
    }
  };

  function validateField(map, id) {
    var input = $(id), err = $(id + "Error");
    var msg = map[id](input.value.trim());
    err.textContent = msg;
    input.classList.toggle("is-invalid", msg !== "");
    input.classList.toggle("is-valid", msg === "");
    input.setAttribute("aria-invalid", msg !== "" ? "true" : "false");
    input.setAttribute("aria-describedby", id + "Error");
    return msg === "";
  }

  Object.keys(coFields).forEach(function (id) {
    $(id).addEventListener("blur", function () { validateField(coFields, id); });
    $(id).addEventListener("input", function () { if ($(id).classList.contains("is-invalid")) validateField(coFields, id); });
  });

  $("checkoutToggle").addEventListener("click", function () {
    if (cart.length === 0) return;
    $("cartOrderSuccess").hidden = true;
    $("cartView").hidden = true;
    $("deliveryMeter").hidden = true;
    $("checkoutForm").hidden = false;
    $("cartPanel").querySelector(".offcanvas-body").scrollTop = 0;
    $("coName").focus();
  });

  $("backToCart").addEventListener("click", showCartView);

  $("checkoutForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var first = null;
    Object.keys(coFields).forEach(function (id) { if (!validateField(coFields, id) && !first) first = $(id); });
    if (first) { first.focus(); return; }

    var name = $("coName").value.trim();
    var payment = $("coPayment").value;
    var ref = "VX-" + Math.floor(1000 + Math.random() * 9000);
    var totalStr = $("cartTotal").textContent;

    cart = [];
    saveCart();
    renderCart();
    showCartView();

    $("checkoutForm").reset();
    Object.keys(coFields).forEach(function (id) {
      $(id).classList.remove("is-valid", "is-invalid");
      $(id).removeAttribute("aria-invalid");
    });

    var msgBox = $("cartOrderSuccess");
    msgBox.textContent = "Order " + ref + " received for " + name + " (" + totalStr + ", " + payment + "). Our dispatch team will call shortly.";
    msgBox.hidden = false;
  });

  /* ---------- Products: search, filter, sort ---------- */
  var activeCat = "All";
  var searchQuery = "";
  var cats = ["All"].concat(PRODUCTS.map(function (p) { return p.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var filters = $("filters");

  cats.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter-btn";
    b.textContent = c;
    b.setAttribute("aria-pressed", String(c === activeCat));
    b.addEventListener("click", function () {
      activeCat = c;
      Array.prototype.forEach.call(filters.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      renderProducts();
    });
    filters.appendChild(b);
  });

  $("sort").addEventListener("change", renderProducts);

  var searchInput = $("searchInput");
  var clearSearch = $("clearSearch");
  searchInput.addEventListener("input", function () {
    searchQuery = searchInput.value.trim().toLowerCase();
    clearSearch.hidden = searchQuery === "";
    renderProducts();
  });
  clearSearch.addEventListener("click", function () {
    searchInput.value = "";
    searchQuery = "";
    clearSearch.hidden = true;
    searchInput.focus();
    renderProducts();
  });

  $("resetFilters").addEventListener("click", function () {
    activeCat = "All";
    searchQuery = "";
    searchInput.value = "";
    clearSearch.hidden = true;
    $("sort").value = "featured";
    Array.prototype.forEach.call(filters.children, function (x) {
      x.setAttribute("aria-pressed", String(x.textContent === "All"));
    });
    renderProducts();
  });

  function renderProducts() {
    var order = $("sort").value;
    var items = PRODUCTS.filter(function (p) {
      var catOk = activeCat === "All" || p.cat === activeCat;
      var queryOk = !searchQuery || p.name.toLowerCase().indexOf(searchQuery) !== -1 || p.cat.toLowerCase().indexOf(searchQuery) !== -1;
      return catOk && queryOk;
    });
    if (order === "rating") items.sort(function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; });
    if (order === "low") items.sort(function (a, b) { return a.price - b.price; });
    if (order === "high") items.sort(function (a, b) { return b.price - a.price; });

    var grid = $("productGrid");
    grid.innerHTML = "";
    $("emptyState").hidden = items.length > 0;

    items.forEach(function (p, idx) {
      var col = document.createElement("div");
      col.className = "col-12 col-sm-6 col-lg-3 product-col";
      col.style.setProperty("--i", idx);
      var badgeHtml = p.badge ? '<span class="product-badge">' + p.badge + "</span>" : "";
      col.innerHTML =
        '<article class="product"><div class="product-art ' + TILES[p.cat] + '">' + badgeHtml + icon(p.cat) + "</div>" +
        '<div class="product-body">' +
        '<div class="product-meta"><p class="product-cat">' + p.cat + "</p>" +
        '<span class="rating-pill" aria-label="Rated ' + p.rating + ' out of 5">' + STAR_SVG + p.rating + ' <span class="rating-count">(' + p.reviews + ")</span></span></div>" +
        '<h3 class="product-name">' + p.name + "</h3>" +
        '<p class="product-price">' + naira(p.price) + "</p>" +
        '<div class="product-actions">' +
        '<button type="button" class="btn btn-accent" data-add="' + p.id + '">Add to cart</button>' +
        '<button type="button" class="btn btn-ghost btn-qv" data-view="' + p.id + '" aria-label="Quick view ' + p.name + '" title="Quick view">' + EYE_SVG + "</button>" +
        "</div></div></article>";
      grid.appendChild(col);
    });
    $("results").textContent = "Showing " + items.length + (items.length === 1 ? " product" : " products") + (activeCat === "All" ? "" : " in " + activeCat);
  }

  function flashAdded(btn) {
    var old = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", old);
    btn.textContent = "Added";
    btn.classList.add("is-added");
    clearTimeout(btn._addedTimer);
    btn._addedTimer = setTimeout(function () {
      btn.textContent = old;
      btn.classList.remove("is-added");
    }, 900);
  }

  /* ---------- Quick View Modal ---------- */
  function openQuickView(id) {
    var p = byId(id);
    if (!p) return;
    $("qvCategory").textContent = p.cat;
    var art = $("qvArt");
    art.className = "qv-art " + TILES[p.cat];
    art.innerHTML = icon(p.cat);

    var badge = $("qvBadge");
    badge.textContent = p.badge || "";
    badge.hidden = !p.badge;

    $("qvRating").innerHTML = STAR_SVG + p.rating + ' <span class="rating-count">(' + p.reviews + " reviews)</span>";
    $("qvTitle").textContent = p.name;
    $("qvPrice").textContent = naira(p.price);
    $("qvDesc").textContent = p.desc;

    var specs = $("qvSpecs");
    specs.innerHTML = "";
    p.specs.forEach(function (s) {
      var li = document.createElement("li");
      li.textContent = s;
      specs.appendChild(li);
    });

    $("qvAdd").setAttribute("data-id", String(p.id));
    if (window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance($("quickViewModal")).show();
    }
  }

  $("qvAdd").addEventListener("click", function () {
    var btn = $("qvAdd");
    var id = Number(btn.getAttribute("data-id"));
    if (!id) return;
    addToCart(id);
    flashAdded(btn);
  });

  $("productGrid").addEventListener("click", function (e) {
    var addBtn = e.target.closest("button[data-add]");
    if (addBtn) {
      addToCart(Number(addBtn.getAttribute("data-add")));
      flashAdded(addBtn);
      return;
    }
    var viewBtn = e.target.closest("button[data-view]");
    if (viewBtn) {
      openQuickView(Number(viewBtn.getAttribute("data-view")));
    }
  });

  /* ---------- Featured card ---------- */
  var featured = byId(2);
  $("featureArt").innerHTML = icon(featured.cat);
  $("featureAdd").addEventListener("click", function () {
    addToCart(featured.id);
    flashAdded($("featureAdd"));
  });
  $("featureView").addEventListener("click", function () {
    openQuickView(featured.id);
  });

  /* ---------- Newsletter validation ---------- */
  var form = $("newsletterForm");
  var status = $("nlStatus");
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var fields = {
    nlName: function (v) {
      if (!v) return "Enter your first name.";
      if (v.length < 2) return "Your name needs at least 2 characters.";
      return "";
    },
    nlEmail: function (v) {
      if (!v) return "Enter your email address.";
      if (!emailPattern.test(v)) return "Enter a valid email, for example name@example.com.";
      return "";
    }
  };

  Object.keys(fields).forEach(function (id) {
    $(id).addEventListener("blur", function () { validateField(fields, id); });
    $(id).addEventListener("input", function () { if ($(id).classList.contains("is-invalid")) validateField(fields, id); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";
    var first = null;
    Object.keys(fields).forEach(function (id) { if (!validateField(fields, id) && !first) first = $(id); });
    if (first) { first.focus(); status.textContent = "Fix the highlighted fields."; return; }
    var name = $("nlName").value.trim();
    status.textContent = "Thanks, " + name + ". You are subscribed.";
    form.reset();
    Object.keys(fields).forEach(function (id) { $(id).classList.remove("is-valid", "is-invalid"); $(id).removeAttribute("aria-invalid"); });
  });

  /* ---------- Scroll reveal ---------- */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var revealTargets = document.querySelectorAll(".perk, .deal-block");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

    Array.prototype.forEach.call(revealTargets, function (el, idx) {
      el.classList.add("js-reveal");
      el.style.setProperty("--reveal-delay", (idx % 4) * 70 + "ms");
      io.observe(el);
    });
  }

  renderProducts();
  renderCart();
})();
