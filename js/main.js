const PRODUCTS = [
  {
    id: 1,
    name: "Chocolate Croissant",
    category: "pastries",
    price: 5.5,
    image: "./images/Chocolate Croissant.avif",
  },

  {
    id: 2,
    name: "Basque Cheesecake",
    category: "cakes",
    price: 6.8,
    image: "./images/Basque Cheesecake.avif",
  },
  {
    id: 3,
    name: "Cinnamon Roll",
    category: "pastries",
    price: 4.2,
    image: "./images/Cinnamon Roll.avif",
  },
  {
    id: 4,
    name: "Pain au Chocolat",
    category: "pastries",
    price: 5.2,
    image: "./images/Pain au Chocolat.avif",
  },
  {
    id: 5,
    name: "Berry Danish",
    category: "pastries",
    price: 4.8,
    image: "./images/Berry Danish.avif",
  },
  {
    id: 6,
    name: "Butter Brioche",
    category: "pastries",
    price: 4.5,
    image: "./images/Butter Brioche.avif",
  },

  {
    id: 7,
    name: "Pistachio Cookie",
    category: "cookies",
    price: 3.2,
    image: "./images/Pistachio Cookie1.avif",
  },
  {
    id: 8,
    name: "Double Chocolate Cookie",
    category: "cookies",
    price: 3.2,
    image: "./images/Double Chocolate Cookie.avif",
  },
  {
    id: 9,
    name: "Sea Salt Cookie",
    category: "cookies",
    price: 3.0,
    image: "./images/Sea Salt Cookie.avif",
  },
  {
    id: 10,
    name: "Oatmeal Raisin Cookie",
    category: "cookies",
    price: 2.9,
    image: "./images/Oatmeal Raisin Cookie.avif",
  },
  {
    id: 11,
    name: "White Chocolate Cookie",
    category: "cookies",
    price: 3.4,
    image: "./images/White Chocolate Cookie.avif",
  },
  {
    id: 12,
    name: "Red Velvet Cookie",
    category: "cookies",
    price: 3.4,
    image: "./images/Red Velvet Cookieavif.avif",
  },

  {
    id: 13,
    name: "Almond Croissant",
    category: "pastries",
    price: 5.5,
    image: "./images/Almond Croissant.jpg",
  },
  {
    id: 14,
    name: "Chocolate Fudge Cake",
    category: "cakes",
    price: 7.2,
    image: "./images/Chocolate Fudge Cake.avif",
  },
  {
    id: 15,
    name: "Strawberry Shortcake",
    category: "cakes",
    price: 6.5,
    image: "./images/Strawberry Shortcake.avif",
  },
  {
    id: 16,
    name: "Lemon Olive Oil Cake",
    category: "cakes",
    price: 6.2,
    image: "./images/Lemon Olive Oil Cake.avif",
  },
  {
    id: 17,
    name: "Chocolate Layer Cake",
    category: "cakes",
    price: 7.5,
    image: "./images/Chocolate Layer Cake.avif",
  },
  {
    id: 18,
    name: "Vanilla Celebration Cake",
    category: "cakes",
    price: 8.0,
    image: "./images/Vanilla Celebration Cake.avif",
  },

  {
    id: 19,
    name: "Sourdough Bread",
    category: "bread",
    price: 5.0,
    image: "./images/Sourdough Bread.avif",
  },
  {
    id: 20,
    name: "Country Loaf",
    category: "bread",
    price: 5.5,
    image: "./images/Country Loaf.avif",
  },
  {
    id: 21,
    name: "Seeded Rye",
    category: "bread",
    price: 5.8,
    image: "./images/Seeded Rye.jpg",
  },
  {
    id: 22,
    name: "Milk Bread",
    category: "bread",
    price: 4.6,
    image: "./images/Milk Bread.avif",
  },
  {
    id: 23,
    name: "Baguette",
    category: "bread",
    price: 3.8,
    image: "./images/Baguette.avif",
  },
  {
    id: 24,
    name: "Walnut Sourdough",
    category: "bread",
    price: 6.2,
    image: "./images/Walnut Sourdough.avif",
  },

  {
    id: 25,
    name: "Iced Vanilla Latte",
    category: "drinks",
    price: 4.3,
    image: "./images/Iced Vanilla Latte.avif",
  },
  {
    id: 26,
    name: "Flat White",
    category: "drinks",
    price: 4.0,
    image: "./images/Flat White.avif",
  },
  {
    id: 27,
    name: "Honey Cinnamon Latte",
    category: "drinks",
    price: 4.8,
    image: "./images/Honey Cinnamon Latte.avif",
  },
  {
    id: 28,
    name: "Cold Brew",
    category: "drinks",
    price: 4.2,
    image: "./images/Cold Brew.avif",
  },
  {
    id: 29,
    name: "Mocha",
    category: "drinks",
    price: 4.6,
    image: "./images/Mocha.avif",
  },
  {
    id: 30,
    name: "Matcha Latte",
    category: "drinks",
    price: 4.9,
    image: "./images/Matcha Latte.avif",
  },

  {
    id: 31,
    name: "Morning Box",
    category: "gift boxes",
    price: 25,
    image: "./images/Lemon Olive Oil Cake.avif",
  },
  {
    id: 32,
    name: "Croissant Duo",
    category: "gift boxes",
    price: 18,
    image: "./images/Croissant Duo.avif",
  },
  {
    id: 33,
    name: "Coffee & Cookie Box",
    category: "gift boxes",
    price: 22,
    image: "./images/Coffee & Cookie Box.jpg",
  },
  {
    id: 34,
    name: "Weekend Brunch Box",
    category: "gift boxes",
    price: 32,
    image: "./images/Weekend Brunch Box.avif",
  },
  {
    id: 35,
    name: "Sweet Celebration Box",
    category: "gift boxes",
    price: 35,
    image: "./images/Sweet Celebration Box.avif",
  },
  {
    id: 36,
    name: "CRUMB Tasting Box",
    category: "gift boxes",
    price: 29,
    image: "./images/CRUMB Tasting Box.avif",
  },
];

let cart = JSON.parse(localStorage.getItem("crumbCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("crumbWishlist") || "[]");
let activeCategory = "all";
const $ = (s) => document.querySelector(s);
const money = (n) => `$${n.toFixed(2)}`;
function save() {
  localStorage.setItem("crumbCart", JSON.stringify(cart));
  localStorage.setItem("crumbWishlist", JSON.stringify(wishlist));
}
function countCart() {
  return cart.reduce((a, x) => a + x.qty, 0);
}
function updateCounters() {
  $("#cart-count").textContent = countCart();
  $("#wishlist-count").textContent = wishlist.length;
}
function productMarkup(p) {
  return `<article class="product-card"><div class="product-image-wrap"><img src="${p.image}" alt="${p.name}" loading="lazy"><button class="heart ${wishlist.includes(p.id) ? "liked" : ""}" data-wish="${p.id}" aria-label="Save ${p.name}">${wishlist.includes(p.id) ? "♥" : "♡"}</button></div><div class="product-info"><div><h3>${p.name}</h3><small>${p.category}</small></div><div class="product-bottom"><strong>${money(p.price)}</strong><button class="round-add" data-add="${p.id}" aria-label="Add ${p.name} to basket">+</button></div></div></article>`;
}
function renderProducts() {
  const q = ($("#search-input")?.value || "").trim().toLowerCase();
  const list = PRODUCTS.filter(
    (p) =>
      (activeCategory === "all" || p.category === activeCategory) &&
      (!q || p.name.toLowerCase().includes(q) || p.category.includes(q)),
  );
  $("#products-container").innerHTML = list.map(productMarkup).join("");
  $("#empty-products").hidden = !!list.length;
}
function renderWishlist() {
  const el = $("#wishlist-container");
  if (!el) return;
  const list = PRODUCTS.filter((p) => wishlist.includes(p.id));
  el.innerHTML = list.map(productMarkup).join("");
  $("#empty-wishlist").hidden = !!list.length;
}
function renderMiniCart() {
  const el = $("#mini-cart-items");
  if (!cart.length) {
    el.innerHTML =
      '<div class="empty-cart"><span>🥐</span><p>Your basket is empty.</p><small>Add something delicious.</small></div>';
  } else
    el.innerHTML = cart
      .map((x) => {
        const p = PRODUCTS.find((i) => i.id === x.id);
        return `<div class="mini-item"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${money(p.price)}</small><div class="qty"><button data-dec="${p.id}">−</button><span>${x.qty}</span><button data-inc="${p.id}">+</button></div></div><b>${money(p.price * x.qty)}</b></div>`;
      })
      .join("");
  $("#mini-cart-total").textContent = money(
    cart.reduce(
      (a, x) => a + x.qty * (PRODUCTS.find((p) => p.id === x.id)?.price || 0),
      0,
    ),
  );
}
function add(id) {
  const found = cart.find((x) => x.id === id);
  found ? found.qty++ : cart.push({ id, qty: 1 });
  save();
  updateCounters();
  renderMiniCart();
}
function toggleWish(id) {
  wishlist.includes(id)
    ? (wishlist = wishlist.filter((x) => x !== id))
    : wishlist.push(id);
  save();
  updateCounters();
  renderProducts();
  renderWishlist();
}
function openCart() {
  $("#cart-sidebar").classList.add("open");
  $("#overlay").classList.add("show");
}
function closeCart() {
  $("#cart-sidebar").classList.remove("open");
  $("#overlay").classList.remove("show");
}
function logout() {
  localStorage.removeItem("crumbUser");
  location.href = "./index.html";
}

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) return add(+addBtn.dataset.add);
  const quick = e.target.closest("[data-quick-add]");
  if (quick) return add(1);
  const wish = e.target.closest("[data-wish]");
  if (wish) return toggleWish(+wish.dataset.wish);
  const inc = e.target.closest("[data-inc]");
  if (inc) {
    const x = cart.find((i) => i.id === +inc.dataset.inc);
    if (x) x.qty++;
    save();
    updateCounters();
    renderMiniCart();
    return;
  }
  const dec = e.target.closest("[data-dec]");
  if (dec) {
    const x = cart.find((i) => i.id === +dec.dataset.dec);
    if (x) {
      x.qty--;
      if (x.qty <= 0) cart = cart.filter((i) => i.id !== x.id);
    }
    save();
    updateCounters();
    renderMiniCart();
    return;
  }
  const filter = e.target.closest("[data-category]");
  if (filter) {
    activeCategory = filter.dataset.category;
    document
      .querySelectorAll(".filter")
      .forEach((b) => b.classList.toggle("active", b === filter));
    renderProducts();
  }
});
$("#search-input")?.addEventListener("input", renderProducts);
$("#search-button")?.addEventListener("click", renderProducts);
$("#cart-button")?.addEventListener("click", openCart);
$("#close-cart")?.addEventListener("click", closeCart);
$("#overlay")?.addEventListener("click", closeCart);
$("#wishlist-button")?.addEventListener("click", () => {
  const section = $("#wishlist-page");
  if (section) section.scrollIntoView({ behavior: "smooth" });
});
$("#search-toggle")?.addEventListener("click", () => {
  document.querySelector("#search-input")?.focus();
  document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
});
$("#menu-button")?.addEventListener("click", () =>
  $("#mobile-menu").classList.add("open"),
);
$("#close-menu")?.addEventListener("click", () =>
  $("#mobile-menu").classList.remove("open"),
);
document
  .querySelectorAll(".mobile-menu a")
  .forEach((a) =>
    a.addEventListener("click", () =>
      $("#mobile-menu").classList.remove("open"),
    ),
  );

function syncAuth() {
  const user = localStorage.getItem("crumbUser");
  const area = $("#auth-area"),
    link = $("#auth-link"),
    register = $("#register-link"),
    mobile = $("#mobile-auth-link"),
    mobileRegister = $("#mobile-register-link");
  if (user) {
    area.innerHTML = `<span class="hello-user">HELLO, ${user.split(" ")[0].toUpperCase()}</span><button class="logout-button" id="logout-button">LOGOUT</button>`;
    mobile.textContent = "LOGOUT";
    mobile.href = "#";
    mobile.onclick = (e) => {
      e.preventDefault();
      logout();
    };
    if (mobileRegister) mobileRegister.style.display = "none";
    $("#logout-button").addEventListener("click", logout);
  } else {
    if (link) {
      link.textContent = "LOGIN";
      link.href = "./login.html";
    }
    if (register) {
      register.style.display = "inline-flex";
    }
    if (mobile) {
      mobile.textContent = "LOGIN";
      mobile.href = "./login.html";
    }
    if (mobileRegister) mobileRegister.style.display = "block";
  }
}
syncAuth();
updateCounters();
renderProducts();
renderWishlist();
renderMiniCart();
