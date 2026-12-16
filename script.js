// Sab se phela add to cart ka kam karna hain 

// 1. Get the cart count element
let cartCount = document.querySelector(".cart-count");

// 2. Get all Add to Cart buttons
let cartButtons = document.querySelectorAll(".add-cart");

// List of products added to the cart
let cart = [];


// Rebuild the cart list: name and price on the left, quantity and delete on the right
function showCart() {
    // Find the list on the page
    let list = document.getElementById("cart-items");
    // Start the total price and total quantity from 0
    let total = 0;
    let count = 0;
    // Clear the old list before redrawing
    list.innerHTML = "";

    // If the cart is empty, show a message
    if (cart.length === 0) {
        list.innerHTML = '<li class="cart-empty">Your cart is empty.</li>';
    }

    // Make one row for every product in the cart
    cart.forEach(function(item, index) {
        // New row for this product
        let li = document.createElement("li");
        li.className = "cart-item";

        // Left side: product name and price
        let info = document.createElement("div");
        info.className = "cart-info";
        info.innerHTML = "<h6>" + item.name + "</h6><span>Rs. " + item.price + "</span>";

        // Right side: box that holds the quantity and delete buttons
        let controls = document.createElement("div");
        controls.className = "cart-controls";

        // Quantity box: [ - 2 + ]
        let qtyBox = document.createElement("div");
        qtyBox.className = "cart-qty";

        // Minus button: reduce quantity, remove the item if it reaches 0
        let minusBtn = document.createElement("button");
        minusBtn.textContent = "-";
        minusBtn.addEventListener("click", function() {
            item.qty--;
            if (item.qty === 0) {
                cart.splice(index, 1);
            }
            showCart();
        });

        // Quantity number between the buttons
        let qtyNumber = document.createElement("span");
        qtyNumber.textContent = item.qty;

        // Plus button: increase quantity by 1
        let plusBtn = document.createElement("button");
        plusBtn.textContent = "+";
        plusBtn.addEventListener("click", function() {
            item.qty++;
            showCart();
        });

        // Delete button (bin icon): remove this item, then redraw the list
        let removeBtn = document.createElement("button");
        removeBtn.className = "cart-remove";
        removeBtn.innerHTML = '<i class="bi bi-trash"></i>';
        removeBtn.addEventListener("click", function() {
            cart.splice(index, 1);
            showCart();
        });

        // Put everything together: buttons in the box, box in the row, row in the list
        qtyBox.appendChild(minusBtn);
        qtyBox.appendChild(qtyNumber);
        qtyBox.appendChild(plusBtn);
        controls.appendChild(qtyBox);
        controls.appendChild(removeBtn);
        li.appendChild(info);
        li.appendChild(controls);
        list.appendChild(li);

        // Add this item's price x quantity to the totals
        total = total + item.price * item.qty;
        count = count + item.qty;
    });

    // Show the total price and the quantity count on the page
    document.getElementById("cart-total").textContent = total;
    cartCount.textContent = count;
}

// 4. Add click event to every button
cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Increase cart items


        // Save the clicked product's name and price
        let card = button.closest(".product-card");
        let name = card.querySelector("h3").textContent;
        let priceText = card.querySelector(".product-bottom strong").textContent;
        let price = Number(priceText.replace("Rs. ", "").replace(",", ""));

        // Check if this product is already in the cart
        let existing = null;
        cart.forEach(function(item) {
            if (item.name === name) {
                existing = item;
            }
        });

        if (existing) {
            // Already in the cart: increase its quantity
            existing.qty++;
        } else {
            // New product: add it with quantity 1
            cart.push({ name: name, price: price, qty: 1 });
        }
        showCart();

        // Change button text
        // Show a tick for 1 second, then bring back the plus icon
        button.innerHTML = '<i class="bi bi-check-lg"></i>';

        setTimeout(function() {
            button.innerHTML = '<i class="bi bi-plus-lg"></i>';
        }, 1000);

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

// Filter the products and count the matches
function searchProducts() {
    let searchText = searchInput.value.trim().toLowerCase();
    let found = 0;

    productCards.forEach(function(card) {
        let name = card.querySelector("h3").textContent.toLowerCase();
        let category = card.querySelector(".product-category").textContent.toLowerCase();

        if (name.includes(searchText) || category.includes(searchText)) {
            card.style.setProperty("display", "", "important");
            found++;
        } else {
            card.style.setProperty("display", "none", "important");
        }
    });

    document.getElementById("no-results").hidden = found > 0;
}

// Search while typing
searchInput.addEventListener("input", searchProducts);

// Search button: filter the products, then scroll to them
let productsSection = document.getElementById("products");

function showResults() {
    searchProducts();
    productsSection.scrollIntoView({ behavior: "smooth" });
}

searchButton.addEventListener("click", showResults);

// Enter key: same action as the search button
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        showResults();
    }
});

// Newsletter: check the email when Subscribe is clicked
// Find the email box, the Subscribe button and the message line
let emailInput = document.querySelector(".newsletter-form input");
let subscribeButton = document.querySelector(".newsletter-form button");
let newsletterMsg = document.getElementById("newsletter-msg");

function subscribe() {
    // Read the email and remove extra spaces
    let email = emailInput.value.trim();

    // Position of "@" and of the last "." in the email
    let at = email.indexOf("@");
    let dot = email.lastIndexOf(".");

    if (email === "") {
        // Nothing typed
        newsletterMsg.textContent = "Please enter your email address.";
        newsletterMsg.style.color = "#ff9b9b";
    } else if (at < 1 || dot < at + 2 || dot === email.length - 1) {
        // "@" missing or first, "." missing or in the wrong place
        newsletterMsg.textContent = "Please enter a valid email address.";
        newsletterMsg.style.color = "#ff9b9b";
    } else {
        // Email looks correct
        newsletterMsg.textContent = "Thank you for subscribing!";
        newsletterMsg.style.color = "#E4C99A";
        emailInput.value = "";
    }
}

// Run subscribe when the button is clicked
subscribeButton.addEventListener("click", subscribe);

// Checkout: check the form and place the order
// Find the name box, address box, Place Order button and message line
let orderName = document.getElementById("order-name");
let orderAddress = document.getElementById("order-address");
let placeOrderButton = document.getElementById("place-order");
let orderMsg = document.getElementById("order-msg");

function placeOrder() {
    // Read the name and address and remove extra spaces
    let customer = orderName.value.trim();
    let address = orderAddress.value.trim();

    if (cart.length === 0) {
        // Nothing to order
        orderMsg.textContent = "Your cart is empty.";
        orderMsg.style.color = "#9C3D3D";
    } else if (customer === "" || address === "") {
        // Name or address missing
        orderMsg.textContent = "Please fill in your name and address.";
        orderMsg.style.color = "#9C3D3D";
    } else {
        // Order is fine: remember the total before clearing the cart
        let total = document.getElementById("cart-total").textContent;

        // Empty the cart and redraw it
        cart = [];
        showCart();

        // Clear the form and show a thank-you message
        orderName.value = "";
        orderAddress.value = "";
        orderMsg.textContent = "Order placed! Total: Rs. " + total + ". Thank you, " + customer + "!";
        orderMsg.style.color = "#2E7D32";
    }
}

// Run placeOrder when the button is clicked
placeOrderButton.addEventListener("click", placeOrder);

// Account: check the form, then show the user's name in the navbar
// Find the form boxes, the button, the message line and the navbar label
let accountName = document.getElementById("account-name");
let accountEmail = document.getElementById("account-email");
let accountPassword = document.getElementById("account-password");
let accountSubmit = document.getElementById("account-submit");
let accountMsg = document.getElementById("account-msg");
let accountLabel = document.getElementById("account-label");

function signIn() {
    // Read the three values and remove extra spaces from name and email
    let userName = accountName.value.trim();
    let email = accountEmail.value.trim();
    let password = accountPassword.value;

    // Position of "@" and of the last "." in the email
    let at = email.indexOf("@");
    let dot = email.lastIndexOf(".");

    if (userName === "" || email === "" || password === "") {
        // Something is empty
        accountMsg.textContent = "Please fill in all the fields.";
        accountMsg.style.color = "#9C3D3D";
    } else if (at < 1 || dot < at + 2 || dot === email.length - 1) {
        // Email is not in a correct shape
        accountMsg.textContent = "Please enter a valid email address.";
        accountMsg.style.color = "#9C3D3D";
    } else if (password.length < 6) {
        // Password is too short
        accountMsg.textContent = "Password must be at least 6 characters.";
        accountMsg.style.color = "#9C3D3D";
    } else {
        // All correct: show the name in the navbar
        accountLabel.textContent = "Hi, " + userName;

        // Clear the form and the message
        accountName.value = "";
        accountEmail.value = "";
        accountPassword.value = "";
        accountMsg.textContent = "";

        // Close the popup using Bootstrap's own function
        bootstrap.Modal.getOrCreateInstance(document.getElementById("accountModal")).hide();
    }
}

// Run signIn when the button is clicked
accountSubmit.addEventListener("click", signIn);