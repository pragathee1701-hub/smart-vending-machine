
// =====================================
// 1. PRODUCTS DATA
// =====================================

let products = [
    {
        id: 1,
        name: "Coca Cola",
        price: 40,
        image: "../assests/cocacola.jpg",
        stock: 20
    },
    {
        id: 2,
        name: "Lays Chips",
        price: 20,
        image: "../assests/potatao-chips.jpg",
        stock: 10
    },
    {
        id: 3,
        name: "Chocolate",
        price: 30,
        image: "../assests/chocolate.jpg",
        stock: 0
    },
    {
        id: 4,
        name: "Orange Juice",
        price: 50,
        image: "../assests/juice-orange.webp",
        stock: 15
    },
    {
        id: 5,
        name: "Cup Cake",
        price: 20,
        image: "../assests/cupcake.jpg",
        stock: 13
    },
    {
        id: 6,
        name: "Fanta",
        price: 20,
        image: "../assests/fanta.jpg",
        stock: 10
    },
    {
        id: 7,
        name: "Good day ",
        price: 20,
        image: "../assests/goodday.jpg",
        stock: 1
    },
    {
        id: 8,
        name: "7 UP",
        price: 10,
        image: "../assests/7up.jpg",
        stock: 20
    },
    {
        id: 9,
        name: "Bingo",
        price: 10,
        image: "../assests/bingo-original.webp",
        stock: 10
    },
    {
        id: 10,
        name: "Choco Waffle",
        price: 50,
        image: "../assests/light-crunchy-waffle-chips.jpg",
        stock: 17
    },
    {
        id: 11,
        name: "Dal Crysp",
        price: 30,
        image: "../assests/dal-chrysp.jpg",
        stock: 17
    },
    {
        id: 12,
        name: "Bourbon",
        price: 40,
        image: "../assests/bourbon.jpeg",
        stock: 0
    }
];


// =====================================
// 2. INITIALIZE PRODUCT STOCK
// =====================================

let productStock = JSON.parse(
    localStorage.getItem("productStock")
);

// Initialize stock for first-time users

if (productStock === null) {

    productStock = {};

    products.forEach(function(product) {

        productStock[product.id] = product.stock;

    });

    localStorage.setItem(
        "productStock",
        JSON.stringify(productStock)
    );

}


// =====================================
// 3. SELECT PRODUCT CONTAINER
// =====================================

let container = document.getElementById("product-containers");


// =====================================
// 4. DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    // Get the latest stock from localStorage

    productStock = JSON.parse(
        localStorage.getItem("productStock")
    ) || {};

    // Clear existing product cards

    container.innerHTML = "";

    // Display all products

    products.forEach(function(product) {

        let availableStock = productStock[product.id];

        // Check stock availability

        let stockStatus = availableStock > 0
            ? `<i class="fa-solid fa-circle-check"></i> In Stock (${availableStock})`
            : `<i class="fa-solid fa-circle-xmark"></i> Out of Stock`;

        // Display product card

        container.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p class="price">₹${product.price}</p>

                <p class="stock-status available-stock">
                    ${stockStatus}
                </p>

                <button onclick="buyProduct(${product.id})"
                    ${availableStock <= 0 ? "disabled" : ""}>
                    Buy Now
                </button>

            </div>
        `;

    });

}


// =====================================
// 5. BUY PRODUCT
// =====================================

function buyProduct(id) {

    let selectedProduct = products.find(function(product) {

        return product.id === id;

    });

    // Get the latest stock before navigating

    productStock = JSON.parse(
        localStorage.getItem("productStock")
    ) || {};

    // Prevent purchasing unavailable products

    if (!selectedProduct || productStock[id] <= 0) {

        alert("Sorry! This product is out of stock.");

        displayProducts();

        return;

    }

    localStorage.setItem(
        "selectedProduct",
        JSON.stringify(selectedProduct)
    );

    window.location.href = "purchase.html";

}


// =====================================
// 6. INITIAL PRODUCT DISPLAY
// =====================================

displayProducts();


// =====================================
// 7. UPDATE STOCK WHEN RETURNING
// =====================================

window.addEventListener("pageshow", function() {

    displayProducts();

});
