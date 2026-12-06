// 1. Les produits (tableau d'objets)
const products = [
  { id: 1, nom: "Casque audio", prix: 89, categorie: "Électronique" },
  { id: 2, nom: "Clavier", prix: 45, categorie: "Électronique" },
  { id: 3, nom: "T-shirt", prix: 25, categorie: "Vêtements" },
  { id: 4, nom: "Sac à dos", prix: 60, categorie: "Accessoires" },
  { id: 5, nom: "Montre", prix: 120, categorie: "Accessoires" },
  { id: 6, nom: "Sweat", prix: 55, categorie: "Vêtements" }
];

// 2. Le panier (tableau)
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// 3. Éléments du DOM
const productsEl = document.getElementById("products");
const cartItemsEl = document.getElementById("cart-items");
const totalEl = document.getElementById("total");
const countEl = document.getElementById("cart-count");

// 4. Afficher les produits
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");

function fillCategories() {
  const cats = [...new Set(products.map(p => p.categorie))];
  cats.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    categoryEl.appendChild(opt);
  });
}

function renderProducts() {
  const text = searchEl.value.toLowerCase();
  const cat = categoryEl.value;
  const filtered = products.filter(p =>
    p.nom.toLowerCase().includes(text) &&
    (cat === "all" || p.categorie === cat)
  );

  productsEl.innerHTML = "";
  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${p.nom}</h3>
      <p>${p.categorie}</p>
      <strong>${p.prix} DT</strong>
      <button onclick="addToCart(${p.id})">Ajouter</button>
    `;
    productsEl.appendChild(card);
  });
}

// 5. Ajouter au panier
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qte++;
  } else {
    const p = products.find(p => p.id === id);
    cart.push({ ...p, qte: 1 });
  }
  renderCart();
}

// 6. Supprimer du panier
function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

// 7. Afficher le panier + total
function renderCart() {
  cartItemsEl.innerHTML = "";
  cart.forEach(i => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${i.nom} x${i.qte} - ${i.prix * i.qte} DT
      <button onclick="removeFromCart(${i.id})">❌</button>
    `;
    cartItemsEl.appendChild(li);
  });

  const total = cart.reduce((sum, i) => sum + i.prix * i.qte, 0);
  totalEl.textContent = total;
  countEl.textContent = cart.reduce((sum, i) => sum + i.qte, 0);
  localStorage.setItem("cart", JSON.stringify(cart));
}

fillCategories();
renderProducts();
searchEl.addEventListener("input", renderProducts);
categoryEl.addEventListener("change", renderProducts);
renderCart();
