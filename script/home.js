
/* =====================================
   1. MACHINE SUMMARY ELEMENTS
===================================== */

let summaryLink = document.getElementById("summary");

let summaryOverlay = document.getElementById("summary-overlay");

let closeSummary = document.getElementById("close-summary");

let closeSummaryBtn = document.getElementById("close-summary-btn");

let totalRevenueDisplay = document.getElementById("total-revenue");

let successfulSalesDisplay = document.getElementById("successful-sales");

let resetMachineBtn = document.getElementById("reset-machine-btn");


/* =====================================
   2. DISPLAY MACHINE SUMMARY
===================================== */

function displayMachineSummary() {

    let totalRevenue =
        Number(localStorage.getItem("totalRevenue")) || 0;

    let successfulSales =
        Number(localStorage.getItem("successfulSales")) || 0;

    totalRevenueDisplay.textContent = "₹" + totalRevenue;

    successfulSalesDisplay.textContent = successfulSales;

}


/* =====================================
   3. OPEN MACHINE SUMMARY
===================================== */

summaryLink.addEventListener("click", function(event) {

    event.preventDefault();

    displayMachineSummary();

    summaryOverlay.classList.add("show");

});


/* =====================================
   4. CLOSE MACHINE SUMMARY
===================================== */

closeSummary.addEventListener("click", function() {

    summaryOverlay.classList.remove("show");

});

closeSummaryBtn.addEventListener("click", function() {

    summaryOverlay.classList.remove("show");

});

summaryOverlay.addEventListener("click", function(event) {

    if (event.target === summaryOverlay) {

        summaryOverlay.classList.remove("show");

    }

});


/* =====================================
   5. WALLET ELEMENTS
===================================== */

let walletIconBtn = document.getElementById("wallet-icon-btn");

let walletOverlay = document.getElementById("wallet-overlay");

let closeWallet = document.getElementById("close-wallet");

let homeWalletBalance = document.getElementById("home-wallet-balance");

let walletPopupBalance = document.getElementById("wallet-popup-balance");

let walletTopupBtn = document.getElementById("wallet-topup-btn");

let walletStatusMessage = document.getElementById("wallet-status-message");


/* =====================================
   6. DISPLAY WALLET BALANCE
===================================== */

function displayWalletBalance() {

    let balance = getWalletBalance();

    // Display current balance

    homeWalletBalance.textContent = "₹" + balance;

    walletPopupBalance.textContent = "₹" + balance;


    // Check top-up availability

    if (canTopUp()) {

        walletTopupBtn.disabled = false;

        walletTopupBtn.innerHTML =
            '<i class="fa-solid fa-plus"></i> Top Up ₹100';

        walletStatusMessage.textContent =
            "You can add ₹100 to your wallet.";

    }

    else {

        walletTopupBtn.disabled = true;

        walletTopupBtn.textContent =
            "Maximum Balance Reached";

        walletStatusMessage.textContent =
            "Your wallet has reached its maximum balance of ₹1000.";

    }

}


/* =====================================
   7. OPEN WALLET POPUP
===================================== */

walletIconBtn.addEventListener("click", function() {
    console.log("Wallet icon clicked");

    displayWalletBalance();

    walletOverlay.classList.add("show");

});


/* =====================================
   8. CLOSE WALLET POPUP
===================================== */

closeWallet.addEventListener("click", function() {

    walletOverlay.classList.remove("show");

});

walletOverlay.addEventListener("click", function(event) {

    if (event.target === walletOverlay) {

        walletOverlay.classList.remove("show");

    }

});


/* =====================================
   9. WALLET TOP-UP
===================================== */

walletTopupBtn.addEventListener("click", function() {

    let result = topUpWallet();

    if (result.success) {

        displayWalletBalance();

        walletStatusMessage.textContent =
            "₹100 successfully added! Your new balance is ₹" +
            result.balance + ".";

    }

    else {

        walletStatusMessage.textContent = result.message;

    }

});


/* =====================================
   10. RESET MACHINE
===================================== */

resetMachineBtn.addEventListener("click", function() {

    let confirmReset = confirm(
        "Are you sure you want to reset the machine?\n\n" +
        "Revenue, sales, wallet balance and denomination quantities will return to their default values."
    );

    if (confirmReset) {

        // Reset revenue and sales

        localStorage.setItem("totalRevenue", 0);

        localStorage.setItem("successfulSales", 0);


        // Reset wallet balance

        updateWalletBalance(200);


        // Reset all product stock to initial quantities

        let initialProductStock = {
            1: 20,
            2: 10,
            3: 0,
            4: 15,
            5: 13,
            6: 10,
            7: 1,
            8: 20,
            9: 10,
            10: 17,
            11: 17,
            12: 0
        };

        localStorage.setItem(
            "productStock",
            JSON.stringify(initialProductStock)
        );



        // Remove selected product

        localStorage.removeItem("selectedProduct");


        // Update displays

        displayMachineSummary();

        displayWalletBalance();


        alert("SmartVend machine has been successfully reset!");

    }

});


/* =====================================
   11. ESCAPE KEY
===================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        summaryOverlay.classList.remove("show");

        walletOverlay.classList.remove("show");

    }

});


/* =====================================
   12. INITIAL WALLET DISPLAY
===================================== */

displayWalletBalance();

walletIconBtn.addEventListener("click", function() {

    displayWalletBalance();

    walletOverlay.classList.add("show");

});
