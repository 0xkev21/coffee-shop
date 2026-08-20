// Discount Popup for Home Page
window.onload = function () {
  // Showing popup after 2 seconds
  setTimeout(() => {
    blurWrapper.style.display = "grid";
  }, 2000);
};

blurWrapper.addEventListener("click", () => {
  blurWrapper.style.display = "none";
});
popup.addEventListener("click", (e) => {
  e.stopPropagation();
});
popClose.addEventListener("click", () => {
  blurWrapper.style.display = "none";
});
