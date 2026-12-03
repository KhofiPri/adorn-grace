// ADORN GRACE - SHOPPING CART

let cart = JSON.parse(localStorage.getItem("adornCart")) || [];


// ADD PRODUCTS TO CART

function addToCart(name, price) {

    let existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();

    alert(name + " added to cart!");
}


// DISPLAY CART

function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let total = 0;
    let cartCount = 0;

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }
    localStorage.setItem("adornCart", JSON.stringify(cart));

    cart.forEach((item, index) => {

        let subtotal = item.price * item.quantity;

        total += subtotal;
        cartCount += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>Price: GH₵${item.price}</p>
                <div class="quantity-controls">
    <button onclick="changeQuantity(${index}, -1)">−</button>
    <span>${item.quantity}</span>
    <button onclick="changeQuantity(${index}, 1)">+</button>
</div>
                <p>Subtotal: GH₵${subtotal.toFixed(2)}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    let totalElement = document.getElementById("cart-total");
    let countElement = document.getElementById("cart-count");

    if (totalElement) {
        totalElement.innerText = total.toFixed(2);
    }

    if (countElement) {
        countElement.innerText = cartCount;
    }
}


// REMOVE PRODUCTS

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}


// WHATSAPP CHECKOUT

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("customer-name").value.trim();

    let phone = document.getElementById("customer-phone").value.trim();

    let location = document.getElementById("delivery-location").value.trim();
    let address = document.getElementById("delivery-address").value.trim();

    if (!name || !phone || !location || !address) {
        alert("Please complete your delivery details.");
        return;
    }

    let subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    let orderDetails = cart.map(item =>
        `${item.name} x ${item.quantity} = GH₵${item.price * item.quantity}`
    ).join("\n");

    let message = `NEW ADORN GRACE ORDER

CUSTOMER DETAILS
Name: ${name}
Phone: ${phone}
Delivery Location: ${location}
Full Address: ${address}

ORDER DETAILS
${orderDetails}

Product Subtotal: GH₵${subtotal.toFixed(2)}

DELIVERY
Delivery fee and final amount to be confirmed manually by ADORN GRACE.

PAYMENT DETAILS
MTN Mobile Money
Number: 0553263358
Account Name: Prince Otoo

Please confirm my delivery fee and final amount before payment.

Thank you!`;

    let whatsappURL =
        `https://wa.me/233553263358?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}


// PRODUCT CATEGORY AND SEARCH

let activeCategory = "all";

function filterCategory(category) {

    activeCategory = category;

    applyProductFilters();
}


function searchProducts() {

    applyProductFilters();
}


function applyProductFilters() {

    let searchElement = document.getElementById("product-search");

    if (!searchElement) return;

    let searchInput = searchElement.value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(product => {

        let heading = product.querySelector("h3");

        if (!heading) return;

        let productName = heading.innerText.toLowerCase();

        let category = product.dataset.category;

        let matchesCategory =
            activeCategory === "all" ||
            category === activeCategory;

        let matchesSearch =
            productName.includes(searchInput);

        product.style.display =
            matchesCategory && matchesSearch ? "block" : "none";
    });
}


// INITIALIZE CART

document.addEventListener("DOMContentLoaded", function() {
    displayCart();
});