"use strict";

const products = [
  { id: "linen-shirt", name: "The Linen Shirt", category: "Women", type: "Tops", price: 54, oldPrice: 68, rating: 4.9, reviews: 128, badge: "BESTSELLER", newest: 7, sales: 96, image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=800&q=85", description: "An easy, airy layer in breathable linen. Made for slow mornings, sunny afternoons, and everything in between." },
  { id: "everyday-knit", name: "Everyday Knit", category: "Women", type: "Tops", price: 62, rating: 4.8, reviews: 84, badge: "JUST IN", newest: 1, sales: 44, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=85", description: "Soft enough to live in, considered enough to take anywhere. A wardrobe staple with a lovely drape." },
  { id: "weekend-denim", name: "Weekend Denim", category: "Men", type: "Jeans", price: 78, rating: 4.7, reviews: 105, oldPrice: 92, badge: "−15%", newest: 5, sales: 88, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=85", description: "Your well-worn-in favorite, right from day one. Relaxed through the leg with an easy everyday fit." },
  { id: "soft-structure-jacket", name: "Soft Structure Jacket", category: "Men", type: "Jackets", price: 118, rating: 4.9, reviews: 67, badge: "BESTSELLER", newest: 6, sales: 91, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85", description: "A lightweight layer with just the right amount of structure. Looks as good over a tee as it does over a knit." },
  { id: "daylight-dress", name: "Daylight Dress", category: "Women", type: "Dresses", price: 86, rating: 4.8, reviews: 73, badge: "JUST IN", newest: 2, sales: 59, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85", description: "A flowing silhouette that moves with you. An effortless one-and-done look from the first warm day on." },
  { id: "little-explorer-set", name: "Little Explorer Set", category: "Kids", type: "Boys' clothing", price: 42, rating: 4.9, reviews: 42, badge: "LITTLE FAVORITE", newest: 4, sales: 78, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85", description: "An adventure-ready duo made for big imaginations and little explorers. Comfy, durable, and easy to wash." },
  { id: "coastline-tote", name: "Coastline Tote", category: "Women", type: "Handbags", price: 48, rating: 4.7, reviews: 92, oldPrice: 60, badge: "−20%", newest: 8, sales: 82, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85", description: "Room for the little extras and the whole day ahead. A carry-everywhere bag with a relaxed, natural feel." },
  { id: "easy-cotton-tee", name: "Easy Cotton Tee", category: "Men", type: "T-shirts", price: 32, rating: 4.8, reviews: 156, badge: "BESTSELLER", newest: 9, sales: 100, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85", description: "The tee you’ll want in every color. Cut from soft cotton with a relaxed shape that just feels right." },
  { id: "mini-sunhat", name: "Mini Sun Hat", category: "Kids", type: "Accessories", price: 26, rating: 4.6, reviews: 35, badge: "JUST IN", newest: 0, sales: 36, image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=85", description: "A little shade for all their sunny-day adventures. Lightweight, sweet, and ready to go wherever they do." },
  { id: "city-sneakers", name: "City Day Sneakers", category: "Women", type: "Shoes", price: 74, rating: 4.8, reviews: 51, badge: "NEW COLOR", newest: 3, sales: 62, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85", description: "A clean, comfortable sneaker that takes the long way home with you. Made to pair with pretty much everything." },
  { id: "soft-knit-dress", name: "Soft Knit Dress", category: "Kids", type: "Girls' clothing", price: 39, rating: 4.7, reviews: 29, oldPrice: 49, badge: "−20%", newest: 10, sales: 40, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85", description: "An extra-soft, twirl-friendly dress for little days out and big days in. Comfort comes first, always." },
  { id: "classic-overshirt", name: "Classic Overshirt", category: "Men", type: "Shirts", price: 68, rating: 4.9, reviews: 61, badge: "JUST IN", newest: 0, sales: 52, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85", description: "Half shirt, half light layer, all-day favorite. Button it up or throw it on; either way, you’re sorted." },
  { id: "baby-cloud-romper", name: "Cloud Soft Romper", category: "Kids", type: "Baby clothing", price: 28, rating: 4.9, reviews: 37, badge: "JUST IN", newest: 0, sales: 48, image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=85", description: "A little cloud of comfort for the tiniest people. Gentle against new skin and simple for busy mornings." },
  { id: "sandstone-abaya", name: "Sandstone Abaya", category: "Women", type: "Abayas", price: 98, rating: 4.8, reviews: 46, badge: "NEW ARRIVAL", newest: 0, sales: 40, image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=800&q=85", description: "A graceful, easy-flowing layer in a warm sandstone shade. Thoughtful details make it a piece you’ll treasure." },
  { id: "everyday-loafer", name: "Everyday Loafer", category: "Men", type: "Shoes", price: 88, rating: 4.7, reviews: 32, oldPrice: 110, badge: "−20%", newest: 11, sales: 33, image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=85", description: "An easy, polished shoe that doesn’t ask you to choose between looking good and feeling good." },
  { id: "little-step-sneakers", name: "Little Step Sneakers", category: "Kids", type: "Kids' shoes", price: 34, rating: 4.8, reviews: 25, badge: "JUST IN", newest: 0, sales: 31, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85", description: "Made for all the running, jumping, and just-one-more-lap moments. Easy to pull on, hard to wear out." },
  { id: "golden-hour-bag", name: "Golden Hour Bag", category: "Women", type: "Handbags", price: 72, rating: 4.8, reviews: 58, badge: "BESTSELLER", newest: 12, sales: 89, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85", description: "A little something special for everyday. Just-right size, thoughtful details, and a shade that goes with everything." },
  { id: "easy-tailored-trousers", name: "Easy Tailored Trousers", category: "Men", type: "Trousers", price: 84, rating: 4.8, reviews: 38, badge: "JUST IN", newest: 0, sales: 47, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=85", description: "A relaxed, refined trouser with room to move. The easy answer to days that call for a little polish." },
  { id: "everyday-sunglasses", name: "Everyday Sunglasses", category: "Women", type: "Accessories", price: 46, oldPrice: 66, rating: 4.7, reviews: 41, badge: "−30%", newest: 0, sales: 55, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85", description: "The finishing touch that goes with every sunny-day plan. A classic shape made for all the places you’re headed." }
];

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartSummary = document.getElementById("cartSummary");
const toast = document.getElementById("toast");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
let activeFilter = "All";
let query = "";
let toastTimeout;

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem("nashaad-fashion-cart") || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter(item => item && typeof item.id === "string" && products.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0);
  } catch (error) {
    console.warn("Could not read the saved shopping bag.", error);
    return [];
  }
}
let cart = loadCart();

function money(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}

function priceMarkup(product) {
  return `<span class="current-price">${money(product.price)}</span>${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span><span class="discount-label">${Math.round((1 - product.price / product.oldPrice) * 100)}% off</span>` : ""}`;
}

function filteredProducts() {
  let list = products.filter(product => {
    const categoryMatches = activeFilter === "All" || activeFilter === "New Arrivals"
      ? activeFilter === "All" || product.newest <= 4
      : product.category === activeFilter;
    const queryMatches = !query || `${product.name} ${product.category} ${product.type}`.toLowerCase().includes(query.toLowerCase());
    return categoryMatches && queryMatches;
  });
  switch (sortSelect.value) {
    case "newest": list = [...list].sort((a, b) => a.newest - b.newest); break;
    case "best-selling": list = [...list].sort((a, b) => b.sales - a.sales); break;
    case "price-low": list = [...list].sort((a, b) => a.price - b.price); break;
    case "price-high": list = [...list].sort((a, b) => b.price - a.price); break;
    default: break;
  }
  return list;
}

function productCard(product, index) {
  return `<article class="product-card" style="animation-delay:${Math.min(index * 35, 210)}ms">
    <div class="product-image-wrap">
      <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
      <span class="product-badge">${product.badge}</span>
      <div class="product-actions">
        <button class="add-button" type="button" data-add="${product.id}">Add to bag</button>
        <button class="details-button" type="button" data-details="${product.id}">View details</button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-topline"><h3 class="product-name">${product.name}</h3><span class="product-rating">★ ${product.rating} <span>(${product.reviews})</span></span></div>
      <p class="product-category">${product.category} · ${product.type}</p>
      <div class="price-line">${priceMarkup(product)}</div>
    </div>
  </article>`;
}

function renderProducts() {
  const list = filteredProducts();
  productGrid.innerHTML = list.map(productCard).join("");
  document.getElementById("emptyState").hidden = list.length > 0;
  document.getElementById("resultsMessage").textContent = query ? `${list.length} ${list.length === 1 ? "piece" : "pieces"} found` : "";
}

function persistCart() {
  try {
    localStorage.setItem("nashaad-fashion-cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save your shopping bag to this browser.", error);
    showToast("Your bag could not be saved on this device.");
  }
  renderCart();
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const item = cart.find(entry => entry.id === id);
  if (item) item.quantity += 1;
  else cart.push({ id, quantity: 1 });
  persistCart();
  showToast(`${product.name} added to your bag`);
}

function updateQuantity(id, amount) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  persistCart();
}

function renderCart() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => {
    const product = products.find(entry => entry.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
  cartCount.textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("cartSubtotal").textContent = money(subtotal);
  cartEmpty.hidden = count > 0;
  cartSummary.hidden = count === 0;
  cartItems.innerHTML = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return "";
    return `<article class="cart-item">
      <img src="${product.image}" alt="" loading="lazy">
      <div><h3>${product.name}</h3><p>${product.category} · ${product.type}</p><div class="quantity-control"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Decrease ${product.name} quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Increase ${product.name} quantity">+</button></div></div>
      <div><button class="remove-item" type="button" data-remove="${product.id}">Remove</button><p class="cart-item-price">${money(product.price * item.quantity)}</p></div>
    </article>`;
  }).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  document.getElementById("closeCart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2400);
}

function openProductDetails(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  document.getElementById("modalContent").innerHTML = `<div class="modal-product">
    <img src="${product.image}" alt="${product.name}">
    <div><p class="eyebrow">${product.category} · ${product.type}</p><h2 id="modalName">${product.name}</h2><p class="product-rating">★ ${product.rating} · ${product.reviews} reviews</p><div class="price-line">${priceMarkup(product)}</div><p class="modal-description">${product.description}</p><button class="button button-dark" type="button" data-add="${product.id}">Add to bag <span>↗</span></button></div>
  </div>`;
  document.getElementById("modalBackdrop").classList.add("open");
  document.body.classList.add("no-scroll");
  document.getElementById("closeModal").focus();
}

function closeProductDetails() {
  document.getElementById("modalBackdrop").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

document.querySelectorAll(".filter-chip").forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderProducts();
}));

document.querySelectorAll("[data-nav-category]").forEach(link => link.addEventListener("click", () => {
  activeFilter = link.dataset.navCategory;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === activeFilter));
  renderProducts();
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}));

document.querySelectorAll("[data-collection]").forEach(link => link.addEventListener("click", () => {
  activeFilter = link.dataset.collection;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === activeFilter));
  renderProducts();
}));

document.querySelector("[data-offer-filter]").addEventListener("click", () => {
  activeFilter = "All";
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "All"));
  renderProducts();
});

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const detailButton = event.target.closest("[data-details]");
  if (addButton) addToCart(addButton.dataset.add);
  if (detailButton) openProductDetails(detailButton.dataset.details);
});

document.getElementById("modalContent").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) {
    addToCart(button.dataset.add);
    closeProductDetails();
  }
});

cartItems.addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) updateQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
  if (removeButton) {
    cart = cart.filter(item => item.id !== removeButton.dataset.remove);
    persistCart();
  }
});

searchInput.addEventListener("input", () => {
  query = searchInput.value.trim();
  renderProducts();
});
sortSelect.addEventListener("change", renderProducts);
document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchPanel").classList.toggle("open");
  if (document.getElementById("searchPanel").classList.contains("open")) searchInput.focus();
});
document.getElementById("closeSearch").addEventListener("click", () => document.getElementById("searchPanel").classList.remove("open"));
document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("keepShopping").addEventListener("click", closeCart);
document.getElementById("continueShopping").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
document.getElementById("closeModal").addEventListener("click", closeProductDetails);
document.getElementById("modalBackdrop").addEventListener("click", event => {
  if (event.target.id === "modalBackdrop") closeProductDetails();
});
document.getElementById("checkoutButton").addEventListener("click", () => showToast("Checkout is coming soon. Your bag is saved right here."));
document.getElementById("menuToggle").addEventListener("click", event => {
  const button = event.currentTarget;
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  document.getElementById("mainNav").classList.toggle("open", open);
});
document.getElementById("showAllButton").addEventListener("click", event => {
  event.preventDefault();
  activeFilter = "All";
  query = "";
  searchInput.value = "";
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "All"));
  renderProducts();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeProductDetails();
    document.getElementById("searchPanel").classList.remove("open");
    document.getElementById("mainNav").classList.remove("open");
    document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
  }
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById("contactFeedback").textContent = "Thanks for your note! The contact form is ready to connect to a store inbox.";
  form.reset();
});
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById("newsletterFeedback").textContent = "You’re on the list. Thanks for being here!";
  form.reset();
});

document.getElementById("currentYear").textContent = new Date().getFullYear();
renderProducts();
renderCart();