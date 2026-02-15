const SPLIT_STORAGE_KEY = "split-bill-data";
let splits = [];

// Load from localStorage
function loadSplits() {
    const data = localStorage.getItem(SPLIT_STORAGE_KEY);
    if (!data) return;
    try {
        splits = JSON.parse(data);
    } catch (e) {
        splits = [];
    }
}

// Save to localStorage
function saveSplits() {
    localStorage.setItem(SPLIT_STORAGE_KEY, JSON.stringify(splits));
}

// Format currency
function formatCurrency(amount) {
    return "₹" + amount.toFixed(2);
}

// Render splits
function renderSplits() {
    const list = document.getElementById("splits-list");
    list.innerHTML = "";

    if (splits.length === 0) {
        list.innerHTML = "<p style='color: #9ca3af;'>No splits recorded yet</p>";
        return;
    }

    splits
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .forEach((split, idx) => {
            const perPerson = (split.amount / split.members.length).toFixed(2);

            let html = `
                <div style="background: #1f2937; padding: 12px; border-radius: 8px; margin-bottom: 12px; border: 1px solid #374151;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                        <strong>${split.description}</strong>
                        <strong>${formatCurrency(split.amount)}</strong>
                    </div>
                    <p style="font-size: 0.85rem; color: #9ca3af; margin: 4px 0;">Paid by: <strong>${split.paidBy}</strong></p>
                    <p style="font-size: 0.85rem; color: #9ca3af; margin: 4px 0;">Each pays: <strong>${formatCurrency(perPerson)}</strong></p>
                    <p style="font-size: 0.85rem; color: #9ca3af; margin: 4px 0; margin-bottom: 8px;">Members: ${split.members.join(", ")}</p>
                    <button class="delete-btn" onclick="deleteSplit(${idx})">Delete</button>
                </div>
            `;
            list.innerHTML += html;
        });
}

// Delete split
function deleteSplit(idx) {
    splits.splice(idx, 1);
    saveSplits();
    renderSplits();
}

// Add split
document.addEventListener("DOMContentLoaded", () => {
    loadSplits();
    renderSplits();

    const form = document.getElementById("split-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const description = document.getElementById("split-description").value.trim();
        const amount = parseFloat(document.getElementById("split-amount").value);
        const paidBy = document.getElementById("paid-by").value.trim();
        const membersInput = document.getElementById("split-members").value.trim();

        if (!description || !amount || !paidBy || !membersInput) {
            alert("Please fill in all fields");
            return;
        }

        const members = membersInput
            .split(",")
            .map((m) => m.trim())
            .filter((m) => m.length > 0);

        if (members.length < 2) {
            alert("Please enter at least 2 members");
            return;
        }

        const split = {
            description,
            amount,
            paidBy,
            members,
            date: new Date().toISOString(),
        };

        splits.push(split);
        saveSplits();
        renderSplits();
        form.reset();
    });
});
