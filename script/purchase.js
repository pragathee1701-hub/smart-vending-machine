
/* =====================================
   1. SELECTED PRODUCT
===================================== */

// Get selected product from localStorage

let selectedProduct = JSON.parse(
    localStorage.getItem("selectedProduct")
);

// Select product display container

let productContainer = document.getElementById("Selected-product");

// Display selected product details

if (productContainer && selectedProduct) {

    productContainer.innerHTML = `
        <div class="selectedproduct-details">

            <img src="${selectedProduct.image}" width="120">

            <div class="product-details">

                <h3>${selectedProduct.name}</h3>

                <h2>₹${selectedProduct.price}</h2>

                <p>Selected Product</p>

            </div>

        </div>
    `;

}


/* =====================================
   2. PURCHASE PAGE ELEMENTS
===================================== */

let paymentAmount = document.getElementById("payment-amount");

let paymentStatus = document.getElementById("payment-status");

let purchaseBtn = document.getElementById("purchase-btn");

let cancelBtn = document.getElementById("cancel-btn");

let walletBalanceDisplay = document.getElementById("wallet-balance");

let walletStatus = document.getElementById("wallet-status");

let topupSection = document.getElementById("topup-section");

let walletTopupBtn = document.getElementById("wallet-topup-btn");


/* =====================================
   3. CHECK PRODUCT SELECTION
===================================== */

if (selectedProduct) {

    paymentAmount.disabled = false;

} else {

    paymentAmount.disabled = true;

    purchaseBtn.disabled = true;

    paymentStatus.textContent =
        "No product selected. Please select a product first.";

}


/* =====================================
   4. WALLET BALANCE DISPLAY
===================================== */

function displayPurchaseWalletBalance() {

    let balance = getWalletBalance();

    walletBalanceDisplay.textContent = "₹" + balance;

}


/* =====================================
   5. WALLET BALANCE VALIDATION
===================================== */

function validateWalletBalance() {

    let balance = getWalletBalance();

    let productPrice = Number(selectedProduct.price);

    // Display current wallet balance

    displayPurchaseWalletBalance();


    // Check whether wallet balance is insufficient

    if (balance < productPrice) {

        purchaseBtn.disabled = true;

        walletStatus.textContent =
            "Insufficient wallet balance.";

        topupSection.style.display = "block";

        return false;

    }

    else {

        walletStatus.textContent =
            "Your wallet balance is sufficient.";

        topupSection.style.display = "none";

        return true;

    }

}


/* =====================================
   6. AMOUNT VALIDATION
===================================== */

function validatePaymentAmount() {

    // Initially disable purchase button

    purchaseBtn.disabled = true;


    if (!selectedProduct) {

        return;

    }


    let enteredAmount = paymentAmount.value;

    let productPrice = Number(selectedProduct.price);


    // Check empty input

    if (enteredAmount === "") {

        paymentStatus.textContent =
            "Please enter the product amount.";

        return;

    }


    let amount = Number(enteredAmount);


    // Check invalid amount

    if (!Number.isInteger(amount) || amount <= 0) {

        paymentStatus.textContent =
            "Please enter a valid whole number.";

        return;

    }


    // Check less amount

    if (amount < productPrice) {

        paymentStatus.textContent =
            "Insufficient amount! Please enter ₹" +
            productPrice + ".";

        return;

    }


    // Check extra amount

    if (amount > productPrice) {

        paymentStatus.textContent =
            "You are entering extra money. Please enter exactly ₹" +
            productPrice + ".";

        return;

    }


    // Check exact amount

    if (amount === productPrice) {

        paymentStatus.textContent =
            "Exact amount entered!";

        // Check wallet balance

        let walletAvailable = validateWalletBalance();


       if (walletAvailable) {

    let stockAvailable = validateProductStock();

    if (stockAvailable) {

        purchaseBtn.disabled = false;

        paymentStatus.textContent =
            "Exact amount entered! Product is available. You can continue.";

    }

}

        else {

            purchaseBtn.disabled = true;

        }

    }

}


/* =====================================
   7. AMOUNT INPUT EVENT
===================================== */

paymentAmount.addEventListener("input", function() {

    validatePaymentAmount();

});


/* =====================================
   8. WALLET TOP-UP
===================================== */

walletTopupBtn.addEventListener("click", function() {

    // Add ₹100 to wallet

    let result = topUpWallet();


    if (result.success) {

        // Update wallet display

        displayPurchaseWalletBalance();

        // Recheck wallet balance

        validatePaymentAmount();

        walletStatus.textContent =
            "₹100 successfully added! Your new balance is ₹" +
            result.balance + ".";

    }

    else {

        walletStatus.textContent = result.message;

    }

});


/* =====================================
   9. INITIAL PAGE SETUP
===================================== */

// Display current wallet balance

displayPurchaseWalletBalance();

// Hide top-up section initially

topupSection.style.display = "none";

// Disable purchase button initially

purchaseBtn.disabled = true;

// Validate wallet if product exists

if (selectedProduct) {

    validateWalletBalance();

}


/* =====================================
   10. CANCEL PURCHASE
===================================== */

cancelBtn.addEventListener("click", function() {

    window.history.back();

});

/* =====================================
   3. PRODUCT STOCK STORAGE
===================================== */

let productStock = JSON.parse(
    localStorage.getItem("productStock")
) || {};

// Initialize stock for the selected product

if (selectedProduct) {

    let productId = selectedProduct.id;

    if (productStock[productId] === undefined) {

        productStock[productId] = selectedProduct.stock;

        localStorage.setItem(
            "productStock",
            JSON.stringify(productStock)
        );

    }

}

/* =====================================
   4. PRODUCT STOCK VALIDATION
===================================== */

function validateProductStock() {

    if (!selectedProduct) {

        return false;

    }

    let productId = selectedProduct.id;

    let availableStock = productStock[productId];


    // Check whether stock is available

    if (availableStock <= 0) {

        paymentStatus.textContent =
            "Sorry! This product is currently out of stock.";

        purchaseBtn.disabled = true;

        return false;

    }

    return true;

}

/* =====================================
   TOAST NOTIFICATION
===================================== */

let toastNotification =
    document.getElementById("toast-notification");

let toastTitle =
    document.getElementById("toast-title");

let toastMessage =
    document.getElementById("toast-message");

let toastBalance =
    document.getElementById("toast-balance");

let toastClose =
    document.getElementById("toast-close");


function showToast(title, message, balance) {

    toastTitle.textContent = title;

    toastMessage.textContent = message;

    toastBalance.textContent =
        "Remaining Wallet Balance: ₹" + balance;

    toastNotification.classList.add("show");

    setTimeout(function() {

        toastNotification.classList.remove("show");

    }, 4000);

}


toastClose.addEventListener("click", function() {

    toastNotification.classList.remove("show");

});

/* =====================================
   COMPLETE PURCHASE
===================================== */

function completePurchase() {

    let productPrice = Number(selectedProduct.price);

    // Deduct product price from wallet

    let result = deductWalletBalance(productPrice);

    if (!result.success) {

        showToast(
            "Purchase Failed!",
            "Insufficient wallet balance.",
            getWalletBalance()
        );

        displayPurchaseWalletBalance();

        return;

    }
    
 // 2. Deduct product stock

    let productId = selectedProduct.id;

    productStock[productId]--;

    localStorage.setItem(
        "productStock",
        JSON.stringify(productStock)
    );

    // Update machine revenue

let totalRevenue =
    Number(localStorage.getItem("totalRevenue")) || 0;

totalRevenue += productPrice;

localStorage.setItem("totalRevenue", totalRevenue);


// Update successful sales count

let successfulSales =
    Number(localStorage.getItem("successfulSales")) || 0;

successfulSales++;

localStorage.setItem("successfulSales", successfulSales);

    // Update wallet display

    displayPurchaseWalletBalance();

    // Show successful purchase notification

    showToast(
        "Purchase Successful!",
        selectedProduct.name + " purchased successfully. ₹" +
        productPrice + " deducted.",
        result.balance
    );

    // Disable further purchase

    purchaseBtn.disabled = true;

    paymentAmount.disabled = true;

    paymentStatus.textContent =
        "Your purchase has been completed successfully.";

}

/* =====================================
   PURCHASE BUTTON EVENT
===================================== */

purchaseBtn.addEventListener("click", function() {

    completePurchase();

});
