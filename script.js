// Sab se phela add to cart ka kam karna hain 

// 1. Get the cart count element
let cartCount = document.querySelector(".cart-count");

// 2. Get all Add to Cart buttons
let cartButtons = document.querySelectorAll(".add-cart");

// 3. Store total cart items
let totalItems = 0;

// 4. Add click event to every button
cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Increase cart items
        totalItems++;

        // Update cart number
        cartCount.textContent = totalItems;

        // Change button text
        button.textContent = "Added!";

    });

});
// whilest button ka kam 


let wishlistButtons = document.querySelectorAll(".wishlist-btn");

wishlistButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let heartIcon = button.querySelector("i");

        button.classList.toggle("active");

        if (button.classList.contains("active")) {

            heartIcon.classList.remove("bi-heart");
            heartIcon.classList.add("bi-heart-fill");

        } else {

            heartIcon.classList.remove("bi-heart-fill");
            heartIcon.classList.add("bi-heart");

        }

    });

});

// Product search ka kam 


let searchInput = document.querySelector(".search-box input");
let searchButton = document.querySelector(".search-box button");
let productCards = document.querySelectorAll(".product-card");

function searchProducts() {

    let searchText = searchInput.value.trim().toLowerCase();

    productCards.forEach(function(card) {

        let name = card.querySelector("h3").textContent.toLowerCase();
        let category = card.querySelector(".product-category").textContent.toLowerCase();

        if (name.includes(searchText) || category.includes(searchText)) {
            card.style.setProperty("display", "", "important");
        } else {
            card.style.setProperty("display", "none", "important");
        }

    });

}

// Search while typing
searchInput.addEventListener("input", searchProducts);

// Search when button is clicked
searchButton.addEventListener("click", searchProducts);

