// cart array to hold items
let cart = [];
let total = 0;

// grab elements
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartSection = document.getElementById("cart-section");
const cartToggle = document.getElementById("cart-toggle");

// function to update cart display
function updateCart() {
  cartItems.innerHTML = ""; // clear previous items
  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - $${item.price}
      <button class="remove-btn" data-index="${index}">❌</button>
    `;
    cartItems.appendChild(li);
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = `Total: $${total}`;

  // attach remove functionality
  const removeButtons = document.querySelectorAll(".remove-btn");
  removeButtons.forEach(button => {
    button.addEventListener("click", () => {
      const index = button.getAttribute("data-index");
      total -= cart[index].price; // subtract price
      cart.splice(index, 1); // remove item
      updateCart();
    });
  });
}

// add event listeners to "Add to Cart" buttons
addToCartButtons.forEach(button => {
  button.addEventListener("click", () => {
    const name = button.getAttribute("data-name");
    const price = parseInt(button.getAttribute("data-price"));

    // add product to cart array
    cart.push({ name, price });
    total += price;

    updateCart();
  });
});

// toggle cart show/hide
cartToggle.addEventListener("click", () => {
  cartSection.classList.toggle("hidden");
});
