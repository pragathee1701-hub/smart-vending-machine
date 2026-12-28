// Initial wallet balance
const INITIAL_BALANCE = 200;

// Fixed top-up amount
const TOPUP_AMOUNT = 100;

// Maximum wallet balance
const MAX_WALLET_BALANCE = 1000;

// Get wallet balance
function getWalletBalance() {

    let balance = localStorage.getItem("walletBalance");

    // Create initial balance for a new user
    if (balance === null) {
        localStorage.setItem("walletBalance", INITIAL_BALANCE);
        return INITIAL_BALANCE;
    }

    return Number(balance);
}

// Update wallet balance
function updateWalletBalance(amount) {
    localStorage.setItem("walletBalance", amount);
}

// Check whether top-up is possible
function canTopUp() {

    let balance = getWalletBalance();

    return balance + TOPUP_AMOUNT <= MAX_WALLET_BALANCE;
}

// Add money to wallet
function topUpWallet() {

    let balance = getWalletBalance();

    if (!canTopUp()) {
        return {
            success: false,
            message: "Maximum wallet balance reached. Top-up is not available."
        };
    }

    let newBalance = balance + TOPUP_AMOUNT;

    updateWalletBalance(newBalance);

    return {
        success: true,
        balance: newBalance,
        message: "₹100 successfully added to your wallet!"
    };
}

// Check whether the user can purchase a product
function checkWalletBalance(productPrice) {

    let balance = getWalletBalance();

    return balance >= productPrice;
}

// Deduct product price after successful purchase
function deductWalletBalance(productPrice) {

    let balance = getWalletBalance();

    if (balance < productPrice) {
        return {
            success: false,
            message: "Insufficient wallet balance."
        };
    }

    let remainingBalance = balance - productPrice;

    updateWalletBalance(remainingBalance);

    return {
        success: true,
        balance: remainingBalance,
        deducted: productPrice
    };
}
console.log(typeof getWalletBalance);

