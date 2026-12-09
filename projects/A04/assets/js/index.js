// State
var categories = [];
var products = [];
var total = 0;
var receiptItems = [];
let orderNumber = 1;

// API
const getAllCategories = async () => {
  fetch(
    "http://localhost/Jalem's Portfolio/jalemgrapani.github.io/projects/A04/BE/categories.php",
  )
    .then((response) => response.json())
    .then((data) => {
      categories = data;
      loadCategories();
    });
};

const getAllProducts = async (categoryID) => {
  const categoryData = {
    categoryID: categoryID,
  };

  fetch(
    "http://localhost/Jalem's Portfolio/jalemgrapani.github.io/projects/A04/BE/products.php",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(categoryData),
    },
  )
    .then((response) => response.json())
    .then((data) => {
      products = data;
      loadProducts();
    });
};

// Categories
function loadCategories() {
  var categoriesContainer = document.getElementById("categories");

  categories.forEach(function (category) {
    categoriesContainer.innerHTML +=
      `
      <button type="button" class="category-tab" onclick="getAllProducts(` +
      category.categoryID +
      `); setActiveCategory(this)">` +
      category.name +
      `</button>
    `;
  });

  if (categories.length > 0) {
    getAllProducts(categories[0].categoryID);
    setActiveCategory(categoriesContainer.firstElementChild);
  }
}

function setActiveCategory(selectedTab) {
  var tabs = document.querySelectorAll(".category-tab");

  tabs.forEach(function (tab) {
    tab.classList.remove("is-active");
  });

  selectedTab.classList.add("is-active");
}

// Products
function loadProducts() {
  var maincontainer = document.getElementById("maincontainer");
  maincontainer.innerHTML = "";

  products.forEach(function (product, index) {
    if (product.isAvailable) {
      maincontainer.innerHTML +=
        `
        <button type="button" class="product-card" onclick="addToReceipt(` +
        index +
        `)">
          <span class="product-media">
            <img src="../../A03/assets/img/` +
        product.image +
        `.png" alt="">
          </span>
          <span class="product-name">` +
        product.name +
        `</span>
          <span class="product-price">₱` +
        parseFloat(product.price) +
        `</span>
        </button>
      `;
    }
  });

  if (maincontainer.innerHTML == "") {
    maincontainer.innerHTML = `<p class="empty-note">No items available in this category.</p>`;
  }
}

// Receipt
function addToReceipt(index) {
  var product = products[index];
  var itemFound = false;

  receiptItems.forEach(function (item) {
    if (item.name == product.name) {
      item.quantity += 1;
      itemFound = true;
    }
  });

  if (!itemFound) {
    receiptItems.push({
      name: product.name,
      price: parseFloat(product.price),
      quantity: 1,
    });
  }

  updateReceipt();
}

function updateReceipt() {
  const receiptContainer = document.getElementById("receipt");
  const totalValueElement = document.getElementById("totalValue");
  const itemCountElement = document.getElementById("itemCount");
  const confirmBtn = document.getElementById("confirmBtn");

  let content = "";
  let count = 0;
  total = 0;

  receiptItems.forEach((item, index) => {
    if (item.quantity > 0) {
      const subTotal = item.price * item.quantity;
      total += subTotal;
      count += item.quantity;

      content += `
        <div class="receipt-row">
          <div>
            <span class="receipt-name">${item.name}</span>
            <span class="receipt-unit d-block">₱${item.price} each</span>
          </div>
          <span class="receipt-sub">₱${subTotal}</span>
          <div class="qty">
            <button type="button" class="qty-btn" onclick="changeQuantity(${index}, -1)" aria-label="Remove one ${item.name}">
              <i class="fa-solid fa-minus"></i>
            </button>
            <input
              type="text"
              class="qty-input"
              value="${item.quantity}"
              inputmode="numeric"
              maxlength="3"
              onfocus="this.select()"
              onchange="setQuantity(${index}, this.value)"
              aria-label="Quantity of ${item.name}"
            />
            <button type="button" class="qty-btn" onclick="changeQuantity(${index}, 1)" aria-label="Add one ${item.name}">
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
          <button type="button" class="remove-btn" onclick="changeQuantity(${index}, 0)" aria-label="Remove ${item.name} from order">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
    }
  });

  if (count === 0) {
    content = `
      <div class="receipt-empty">
        <i class="fa-solid fa-receipt"></i>
        <p>No items in this order yet</p>
        <small>Tap an item on the menu to add it.</small>
      </div>
    `;
  }

  receiptContainer.innerHTML = content;
  totalValueElement.textContent = `₱${total}`;
  itemCountElement.textContent = count === 1 ? "1 item" : `${count} items`;
  confirmBtn.disabled = count === 0;
}

// Quantity
function changeQuantity(index, change) {
  const item = receiptItems[index];

  if (change === 0) {
    item.quantity = 0;
  } else {
    item.quantity += change;

    if (item.quantity < 1) {
      item.quantity = 0;
    }

    if (item.quantity > 999) {
      item.quantity = 999;
    }
  }

  updateReceipt();
}

function setQuantity(index, value) {
  const quantity = parseInt(value, 10);

  if (!Number.isNaN(quantity) && quantity >= 0) {
    receiptItems[index].quantity = Math.min(quantity, 999);
  }

  updateReceipt();
}

// Purchase
function formatPrice(price) {
  return `₱${price.toFixed(2)}`;
}

function displayPurchaseReceipt(items) {
  const now = new Date();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  let content = "";

  items.forEach((item) => {
    content += `
      <div class="purchase-item">
        <div class="d-flex justify-content-between gap-3">
          <span>${item.name}</span>
          <span class="text-nowrap">${formatPrice(item.price * item.quantity)}</span>
        </div>
        <div class="purchase-detail">${item.quantity} x ${formatPrice(item.price)}</div>
      </div>
    `;
  });

  document.getElementById("purchaseOrderNumber").textContent = String(
    orderNumber,
  ).padStart(4, "0");
  document.getElementById("purchaseDate").textContent = now.toLocaleDateString(
    "en-PH",
    { year: "numeric", month: "short", day: "2-digit" },
  );
  document.getElementById("purchaseTime").textContent = now.toLocaleTimeString(
    "en-PH",
    { hour: "2-digit", minute: "2-digit" },
  );
  document.getElementById("purchaseItems").innerHTML = content;
  document.getElementById("purchaseCount").textContent = count;
  document.getElementById("purchaseTotal").textContent = formatPrice(total);
}

function confirmPurchase() {
  const items = receiptItems.filter((item) => item.quantity > 0);

  if (items.length === 0) {
    return;
  }

  displayPurchaseReceipt(items);

  receiptItems = [];
  total = 0;
  orderNumber += 1;
  updateReceipt();

  const purchaseModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("purchaseModal"),
  );
  purchaseModal.show();
}

// Start
getAllCategories();
updateReceipt();