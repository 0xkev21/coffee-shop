// Function for showing cart items
const showCartItems = () => {
  const cart = sessionStorage.getItem("cart")
    ? JSON.parse(sessionStorage.getItem("cart"))
    : [];

  if (cart.length == 0) {
    cartText = document.createElement("h4");
    cartText.textContent = "Your cart is empty, Go some shopping!";
    cartText.classList.add("cartText");
    cartContainer.appendChild(cartText);
    return;
  }

  let total = 0,
    tax = 0,
    discount = 0,
    cost = 0;
  const taxPercent = 0.01;
  const discountPercent = 0.1;

  for (const item of cart) {
    const cartItem = document.createElement("div");
    cartItem.classList.add("item");

    const itemImg = document.createElement("img");
    itemImg.src = item.imgLink;
    const itemName = document.createElement("h4");
    itemName.textContent = item.name;
    const itemPrice = document.createElement("p");
    itemPrice.textContent = "$" + item.price;

    cartItem.appendChild(itemImg);
    cartItem.appendChild(itemName);
    cartItem.appendChild(itemPrice);

    cartContainer.appendChild(cartItem);

    total += parseFloat(item.price);
  }

  discount = parseFloat((total * discountPercent).toFixed(2));
  tax = parseFloat((total * taxPercent).toFixed(2));
  cost = total + tax - discount;

  totalShopping.textContent = "$" + total;
  discountText.textContent = "$" + discount;
  taxText.textContent = "$" + tax;
  totalCost.textContent = "$" + cost;
};

// Showing items on page load
showCartItems();
