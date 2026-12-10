const products = window.NANMEI_PRODUCTS || [];
const whatsappNumber = window.NANMEI_WHATSAPP || "";
const cart = new Map();

const money = (value) => value === null || value === undefined ? "Price on request" : `₹${Number(value).toLocaleString("en-IN")}`;
const findProduct = (id) =>
  products.find((product) => String(product.id) === String(id));

function showToast(message) {
  let toast = document.getElementById("siteToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "siteToast";
    toast.className = "site-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart(id) {
  const product = findProduct(id);
  if (!product) return;
  const current = cart.get(id) || 0;
  cart.set(id, current + 1);
  renderCart();
  showToast(`${product.name} added to your bag`);
}

function changeQuantity(id, amount) {
  const next = (cart.get(id) || 0) + amount;
  if (next <= 0) cart.delete(id);
  else cart.set(id, next);
  renderCart();
}

function removeFromCart(id) {
  cart.delete(id);
  renderCart();
}


function renderProductQuantities() {
  document.querySelectorAll(".product-column").forEach((column) => {
    const productButton = column.querySelector(".product-bottom .add-btn");
    const quantityControl = column.querySelector(".product-bottom .quantity-stepper");

    const id = productButton?.dataset.addId ||
               quantityControl?.dataset.qtyControlId;

    if (!id) return;

    const quantity = cart.get(id) || 0;

    if (quantity > 0) {
      if (quantityControl) {
        quantityControl.querySelector(".quantity-number").textContent = quantity;
      } else if (productButton) {
        const control = document.createElement("div");
        control.className = "quantity-stepper";
        control.dataset.qtyControlId = id;

        control.innerHTML = `
          <button type="button" data-qty-id="${escapeHtml(id)}"
            data-qty-change="-1" aria-label="Decrease quantity">−</button>

          <span class="quantity-number">${quantity}</span>

          <button type="button" data-qty-id="${escapeHtml(id)}"
            data-qty-change="1" aria-label="Increase quantity">+</button>
        `;

        productButton.replaceWith(control);
      }
    } else if (quantityControl) {
      const button = document.createElement("button");
      button.className = "add-btn";
      button.dataset.addId = id;
      button.type = "button";
      button.setAttribute("aria-label", "Add product to bag");
      button.textContent = "+";

      quantityControl.replaceWith(button);
    }
  });
}

function renderCart() {
  renderProductQuantities();
  const container = document.getElementById("cartItems");
  const count = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
  const countEl = document.getElementById("cartCount");
  const itemCountEl = document.getElementById("cartItemCount");
  const floatingBagBtn = document.getElementById("floatingBagBtn");
const floatingBagCount = document.getElementById("floatingBagCount");

floatingBagCount.textContent = count;
floatingBagBtn.classList.toggle("show", count > 0);
  const totalEl = document.getElementById("cartTotal");
  const checkout = document.getElementById("checkoutBtn");
  countEl.textContent = count;
  itemCountEl.textContent = `(${count})`;

  if (!count) {
    container.innerHTML = `<div class="cart-empty"><span>♡</span><h3>Your bag is waiting.</h3><p>Explore the collection and add something you love.</p><button class="btn btn-primary-custom" data-bs-dismiss="offcanvas">Explore products</button></div>`;
    totalEl.textContent = "₹0";
    checkout.disabled = true;
    return;
  }

  let total = 0;
  container.innerHTML = [...cart.entries()].map(([id, qty]) => {
    const product = findProduct(id);
    if (!product) return "";
    if (product.price !== null) total += product.price * qty;
    return `
      <div class="cart-row">
        <img src="${product.image}" alt="" onerror="this.style.visibility='hidden'">
        <div>
          <h4>${escapeHtml(product.name)}</h4>
          <p>${escapeHtml(product.subtitle)} · ${escapeHtml(product.weight)}</p>
          <div class="qty-control">
            <button type="button" aria-label="Decrease quantity" data-qty-id="${id}" data-qty-change="-1">−</button>
            <span>${qty}</span>
            <button type="button" aria-label="Increase quantity" data-qty-id="${id}" data-qty-change="1">+</button>
          </div>
          <button class="remove-item" type="button" data-remove-id="${id}">Remove</button>
        </div>
        <strong>${product.price === null ? "On request" : money(product.price * qty)}</strong>
      </div>`;
  }).join("");

  const hasRequestPrice = [...cart.keys()].some(id => findProduct(id)?.price === null);
  totalEl.textContent = money(total) + (hasRequestPrice ? " +" : "");
  checkout.disabled = false;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function openProductModal(id) {
  const product = findProduct(id);

  if (!product) {
    console.error("Product not found:", id);
    showToast("Product details are not available.");
    return;
  }

  const content = document.getElementById("productModalContent");

  const ingredients = Array.isArray(product.ingredients)
    ? product.ingredients.map(item => `<li>${escapeHtml(item)}</li>`).join("")
    : product.ingredients
      ? `<li>${escapeHtml(product.ingredients)}</li>`
      : "<li>Please contact us for more details.</li>";

  content.innerHTML = `
    <div class="row g-4 align-items-center">

      <div class="col-md-6">
        <img
          class="modal-product-image"
          src="${escapeHtml(product.image || '')}"
          alt="${escapeHtml(product.name)}"
          onerror="this.style.display='none'"
        >
      </div>

      <div class="col-md-6">
        <div class="modal-product-copy">

          <p class="eyebrow">
            ${escapeHtml(product.category || '')}
            ${product.weight ? ' · ' + escapeHtml(product.weight) : ''}
          </p>

          <h2>${escapeHtml(product.name || '')}</h2>

          <p><strong>${escapeHtml(product.subtitle || '')}</strong></p>

          <p>${escapeHtml(product.description || '')}</p>

          <h6 class="mt-4">Ingredients / Details</h6>

          <ul class="ingredient-list">
            ${ingredients}
          </ul>

          <strong class="modal-price">
            ${money(product.price)}
          </strong>

          <button
            class="btn btn-primary-custom"
            data-modal-add="${escapeHtml(product.id)}"
            type="button">
            Add to bag ↗
          </button>

        </div>
      </div>

    </div>
  `;

  const modalElement = document.getElementById("productModal");

  bootstrap.Modal.getOrCreateInstance(modalElement).show();
}


function checkoutWhatsApp() {
    if (!cart.size) return;

    const customerName = document.getElementById("customerName").value.trim();
    const customerMobile = document.getElementById("customerMobile").value.trim();
    const customerAddress = document.getElementById("customerAddress").value.trim();

    if (!customerName || !customerMobile || !customerAddress) {
        showToast("Please enter all delivery details.");
        return;
    }

    const cleanedMobile = customerMobile.replace(/[\s\-()]/g, "");

    if (!/^\+?\d{10,15}$/.test(cleanedMobile)) {
        showToast("Please enter a valid mobile number.");
        document.getElementById("customerMobile").focus();
        return;
    }

    const lines = [
        "Hello NanMei! I'd like to place an order.",
        "",
        "CUSTOMER DETAILS",
        `Name: ${customerName}`,
        `Mobile: ${customerMobile}`,
        `Delivery Address: ${customerAddress}`,
        "",
        "ORDER DETAILS"
    ];

    let total = 0;
    let hasPriceOnRequest = false;

    for (const [id, qty] of cart.entries()) {
        const product = findProduct(id);
        if (!product) continue;

        const lineTotal = product.price === null
            ? "Price to be confirmed"
            : money(product.price * qty);

        if (product.price === null) {
            hasPriceOnRequest = true;
        } else {
            total += product.price * qty;
        }

        lines.push(`Product: ${product.name}`);
        lines.push(`Details: ${product.subtitle}`);
        lines.push(`Quantity: ${qty}`);
        lines.push(`Amount: ${lineTotal}`);
        lines.push("");
    }

    lines.push(`Estimated Product Total: ${money(total)}${hasPriceOnRequest ? " + items on request" : ""}`);
    lines.push("");
    lines.push("Please confirm product availability, shipping charges and final amount.");
    lines.push("Thank you!");

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;

    window.open(url, "_blank", "noopener");
}


document.addEventListener("click", (event) => {
  const add = event.target.closest("[data-add-id]");
  if (add) addToCart(add.dataset.addId);

  const detail = event.target.closest("[data-product-id]");
  if (detail) openProductModal(detail.dataset.productId);

  const modalAdd = event.target.closest("[data-modal-add]");
  if (modalAdd) {
    addToCart(modalAdd.dataset.modalAdd);
    bootstrap.Modal.getInstance(document.getElementById("productModal"))?.hide();
  }

  const qty = event.target.closest("[data-qty-id]");
  if (qty) changeQuantity(qty.dataset.qtyId, Number(qty.dataset.qtyChange));

  const remove = event.target.closest("[data-remove-id]");
  if (remove) removeFromCart(remove.dataset.removeId);
});

document.getElementById("checkoutBtn").addEventListener("click", checkoutWhatsApp);
document.getElementById("year").textContent = new Date().getFullYear();

const searchInput = document.getElementById("productSearch");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
let activeCategory = "All";

function filterProducts() {
  const term = searchInput.value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll(".product-column").forEach((column) => {
    const matchesText = column.dataset.name.toLowerCase().includes(term);
    const matchesCategory = activeCategory === "All" || column.dataset.category === activeCategory;
    const show = matchesText && matchesCategory;
    column.classList.toggle("d-none", !show);
    if (show) visible++;
  });
  document.getElementById("noProducts").classList.toggle("d-none", visible !== 0);
}
searchInput.addEventListener("input", filterProducts);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    filterProducts();
  });
});
// Hide floating Go to Bag button while cart is open
const cartPanel = document.getElementById("cartPanel");
const floatingBagBtn = document.getElementById("floatingBagBtn");

cartPanel.addEventListener("show.bs.offcanvas", () => {
    floatingBagBtn.classList.remove("show");
});

cartPanel.addEventListener("hidden.bs.offcanvas", () => {
    if (cart.size > 0) {
        floatingBagBtn.classList.add("show");
    }
});