let userName = prompt("Welcome to MoneyTrack! What is your name?");
let initialBalanceInput = prompt("What is your starting wallet balance / total income?");
let totalIncome = parseFloat(initialBalanceInput) || 0; 
let totalExpense = 0;
let remainingBudget = totalIncome;
if (userName) {
    document.getElementById("welcome-title").innerText = `${userName}'s Dashboard`;
}
document.getElementById("total-income").innerText = `$${totalIncome.toFixed(2)}`;
document.getElementById("total-expense").innerText = `$${totalExpense.toFixed(2)}`;
document.getElementById("remaining-budget").innerText = `$${remainingBudget.toFixed(2)}`;
document.getElementById("add-btn").addEventListener("click", function() {
    let type = prompt("Is this an 'income' or 'expense'? (Type exactly: income / expense)").toLowerCase().trim();
    if (type !== "income" && type !== "expense") {
        alert("Invalid transaction type! Please type either 'income' or 'expense'.");
        return; 
    }
    let title = "";
    let amountInput = "";
    let colorClass = "";
    let prefixSign = "";
    if (type === "income") {
        title = prompt("What is the source of this income? (e.g., Salary, Freelance, Bonus)");
        amountInput = prompt("Enter the income amount:");
        let amount = parseFloat(amountInput) || 0;
        if (title && amount > 0) {
            totalIncome = totalIncome + amount;
            colorClass = "income-amt"; 
            prefixSign = "+";
            let iconSymbol = getSmartIcon(title, type);
            updateDashboardAndList(title, amount, colorClass, iconSymbol, prefixSign);
        } else {
            alert("Canceled. Please enter a valid source and amount.");
        }
    } else if (type === "expense") {
        title = prompt("What is the source/category of this expense? (e.g., Swiggy, Uber, Rent, Netflix)");
        amountInput = prompt("Enter the expense amount:");
        let amount = parseFloat(amountInput) || 0;
        if (title && amount > 0) {
            totalExpense = totalExpense + amount;
            colorClass = "expense-amt"; 
            prefixSign = "-";
            let iconSymbol = getSmartIcon(title, type);        
            updateDashboardAndList(title, amount, colorClass, iconSymbol, prefixSign);
        } else {
            alert("Canceled. Please enter a valid source and amount.");
        }
    }
});
function getSmartIcon(title, type) {
    let text = title.toLowerCase();
    if (type === "expense") {
        if (text.includes("swiggy") || text.includes("zomato") || text.includes("food") || text.includes("hotel") || text.includes("dinner")) {
            return "🍔";
        }
        if (text.includes("uber") || text.includes("ola") || text.includes("auto") || text.includes("petrol") || text.includes("cab") || text.includes("travel")) {
            return "🚗";
        }
        if (text.includes("netflix") || text.includes("spotify") || text.includes("recharge") || text.includes("prime")) {
            return "🎵";
        }
        if (text.includes("rent") || text.includes("room") || text.includes("bill")) {
            return "🏠";
        }
        if (text.includes("clothes") || text.includes("shopping") || text.includes("myntra") || text.includes("amazon")) {
            return "🛍️";
        }
        return "💸"; // Default clean icon for other expenses
    } 
    if (type === "income") {
        if (text.includes("salary") || text.includes("job") || text.includes("paycheck")) {
            return "💼";
        }
        if (text.includes("freelance") || text.includes("crypto") || text.includes("profit") || text.includes("stocks")) {
            return "📈";
        }
        if (text.includes("gift") || text.includes("bonus") || text.includes("reward")) {
            return "🎁";
        }
        return "💰"; // Default clean icon for other incomes
    }
}
function updateDashboardAndList(title, amount, colorClass, iconSymbol, prefixSign) {
    remainingBudget = totalIncome - totalExpense;
    document.getElementById("total-income").innerText = `$${totalIncome.toFixed(2)}`;
    document.getElementById("total-expense").innerText = `$${totalExpense.toFixed(2)}`;
    document.getElementById("remaining-budget").innerText = `$${remainingBudget.toFixed(2)}`;
    let transactionList = document.getElementById("transaction-list");
    let newRowHTML = `
        <div class="transaction">
            <div class="left">
                <div class="icon grey-bg">${iconSymbol}</div>
                <div class="details">
                    <h3>${title}</h3>
                    <p>Just now</p>
                </div>
            </div>
            <span class="pay-method"><span class="material-symbols-outlined">payments</span> Cash payment</span>
            <h3 class="amount ${colorClass}">${prefixSign}$${amount.toFixed(2)}</h3>
        </div>
    `;
    transactionList.insertAdjacentHTML('afterbegin', newRowHTML);
}