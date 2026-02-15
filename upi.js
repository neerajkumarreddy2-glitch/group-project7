// Generate UPI string based on inputs
function generateUPIString(upiId, name, amount, ref) {
    let upiString = `upi://pay?pa=${encodeURIComponent(upiId)}`;

    if (name) upiString += `&pn=${encodeURIComponent(name)}`;
    if (amount) upiString += `&am=${amount}`;
    if (ref) upiString += `&tn=${encodeURIComponent(ref)}`;

    return upiString;
}

// Generate and display QR code
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("upi-form");
    const qrSection = document.getElementById("qr-section");
    const qrcodeDiv = document.getElementById("qrcode");
    const upiStringDiv = document.getElementById("upi-string");
    const downloadBtn = document.getElementById("download-btn");

    let currentQR = null;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const upiId = document.getElementById("upi-id").value.trim();
        const name = document.getElementById("recipient-name").value.trim();
        const amount = document.getElementById("upi-amount").value;
        const ref = document.getElementById("upi-ref").value.trim();

        if (!upiId) {
            alert("Please enter a valid UPI ID");
            return;
        }

        const upiString = generateUPIString(upiId, name, amount, ref);

        // Clear previous QR
        qrcodeDiv.innerHTML = "";

        // Generate new QR code
        currentQR = new QRCode(qrcodeDiv, {
            text: upiString,
            width: 280,
            height: 280,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H,
        });

        // Display UPI string
        upiStringDiv.textContent = upiString;

        // Show QR section
        qrSection.style.display = "block";
    });

    // Download QR code
    downloadBtn.addEventListener("click", () => {
        const canvas = qrcodeDiv.querySelector("canvas");
        if (!canvas) return;

        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = `upi-qr-${Date.now()}.png`;
        link.click();
    });
});
