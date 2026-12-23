// product data
var products = [
  {
    id: 1,
    name: "Bluetooth Over-Ear Headphones",
    category: "Electronics",
    price: 1899,
    mrp: 2499,
    rating: "4.3",
    reviews: 128,
    img: "images/prod_headphones_1797874839036.jpg"
  },
  {
    id: 2,
    name: "Digital Smart Watch",
    category: "Electronics",
    price: 2799,
    mrp: 3999,
    rating: "4.2",
    reviews: 94,
    img: "images/prod_smartwatch_1797874838472.jpg"
  },
  {
    id: 3,
    name: "Blue Cotton T-Shirt",
    category: "Men's Clothing",
    price: 449,
    mrp: 699,
    rating: "4.1",
    reviews: 215,
    img: "images/prod_cotton_tshirt_1797874838298.jpg"
  },
  {
    id: 4,
    name: "Floral Print Cotton Kurti",
    category: "Women's Clothing",
    price: 799,
    mrp: 1199,
    rating: "4.4",
    reviews: 162,
    img: "images/prod_floral_kurti_1797874839759.jpg"
  },
  {
    id: 5,
    name: "College Canvas Backpack",
    category: "Accessories",
    price: 1149,
    mrp: 1599,
    rating: "4.5",
    reviews: 87,
    img: "images/prod_canvas_backpack_1797874841347.jpg"
  },
  {
    id: 6,
    name: "Blue Denim Jacket",
    category: "Fashion",
    price: 1699,
    mrp: 2299,
    rating: "4.3",
    reviews: 73,
    img: "images/prod_denim_jacket_1797876916972.jpg"
  },
  {
    id: 7,
    name: "White Leather Sneakers",
    category: "Fashion",
    price: 1850,
    mrp: 2499,
    rating: "4.4",
    reviews: 109,
    img: "images/prod_everyday_sneakers_1797876916383.jpg"
  },
  {
    id: 8,
    name: "Navy Leather Wallet",
    category: "Accessories",
    price: 399,
    mrp: 599,
    rating: "4.0",
    reviews: 184,
    img: "images/prod_leather_wallet_1797876918263.jpg"
  },
  {
    id: 9,
    name: "Portable Mini Speaker",
    category: "Electronics",
    price: 1249,
    mrp: 1799,
    rating: "4.2",
    reviews: 66,
    img: "images/prod_bluetooth_speaker_1797876527313.jpg"
  },
  {
    id: 10,
    name: "TWS Wireless Earbuds",
    category: "Electronics",
    price: 1399,
    mrp: 2199,
    rating: "4.3",
    reviews: 141,
    img: "images/prod_wireless_earbuds_1797876527222.jpg"
  },
  {
    id: 11,
    name: "UV Protection Sunglasses",
    category: "Fashion",
    price: 649,
    mrp: 999,
    rating: "4.1",
    reviews: 52,
    img: "images/prod_sunglasses_1797876526149.jpg"
  },
  {
    id: 12,
    name: "Mesh Running Shoes",
    category: "Fashion",
    price: 2299,
    mrp: 2999,
    rating: "4.5",
    reviews: 118,
    img: "images/prod_running_shoes_1797876526941.jpg"
  },
  {
    id: 13,
    name: "Blue Check Casual Shirt",
    category: "Men's Clothing",
    price: 849,
    mrp: 1299,
    rating: "4.2",
    reviews: 91,
    img: "images/prod_checked_shirt_1797876527084.jpg"
  },
  {
    id: 14,
    name: "Dark Blue Slim Jeans",
    category: "Men's Clothing",
    price: 1299,
    mrp: 1899,
    rating: "4.3",
    reviews: 134,
    img: "images/prod_mens_jeans_1797876918171.jpg"
  },
  {
    id: 15,
    name: "Royal Blue Zip Hoodie",
    category: "Men's Clothing",
    price: 1199,
    mrp: 1699,
    rating: "4.4",
    reviews: 79,
    img: "images/prod_zip_hoodie_1797876916798.jpg"
  },
  {
    id: 16,
    name: "A-Line Denim Skirt",
    category: "Women's Clothing",
    price: 950,
    mrp: 1399,
    rating: "4.2",
    reviews: 48,
    img: "images/prod_denim_skirt_1797931473367.jpg"
  },
  {
    id: 17,
    name: "Light Blue Knit Cardigan",
    category: "Women's Clothing",
    price: 1150,
    mrp: 1699,
    rating: "4.3",
    reviews: 61,
    img: "images/prod_knitted_cardigan_1797931473665.jpg"
  },
  {
    id: 18,
    name: "Printed Cotton Saree",
    category: "Women's Clothing",
    price: 1450,
    mrp: 2199,
    rating: "4.6",
    reviews: 193,
    img: "images/prod_cotton_saree_1797876527463.jpg"
  },
  {
    id: 19,
    name: "Steel Flask Bottle (750ml)",
    category: "Accessories",
    price: 499,
    mrp: 799,
    rating: "4.4",
    reviews: 156,
    img: "images/prod_steel_bottle_1797876917994.jpg"
  },
  {
    id: 20,
    name: "Navy Cotton Cap",
    category: "Accessories",
    price: 299,
    mrp: 499,
    rating: "4.1",
    reviews: 82,
    img: "images/prod_baseball_cap_1797931474900.jpg"
  }
];

var currentCategory = "All";
var searchWord = "";
var sortMode = "default";
var cart = [];
var users = [];
var loggedUser = null;

// page elements
var productsGrid = document.getElementById("productsGrid");
var itemInfo = document.getElementById("itemInfo");
var noMatchMsg = document.getElementById("noMatchMsg");
var searchBox = document.getElementById("searchBox");
var sortSelect = document.getElementById("sortSelect");
var catBtns = document.querySelectorAll(".cat-btn");

var cartCount = document.getElementById("cartCount");
var cartHeadCount = document.getElementById("cartHeadCount");
var cartItemsWrap = document.getElementById("cartItemsWrap");
var cartEmptyMsg = document.getElementById("cartEmptyMsg");
var cartBottom = document.getElementById("cartBottom");
var sumItems = document.getElementById("sumItems");
var sumTotal = document.getElementById("sumTotal");
var orderDoneMsg = document.getElementById("orderDoneMsg");

var cartBg = document.getElementById("cartBg");
var cartBox = document.getElementById("cartBox");
var msgBar = document.getElementById("msgBar");
var msgTimer = null;

// Format price
function rupee(num) {
  return "₹" + num.toLocaleString("en-IN");
}

// Show small message
function showMsg(text) {
  msgBar.textContent = text;
  msgBar.classList.remove("hidden");
  clearTimeout(msgTimer);
  msgTimer = setTimeout(function () {
    msgBar.classList.add("hidden");
  }, 2000);
}

// Load saved data from localStorage
function loadData() {
  var savedCart = localStorage.getItem("myshop_cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }

  var savedUsers = localStorage.getItem("myshop_users");
  if (savedUsers) {
    users = JSON.parse(savedUsers);
  }

  var savedUser = localStorage.getItem("myshop_current_user");
  if (savedUser) {
    loggedUser = JSON.parse(savedUser);
  }
}

function saveCart() {
  localStorage.setItem("myshop_cart", JSON.stringify(cart));
}

function saveUsers() {
  localStorage.setItem("myshop_users", JSON.stringify(users));
  if (loggedUser) {
    localStorage.setItem("myshop_current_user", JSON.stringify(loggedUser));
  } else {
    localStorage.removeItem("myshop_current_user");
  }
}

// Show products on page
function showProducts() {
  productsGrid.innerHTML = "";
  var list = [];

  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var catOk = currentCategory === "All" || p.category === currentCategory;
    var searchOk = p.name.toLowerCase().indexOf(searchWord.toLowerCase()) !== -1;

    if (catOk && searchOk) {
      list.push(p);
    }
  }

  if (sortMode === "low") {
    list.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortMode === "high") {
    list.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  itemInfo.textContent = "Showing " + list.length + " products";

  if (list.length === 0) {
    noMatchMsg.classList.remove("hidden");
    return;
  }

  noMatchMsg.classList.add("hidden");

  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    var offPercent = Math.round(((p.mrp - p.price) / p.mrp) * 100);

    var card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<div class="card-img">' +
      '<img src="' + p.img + '" alt="' + p.name + '" referrerpolicy="no-referrer">' +
      '</div>' +
      '<div class="card-body">' +
      '<p class="card-cat">' + p.category + '</p>' +
      '<h3 class="card-title">' + p.name + '</h3>' +
      '<p class="card-rating">&#9733; ' + p.rating + ' <span>(' + p.reviews + ')</span></p>' +
      '<p class="price-line">' +
      '<span class="card-price">' + rupee(p.price) + '</span>' +
      '<span class="mrp">' + rupee(p.mrp) + '</span>' +
      '<span class="off">' + offPercent + '% off</span>' +
      '</p>' +
      '<button type="button" class="add-btn" onclick="addToCart(' + p.id + ', this)">Add to Cart</button>' +
      '</div>';

    productsGrid.appendChild(card);
  }
}

// search box
searchBox.addEventListener("input", function () {
  searchWord = searchBox.value.trim();
  showProducts();
});

// sort dropdown
sortSelect.addEventListener("change", function () {
  sortMode = sortSelect.value;
  showProducts();
});

// Category buttons
for (var i = 0; i < catBtns.length; i++) {
  catBtns[i].addEventListener("click", function () {
    for (var j = 0; j < catBtns.length; j++) {
      catBtns[j].classList.remove("active");
    }
    this.classList.add("active");
    currentCategory = this.getAttribute("data-cat");
    showProducts();
  });
}

// Add to cart
function addToCart(id, btn) {
  var product = null;
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      product = products[i];
    }
  }

  var found = false;
  for (var j = 0; j < cart.length; j++) {
    if (cart[j].id === id) {
      cart[j].qty = cart[j].qty + 1;
      found = true;
    }
  }

  if (!found && product) {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      qty: 1
    });
  }

  saveCart();
  updateCart();
  orderDoneMsg.classList.add("hidden");
  showMsg(product.name + " added to cart");

  if (btn) {
    btn.textContent = "Added!";
    btn.classList.add("added");
    setTimeout(function () {
      btn.textContent = "Add to Cart";
      btn.classList.remove("added");
    }, 800);
  }
}

// Change quantity
function changeQty(id, change) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty = cart[i].qty + change;
      if (cart[i].qty <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart();
  updateCart();
}

// Remove item
function removeItem(id) {
  var newList = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== id) {
      newList.push(cart[i]);
    }
  }
  cart = newList;
  saveCart();
  updateCart();
}

// Update cart display
function updateCart() {
  var totalQty = 0;
  var totalMoney = 0;

  for (var i = 0; i < cart.length; i++) {
    totalQty += cart[i].qty;
    totalMoney += cart[i].price * cart[i].qty;
  }

  cartCount.textContent = totalQty;
  cartHeadCount.textContent = totalQty;
  sumItems.textContent = totalQty;
  sumTotal.textContent = rupee(totalMoney);

  cartItemsWrap.innerHTML = "";

  if (cart.length === 0) {
    cartEmptyMsg.classList.remove("hidden");
    cartBottom.classList.add("hidden");
    return;
  }

  cartEmptyMsg.classList.add("hidden");
  cartBottom.classList.remove("hidden");

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var latestImg = item.img;
    for (var pIdx = 0; pIdx < products.length; pIdx++) {
      if (products[pIdx].id === item.id) {
        latestImg = products[pIdx].img;
        break;
      }
    }
    var thumb = latestImg
      ? '<img src="' + latestImg + '" alt="' + item.name + '" referrerpolicy="no-referrer">'
      : '<span class="thumb-text">' + item.name.charAt(0) + '</span>';

    var row = document.createElement("div");
    row.className = "c-item";
    row.innerHTML =
      '<div class="c-thumb">' + thumb + '</div>' +
      '<div class="c-info">' +
      '<p class="c-name">' + item.name + '</p>' +
      '<p class="c-price">' + rupee(item.price) + ' x ' + item.qty + ' = ' + rupee(item.price * item.qty) + '</p>' +
      '<div class="c-actions">' +
      '<div>' +
      '<button type="button" class="q-btn" onclick="changeQty(' + item.id + ', -1)">-</button>' +
      '<span class="q-num">' + item.qty + '</span>' +
      '<button type="button" class="q-btn" onclick="changeQty(' + item.id + ', 1)">+</button>' +
      '</div>' +
      '<button type="button" class="rem-btn" onclick="removeItem(' + item.id + ')">Remove</button>' +
      '</div>' +
      '</div>';

    cartItemsWrap.appendChild(row);
  }
}

// Open & close cart
function openCart() {
  cartBg.classList.remove("hidden");
  cartBox.classList.remove("hidden");
}

function closeCart() {
  cartBg.classList.add("hidden");
  cartBox.classList.add("hidden");
}

document.getElementById("cartOpenBtn").addEventListener("click", openCart);
document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
cartBg.addEventListener("click", closeCart);

document.getElementById("clearBtn").addEventListener("click", function () {
  cart = [];
  saveCart();
  updateCart();
  orderDoneMsg.classList.add("hidden");
  showMsg("Cart cleared");
});

document.getElementById("orderBtn").addEventListener("click", function () {
  if (cart.length === 0) return;

  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
  }

  cart = [];
  saveCart();
  updateCart();

  var nameText = loggedUser ? " for " + loggedUser.name : "";
  orderDoneMsg.textContent = "Order placed" + nameText + "! Total was " + rupee(total) + ".";
  orderDoneMsg.classList.remove("hidden");
  cartEmptyMsg.classList.add("hidden");
  showMsg("Order placed!");
});

// Mobile menu
var menuBtn = document.getElementById("menuBtn");
var navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
  navMenu.classList.toggle("show");
});

var links = navMenu.querySelectorAll("a");
for (var k = 0; k < links.length; k++) {
  links[k].addEventListener("click", function () {
    navMenu.classList.remove("show");
  });
}

// Contact form check
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("cName").value.trim();
  var email = document.getElementById("cEmail").value.trim();
  var msg = document.getElementById("cMsg").value.trim();

  document.getElementById("cNameErr").textContent = "";
  document.getElementById("cEmailErr").textContent = "";
  document.getElementById("cMsgErr").textContent = "";
  document.getElementById("cSuccess").classList.add("hidden");

  var ok = true;

  if (name.length < 2) {
    document.getElementById("cNameErr").textContent = "Enter your name.";
    ok = false;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    document.getElementById("cEmailErr").textContent = "Enter a valid email.";
    ok = false;
  }
  if (msg.length < 5) {
    document.getElementById("cMsgErr").textContent = "Write a short message.";
    ok = false;
  }

  if (ok) {
    document.getElementById("cSuccess").classList.remove("hidden");
    this.reset();
    showMsg("Message sent!");
  }
});

// Login / Sign Up code
var loginOpenBtn = document.getElementById("loginOpenBtn");
var accountOpenBtn = document.getElementById("accountOpenBtn");
var authBg = document.getElementById("authBg");
var authPopup = document.getElementById("authPopup");
var accBg = document.getElementById("accBg");
var accPopup = document.getElementById("accPopup");
var tabLogin = document.getElementById("tabLogin");
var tabSignup = document.getElementById("tabSignup");
var loginForm = document.getElementById("loginForm");
var signupForm = document.getElementById("signupForm");
var authHeading = document.getElementById("authHeading");

function clearErrors() {
  document.getElementById("lEmailErr").textContent = "";
  document.getElementById("lPassErr").textContent = "";
  document.getElementById("lMainErr").textContent = "";
  document.getElementById("sNameErr").textContent = "";
  document.getElementById("sEmailErr").textContent = "";
  document.getElementById("sPassErr").textContent = "";
  document.getElementById("sConfirmErr").textContent = "";
  document.getElementById("sMainErr").textContent = "";
}

function switchTab(mode) {
  clearErrors();
  if (mode === "signup") {
    tabSignup.classList.add("active");
    tabLogin.classList.remove("active");
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    authHeading.textContent = "Sign Up";
  } else {
    tabLogin.classList.add("active");
    tabSignup.classList.remove("active");
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    authHeading.textContent = "Login";
  }
}

function updateUserUI() {
  if (loggedUser) {
    var first = loggedUser.name.split(" ")[0];
    accountOpenBtn.textContent = "Hi, " + first;
    accountOpenBtn.classList.remove("hidden");
    loginOpenBtn.classList.add("hidden");
  } else {
    loginOpenBtn.classList.remove("hidden");
    accountOpenBtn.classList.add("hidden");
  }
}

function openAuth() {
  switchTab("login");
  authBg.classList.remove("hidden");
  authPopup.classList.remove("hidden");
}

function closeAuth() {
  authBg.classList.add("hidden");
  authPopup.classList.add("hidden");
}

function openAccount() {
  var totalQty = 0;
  for (var i = 0; i < cart.length; i++) {
    totalQty += cart[i].qty;
  }
  document.getElementById("accName").textContent = loggedUser.name;
  document.getElementById("accEmail").textContent = loggedUser.email;
  document.getElementById("accCart").textContent = totalQty;
  accBg.classList.remove("hidden");
  accPopup.classList.remove("hidden");
}

function closeAccount() {
  accBg.classList.add("hidden");
  accPopup.classList.add("hidden");
}

loginOpenBtn.addEventListener("click", openAuth);
document.getElementById("authCloseBtn").addEventListener("click", closeAuth);
authBg.addEventListener("click", closeAuth);

accountOpenBtn.addEventListener("click", openAccount);
document.getElementById("accCloseBtn").addEventListener("click", closeAccount);
accBg.addEventListener("click", closeAccount);

tabLogin.addEventListener("click", function () {
  switchTab("login");
});

tabSignup.addEventListener("click", function () {
  switchTab("signup");
});

// Sign up submit
signupForm.addEventListener("submit", function (e) {
  e.preventDefault();
  clearErrors();

  var name = document.getElementById("sName").value.trim();
  var email = document.getElementById("sEmail").value.trim().toLowerCase();
  var pass = document.getElementById("sPass").value;
  var confirm = document.getElementById("sConfirm").value;

  var ok = true;

  if (name.length < 2) {
    document.getElementById("sNameErr").textContent = "Enter your full name.";
    ok = false;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    document.getElementById("sEmailErr").textContent = "Enter a valid email.";
    ok = false;
  }
  if (pass.length < 6) {
    document.getElementById("sPassErr").textContent = "Password needs 6+ characters.";
    ok = false;
  }
  if (pass !== confirm) {
    document.getElementById("sConfirmErr").textContent = "Passwords do not match.";
    ok = false;
  }

  if (!ok) return;

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      document.getElementById("sMainErr").textContent = "Email already registered.";
      return;
    }
  }

  users.push({ name: name, email: email, pass: pass });
  loggedUser = { name: name, email: email };
  saveUsers();
  updateUserUI();
  signupForm.reset();
  closeAuth();
  showMsg("Welcome, " + name + "!");
});

// Login submit
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  clearErrors();

  var email = document.getElementById("lEmail").value.trim().toLowerCase();
  var pass = document.getElementById("lPass").value;

  var ok = true;
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    document.getElementById("lEmailErr").textContent = "Enter a valid email.";
    ok = false;
  }
  if (pass === "") {
    document.getElementById("lPassErr").textContent = "Enter your password.";
    ok = false;
  }
  if (!ok) return;

  var found = null;
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].pass === pass) {
      found = users[i];
      break;
    }
  }

  if (!found) {
    document.getElementById("lMainErr").textContent = "Wrong email or password.";
    return;
  }

  loggedUser = { name: found.name, email: found.email };
  saveUsers();
  updateUserUI();
  loginForm.reset();
  closeAuth();
  showMsg("Logged in as " + found.name);
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", function () {
  loggedUser = null;
  saveUsers();
  updateUserUI();
  closeAccount();
  showMsg("Logged out");
});

// Start page
loadData();
showProducts();
updateCart();
updateUserUI();
