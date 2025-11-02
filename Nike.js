// Selecting elements
const menuIcon = document.querySelector(".ri-menu-line");
const navLinks = document.querySelector(".nav-part-1 ul");
const cartIcon = document.querySelector(".ri-shopping-cart-2-line");
const searchIcon = document.querySelector(".ri-search-line");
const contentRight = document.querySelector(".content-right");

// Toggle mobile menu
menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Cart click action (demo)
cartIcon.addEventListener("click", () => {
    alert("🛒 Cart is currently empty!");
});

// Search click action (demo)
searchIcon.addEventListener("click", () => {
    const searchQuery = prompt("🔎 What are you looking for?");
    if (searchQuery) {
        alert(`Searching for: ${searchQuery}`);
    }
});

// Horizontal scroll for products using mouse wheel
contentRight.addEventListener("wheel", (e) => {
    e.preventDefault();
    contentRight.scrollLeft += e.deltaY * 2; // Horizontal scroll speed
});








