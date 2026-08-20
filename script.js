// Closing Nav Menu on Window Resizing
window.onresize = () => {
  if (window.matchMedia("(min-width: 600px)").matches) {
    links.style.display = "flex";
  } else {
    links.style.display = "none";
  }
};

// Nav Menu Button Events
menu.addEventListener("click", () => {
  links.style.display = "flex";
});
back.addEventListener("click", () => {
  links.style.display = "none";
});

// Search Bar
document.querySelector(".search").addEventListener("click", () => {
  search.classList.add("focused");
  search.focus();
  showSearchList(getSearchList(search.value));
});
// hiding search bar on focus out
search.addEventListener("focusout", (e) => {
  if(!e.relatedTarget || searchList.children.contains(e.relatedTarget)) {
    search.classList.remove("focused");
  }
});
// hiding search bar on tab key entered for better accessibility
search.addEventListener("keydown", e => {
  if(e.key === 'Tab') {
    search.classList.remove("focused");
  }
})

// Initiating Lax Plugin for Scroll Animations
lax.init();
lax.addDriver("scrollY", function () {
  return window.scrollY;
});

// Lenis Smooth Scrolling Plugin
const lenis = new Lenis({
  autoRaf: true,
});

// Shopping Cart Initialization
const cart = sessionStorage.getItem("cart")
  ? JSON.parse(sessionStorage.getItem("cart"))
  : [];

// Cart Count Update function
const updateCartCount = () => {
  if (cart.length > 0) {
    cartCount.style.display = "block";
    cartCount.innerText = cart.length;
  } else {
    cartCount.style.display = "none";
  }
};

// Add To Cart Function
const addToCart = (btn) => {
  const name = btn.parentElement.children[0].innerText;
  const price = btn.parentElement.querySelector(".price-per-item").innerText;
  const imgLink = btn.parentElement.parentElement.children[1].src;
  let item = { name, price, imgLink };
  cart.push(item);
  updateCartCount();
  sessionStorage.setItem("cart", JSON.stringify(cart));
};

const addBtns = document.querySelectorAll(".btnAdd");
addBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    addToCart(btn);
  });
});

// Update Cart Count first time on page load
updateCartCount();
