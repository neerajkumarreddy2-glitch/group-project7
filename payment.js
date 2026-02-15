const PAYMENT_STORAGE_KEY = "payment-tracker-data";
let payments = [];

// Load from localStorage
function loadPayments() {
    const data = localStorage.getItem(PAYMENT_STORAGE_KEY);
    if (!data) return;
    try {
        payments = JSON.parse(data);
    } catch (e) {
        payments = [];
    }
}

// Save to localStorage
function savePayments() {
    localStorage.setItem(PAYMENT_STORAGE_KEY, JSON.stringify(payments));
}

// Format currency
function formatCurrency(amount) {
    return "₹" + amount.toFixed(2);
}

// Render payment table
function renderPaymentTable() {
    const tableBody = document.getElementById("payment-table-body");
    tableBody.innerHTML = "";

    payments
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .forEach((p) => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${p.method}</td>
                <td>${p.recipient}</td>
                <td>${formatCurrency(p.amount)}</td>
                <td>${p.description}</td>
                <td>${p.date}</td>
                <td><button class="delete-btn" onclick="deletePayment('${p.id}')">Delete</button></td>
            `;

            tableBody.appendChild(tr);
        });
}

// Render summary
function renderPaymentSummary() {
    const total = payments.reduce((sum, p) => sum + p.amount, 0);
    document.getElementById("total-payments").textContent = formatCurrency(total);
    document.getElementById("payment-count").textContent = payments.length;
}

// Delete payment
function deletePayment(id) {
    payments = payments.filter((p) => p.id !== id);
    savePayments();
    renderPaymentTable();
    renderPaymentSummary();
}

// Add payment
document.addEventListener("DOMContentLoaded", () => {
    loadPayments();
    renderPaymentTable();
    renderPaymentSummary();

    const form = document.getElementById("payment-form");
    const dateInput = document.getElementById("date");

    // Set default date to today
    const today = new Date().toISOString().slice(0, 10);
    dateInput.value = today;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const method = document.getElementById("method").value;
        const amount = parseFloat(document.getElementById("amount").value);
        const recipient = document.getElementById("recipient").value.trim();
        const description = document.getElementById("description").value.trim();
        const date = dateInput.value;

        if (!method || !amount || !recipient || !description || !date) {
            alert("Please fill in all fields");
            return;
        }

        const payment = {
            id: Date.now().toString(),
            method,
            amount,
            recipient,
            description,
            date,
        };

        payments.push(payment);
        savePayments();
        renderPaymentTable();
        renderPaymentSummary();
        form.reset();
        dateInput.value = today;
    });
});
