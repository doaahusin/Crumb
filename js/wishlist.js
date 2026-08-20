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
    price: 3,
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
    price: 8,
    image: "./images/Vanilla Celebration Cake.avif",
  },
  {
    id: 19,
    name: "Sourdough Bread",
    category: "bread",
    price: 5,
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
    price: 4,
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
const wishlist = JSON.parse(localStorage.getItem("crumbWishlist") || "[]");
const cart = JSON.parse(localStorage.getItem("crumbCart") || "[]");
const money = (n) => `$${n.toFixed(2)}`;
const list = PRODUCTS.filter((p) => wishlist.includes(p.id));
const container = document.querySelector("#wishlist-container");
container.innerHTML = list
  .map(
    (p) =>
      `<article class="product-card"><div class="product-image-wrap"><img src="${p.image}" alt="${p.name}"><button class="heart liked" data-remove="${p.id}">♥</button></div><div class="product-info"><h3>${p.name}</h3><small>${p.category}</small><div class="product-bottom"><strong>${money(p.price)}</strong><button class="round-add" data-add="${p.id}">+</button></div></div></article>`,
  )
  .join("");
document.querySelector("#empty-wishlist").hidden = !!list.length;
document.addEventListener("click", (e) => {
  const r = e.target.closest("[data-remove]");
  if (r) {
    const id = +r.dataset.remove;
    const w = JSON.parse(localStorage.getItem("crumbWishlist") || "[]").filter(
      (x) => x !== id,
    );
    localStorage.setItem("crumbWishlist", JSON.stringify(w));
    location.reload();
  }
  const a = e.target.closest("[data-add]");
  if (a) {
    const id = +a.dataset.add;
    const c = JSON.parse(localStorage.getItem("crumbCart") || "[]");
    const found = c.find((x) => x.id === id);
    found ? found.qty++ : c.push({ id, qty: 1 });
    localStorage.setItem("crumbCart", JSON.stringify(c));
  }
});
