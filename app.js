// Edit this catalog to add, update, or remove the sample products.
const products = [
  { id: "sweatpant-stone", name: "Everyday Sweatpant", category: "Sweatpants", price: 42500, image: "photo-1552902865-b72c031ac5ea", label: "Bestseller", description: "An easy, relaxed fit in soft cotton-rich fleece. Your off-duty uniform, thoughtfully considered.", color: "Stone" },
  { id: "sweatshirt-oat", name: "The Essential Sweatshirt", category: "Sweatshirts", price: 48000, image: "photo-1578681994506-b8f463449011", label: "", description: "A soft, mid-weight layer with a relaxed shape and a brushed interior. Made for everyday living.", color: "Oat" },
  { id: "tee-ivory", name: "The Perfect Tee", category: "Plain T-shirts", price: 18500, image: "photo-1521572163474-6864f9cf17ab", label: "Everyday essential", description: "The one you reach for first. A considered cut in breathable cotton, finished with a clean neckline.", color: "Ivory" },
  { id: "signature-tee", name: "BG Signature Tee", category: "BG Logo T-shirts", price: 24000, image: "photo-1503342217505-b0a15ec3261c", label: "BG signature", description: "Our signature cotton tee, finished with an original, subtly embroidered BG chest mark.", color: "White" },
  { id: "casual-tee", name: "Weekend Cotton Tee", category: "Casual T-shirts", price: 22000, image: "photo-1529139574466-a303027c1d8b", label: "", description: "A slightly roomier everyday tee with a soft hand feel and an easy, considered drape.", color: "Charcoal" },
  { id: "polo-sand", name: "The Modern Polo", category: "Polo shirts", price: 35000, image: "photo-1625910513413-5fc45e5ea3c2", label: "New arrival", description: "A refined take on a classic. Soft piqué cotton, clean lines, and just the right amount of structure.", color: "Sand" },
  { id: "shirt-blue", name: "Easy Linen Shirt", category: "Casual shirts", price: 52000, image: "photo-1598033129183-c4f50c736f10", label: "", description: "Light, breathable, and ready for anywhere. An effortless linen blend with a relaxed silhouette.", color: "Soft Blue" },
  { id: "trouser", name: "Straight-Leg Trouser", category: "Jeans and trousers", price: 56000, image: "photo-1473966968600-fa801b869a1a", label: "", description: "A clean straight leg and considered details make this an easy foundation for every outfit.", color: "Deep Indigo" },
  { id: "jeans", name: "Everyday Denim", category: "Jeans and trousers", price: 62000, image: "photo-1542272604-787c3835535d", label: "Bestseller", description: "Dependable denim with a comfortable straight fit, designed to get better with every wear.", color: "Classic Blue" },
  { id: "cap", name: "The BG Weekend Cap", category: "Fashion accessories", price: 16000, image: "photo-1588850561407-ed78c282e89b", label: "", description: "A low-profile cotton cap, finished with an understated original BG embroidered mark.", color: "Khaki" },
  { id: "logo-tee-black", name: "BG Signature Tee — Black", category: "BG Logo T-shirts", price: 24000, image: "photo-1523381210434-271e8be1f52b", label: "BG signature", description: "Our signature cotton tee in deep charcoal, finished with a subtle tonal BG chest mark.", color: "Charcoal" },
  { id: "sweatpant-black", name: "Everyday Sweatpant — Black", category: "Sweatpants", price: 42500, image: "photo-1552902865-b72c031ac5ea", label: "", description: "The everyday fleece sweatpant in versatile charcoal. Soft, easy, and ready to be lived in.", color: "Charcoal" }
];

const categories = ["All pieces", "Sweatpants", "Sweatshirts", "Plain T-shirts", "BG Logo T-shirts", "Casual T-shirts", "Polo shirts", "Casual shirts", "Jeans and trousers", "Fashion accessories"];
const formatPrice = (amount) => `₦${amount.toLocaleString("en-NG")}`;
const imageUrl = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
const productGrid = document.querySelector("#products");
const cartDrawer = document.querySelector("#cart-drawer");
const overlay = document.querySelector("#overlay");
const productDialog = document.querySelector("#product-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
let selectedCategory = "All pieces";
let selectedSize = "M";
let cart = loadCart();

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("bg-clothing-cart") || "[]");
    return Array.isArray(saved) ? saved.filter((item) => products.some((product) => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("bg-clothing-cart", JSON.stringify(cart));
  renderCart();
}

function renderCategories() {
  document.querySelector("#category-list").innerHTML = categories.map((category) =>
    `<button class="category-button${selectedCategory === category ? " active" : ""}" type="button" data-category="${category}">${category}</button>`
  ).join("");
}

function renderProducts() {
  const visibleProducts = selectedCategory === "All pieces" ? products : products.filter((product) => product.category === selectedCategory);
  productGrid.innerHTML = visibleProducts.length ? visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap" data-product="${product.id}" tabindex="0" role="button" aria-label="View ${product.name}">
        <img class="product-image" src="${imageUrl(product.image)}" alt="${product.name} in ${product.color}" loading="lazy">
        ${product.label ? `<span class="product-label">${product.label}</span>` : ""}
        <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag">Quick add +</button>
      </div>
      <div class="product-meta">
        <button class="product-details-trigger" type="button" data-product="${product.id}">
          <h3 class="product-name">${product.name}</h3><p class="product-price">${formatPrice(product.price)}</p>
        </button>
        <span class="product-arrow" aria-hidden="true">↗</span>
      </div>
    </article>
  `).join("") : `<p class="no-products">There are no pieces in this category just yet.</p>`;
}

function cartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function renderCart() {
  const quantity = cartQuantity();
  document.querySelector("#cart-count").textContent = quantity;
  document.querySelector("#drawer-count").textContent = `(${quantity})`;
  const items = cart.map((item) => ({ ...products.find((product) => product.id === item.id), size: item.size, quantity: item.quantity }));
  document.querySelector("#cart-items").innerHTML = items.map((item) => `
    <article class="cart-item">
      <img src="${imageUrl(item.image, 180)}" alt="">
      <div><h3>${item.name}</h3><p>${item.color}${item.size ? ` · Size ${item.size}` : ""}</p>
        <div class="quantity-control"><button type="button" data-quantity="${item.id}:${item.size}" data-change="-1" aria-label="Remove one ${item.name}">−</button><span>${item.quantity}</span><button type="button" data-quantity="${item.id}:${item.size}" data-change="1" aria-label="Add one ${item.name}">+</button></div>
        <button class="remove-item" type="button" data-remove="${item.id}:${item.size}">Remove</button>
      </div><span class="cart-item-price">${formatPrice(item.price * item.quantity)}</span>
    </article>
  `).join("");
  document.querySelector("#cart-empty").hidden = items.length > 0;
  document.querySelector("#cart-footer").hidden = items.length === 0;
  document.querySelector("#cart-subtotal").textContent = formatPrice(items.reduce((sum, item) => sum + item.price * item.quantity, 0));
}

function addToCart(id, size = "M") {
  const existing = cart.find((item) => item.id === id && item.size === size);
  if (existing) existing.quantity += 1;
  else cart.push({ id, size, quantity: 1 });
  saveCart();
}

function showProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  selectedSize = "M";
  document.querySelector("#product-detail").innerHTML = `
    <div class="product-detail-layout">
      <img src="${imageUrl(product.image, 1000)}" alt="${product.name} in ${product.color}">
      <div class="product-detail-copy">
        <p class="eyebrow">${product.category.toUpperCase()}</p>
        <h2>${product.name}</h2><p class="detail-price">${formatPrice(product.price)}</p>
        <p class="detail-description">${product.description}</p>
        <p class="detail-description">Color: ${product.color}</p>
        <span class="detail-label">Select a size</span>
        <div class="size-options" role="group" aria-label="Select a size">${["S", "M", "L", "XL"].map((size) => `<button class="size-option${size === selectedSize ? " selected" : ""}" type="button" data-size="${size}" aria-pressed="${size === selectedSize}">${size}</button>`).join("")}</div>
        <button class="button button-dark detail-add" type="button" data-detail-add="${product.id}">Add to bag — ${formatPrice(product.price)} <span aria-hidden="true">↗</span></button>
      </div>
    </div>`;
  productDialog.showModal();
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
  document.body.classList.remove("no-scroll");
}

document.querySelector("#category-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderCategories();
  renderProducts();
});

document.querySelector("#products").addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    event.stopPropagation();
    addToCart(addButton.dataset.add);
    addButton.textContent = "Added to bag ✓";
    window.setTimeout(() => { addButton.textContent = "Quick add +"; }, 1200);
    return;
  }
  const card = event.target.closest("[data-product]");
  if (card) showProduct(card.dataset.product);
});

document.querySelector("#products").addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-product]")) {
    event.preventDefault();
    showProduct(event.target.dataset.product);
  }
});

document.querySelector("#product-detail").addEventListener("click", (event) => {
  const sizeButton = event.target.closest("[data-size]");
  if (sizeButton) {
    selectedSize = sizeButton.dataset.size;
    document.querySelectorAll(".size-option").forEach((button) => {
      button.classList.toggle("selected", button.dataset.size === selectedSize);
      button.setAttribute("aria-pressed", String(button.dataset.size === selectedSize));
    });
  }
  const addButton = event.target.closest("[data-detail-add]");
  if (addButton) {
    addToCart(addButton.dataset.detailAdd, selectedSize);
    productDialog.close();
    openCart();
  }
});

document.querySelector("#cart-items").addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    const [id, size] = removeButton.dataset.remove.split(":");
    cart = cart.filter((item) => item.id !== id || item.size !== size);
  }
  if (quantityButton) {
    const [id, size] = quantityButton.dataset.quantity.split(":");
    const item = cart.find((entry) => entry.id === id && entry.size === size);
    if (item) item.quantity += Number(quantityButton.dataset.change);
    cart = cart.filter((item) => item.quantity > 0);
  }
  if (removeButton || quantityButton) saveCart();
});

document.querySelector("#open-cart").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
document.querySelector("#continue-shopping").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.querySelector("#close-product").addEventListener("click", () => productDialog.close());
document.querySelector("#close-checkout").addEventListener("click", () => checkoutDialog.close());
document.querySelector("#checkout-button").addEventListener("click", () => {
  const summary = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `${item.quantity} × ${product.name}${item.size ? ` (Size ${item.size})` : ""}`;
  }).join(", ");
  document.querySelector("#checkout-summary").textContent = `${summary}. Subtotal: ${formatPrice(cart.reduce((sum, item) => sum + products.find((product) => product.id === item.id).price * item.quantity, 0))}.`;
  checkoutDialog.showModal();
});

document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!cart.length) return;
  const form = new FormData(event.currentTarget);
  const lines = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `${item.quantity} x ${product.name}${item.size ? ` (Size ${item.size})` : ""} — ${formatPrice(product.price * item.quantity)}`;
  });
  const total = cart.reduce((sum, item) => sum + products.find((product) => product.id === item.id).price * item.quantity, 0);
  const message = [
    "Hello BG Clothing Co.! I'd like to place an order:",
    ...lines,
    `Subtotal: ${formatPrice(total)}`,
    `Name: ${form.get("name")}`,
    `Phone: ${form.get("phone")}`,
    `Delivery address: ${form.get("address")}`
  ].join("\n");
  window.open(`https://wa.me/2348000000000?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsletter-message").textContent = "Thank you for joining us. We’ll be in touch.";
  event.currentTarget.reset();
});

document.querySelector("#menu-toggle").addEventListener("click", (event) => {
  const nav = document.querySelector("#main-nav");
  const isOpen = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelector("#main-nav").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    document.querySelector("#main-nav").classList.remove("open");
    document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  }
});
document.querySelector("[data-category-link]").addEventListener("click", () => {
  selectedCategory = "BG Logo T-shirts";
  renderCategories();
  renderProducts();
});
document.querySelector("#year").textContent = new Date().getFullYear();
renderCategories();
renderProducts();
renderCart();
