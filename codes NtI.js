const products = [];

function getRemainingStock(product) {
  return product.stock - product.sold;
}

function formatProductLabel(product) {
  return `${product.name} - ${product.price} EGP - ${getRemainingStock(product)} items left`;
}

const form = document.getElementById("productForm");
const productsContainer = document.getElementById("products");
const totalElement = document.getElementById("total");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const product = {
    name: document.getElementById("name").value,

    price: Number(document.getElementById("price").value),

    stock: Number(document.getElementById("stock").value),

    sold: Number(document.getElementById("sold").value),

    available: document.getElementById("available").value === "true",
  };

  products.push(product);

  message.textContent = "Product Added Successfully.";

  renderProducts();

  form.reset();
});

function renderProducts() {
  const availableProducts = products.filter(function (product) {
    return product.available && getRemainingStock(product) > 0;
  });

  const productLabels = availableProducts.map(formatProductLabel);

  const totalRemainingProducts = availableProducts.reduce(function (
    total,
    product,
  ) {
    return total + getRemainingStock(product);
  }, 0);

  productsContainer.innerHTML = "";

  productLabels.forEach(function (label) {
    const p = document.createElement("p");

    p.className = "product";

    p.textContent = label;

    productsContainer.appendChild(p);
  });

  totalElement.textContent = `Total Remaining Products: ${totalRemainingProducts}`;
}
