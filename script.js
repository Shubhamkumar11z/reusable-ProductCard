const products = [
  {
    name: "Wireless Headphones",
    price: "129.99",
    inStock: true
  },
  {
    name: "Mechanical Keyboard",
    price: "89.99",
    inStock: false
  },
  {
    name: "Smart Watch",
    price: "199.99",
    inStock: true
  }
];

const container = document.getElementById("productContainer");

products.forEach(product => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="image-placeholder"></div>
    <h2>${product.name}</h2>
    <p class="price">$${product.price}</p>
    <span class="stock ${product.inStock ? "in" : "out"}">
      ${product.inStock ? "In Stock" : "Out of Stock"}
    </span>
  `;

  container.appendChild(card);
});
