let cart = [];

const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const addButtons = document.querySelectorAll(".btn-add");

const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");
const btnPay = document.querySelector("#btn-pay");

const categoryFilter = document.querySelector("#category-filter");
const products = document.querySelectorAll(".product");

const filterProducts = () => {
  const selected = categoryFilter.value;

  products.forEach(product => {
    const category = product.dataset.category;

    if (selected === "all" || category === selected) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
};

categoryFilter.addEventListener("change", filterProducts);

const addToCart = (product) => {
  cart.push(product);
  renderCart();
  saveCart();
};

addButtons.forEach(button => {
  button.addEventListener("click", function () {
    const productDiv = this.closest(".product");
    const name = productDiv.dataset.name;
    const price = Number(productDiv.dataset.price);

    addToCart({ name, price });
  });
});

const calculateTotal = () => {
  let total = 0;
  cart.forEach(item => total += item.price);
  return total;
};

const removeFromCart = (index) => {
  cart.splice(index, 1);
  renderCart();
  saveCart();
};

const renderCart = () => {
  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item.name + " — " + item.price + " руб.";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Удалить";
    removeBtn.style.marginLeft = "10px";
    removeBtn.addEventListener("click", () => removeFromCart(index));

    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });

  cartTotal.textContent = "Итого: " + calculateTotal() + " руб.";
};

const savedCart = localStorage.getItem("cart");
if (savedCart) {
  cart = JSON.parse(savedCart);
  renderCart();
}

btnPay.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Корзина пуста!");
    return;
  }

  alert("Оплата прошла успешно! Спасибо за покупку в ЗооМир 🐾");
  cart = [];
  renderCart();
  saveCart();
});
