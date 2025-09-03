// ========================
// 📚 MyLibrary - app.js
// ========================

// 🔎 SEARCH FUNCTIONALITY (Filters Featured & Arrived Books)
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    let filter = searchInput.value.toLowerCase();
    let books = document.querySelectorAll(".book-card, .arrived-card");

    books.forEach((book) => {
      let titleElement = book.querySelector(".book-title, .arrived-title");
      if (titleElement) {
        let title = titleElement.textContent.toLowerCase();
        if (title.includes(filter)) {
          book.style.display = "block";
        } else {
          book.style.display = "none";
        }
      }
    });
  });
}

// 🛒 ADD TO CART FUNCTIONALITY
let cartCount = 0;
const cartCounter = document.createElement("span");
cartCounter.id = "cart-count";
cartCounter.style.fontWeight = "bold";
cartCounter.style.marginLeft = "5px";

// Add cart count next to shopping icon in navbar
const shoppingIcon = document.querySelector('.nav-right a[title="Shopping"]');
if (shoppingIcon) {
  shoppingIcon.appendChild(cartCounter);
}

document.querySelectorAll(".cart-btn, .arrived-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount++;
    cartCounter.textContent = `(${cartCount})`;
    alert(`✅ Book added to cart! Total items: ${cartCount}`);
  });
});

// ❤️ LIKE/UNLIKE FUNCTIONALITY
document.querySelectorAll(".icon, .arrived-icon").forEach((icon) => {
  icon.addEventListener("click", function () {
    if (this.textContent === "❤️") {
      this.textContent = "💔"; // Unlike
    } else if (this.textContent === "💔") {
      this.textContent = "❤️"; // Like back
    }
  });
});

// 🏠 SHOP NOW BUTTON (Scroll to Featured Section)
const shopBtn = document.querySelector(".shop-btn");
if (shopBtn) {
  shopBtn.addEventListener("click", () => {
    document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
  });
}

// 📞 CONTACT NAVBAR SCROLL TO FOOTER
document.querySelectorAll('.nav-right a[title="Contact"]').forEach((contactLink) => {
  contactLink.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector("footer").scrollIntoView({ behavior: "smooth" });
  });
});
