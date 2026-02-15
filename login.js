// Generates a circular avatar image with initials and returns data URL
function generateAvatarDataUrl(name, size = 256) {
    const initials = (name || "?")
        .split(" ")
        .filter(Boolean)
        .map((s) => s[0].toUpperCase())
        .slice(0, 2)
        .join("");

    // pick a color based on name hash
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    const hue = Math.abs(hash) % 360;
    const bg = `hsl(${hue} 60% 40%)`;

    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");

    // background circle
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.fill();

    // initials
    ctx.fillStyle = "#ffffff";
    ctx.font = `${Math.floor(size * 0.36)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(initials || "?", size / 2, size / 2 + size * 0.02);

    return c.toDataURL("image/png");
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const profileImg = document.getElementById("profile-img");
    const greetingEl = document.getElementById("greeting");

    // show default avatar for Guest
    profileImg.src = generateAvatarDataUrl("Guest");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        if (!name || !email) return;

        // set avatar and greeting
        profileImg.src = generateAvatarDataUrl(name);
        greetingEl.textContent = `Hi, ${name}!`;

        // store team user info (optional) and show success state
        try { localStorage.setItem("team-user", JSON.stringify({ name, email })); } catch (err) { }

        // brief visual feedback: change button text then redirect back
        const btn = form.querySelector("button[type=submit]");
        const orig = btn.textContent;
        btn.textContent = "Signed in";
        btn.disabled = true;
        setTimeout(() => {
            // redirect to tasks hub after sign-in
            window.location.href = "tasks.html";
        }, 800);
    });
});
