export function startSnow() {
    const snow = () => {
        const flake = document.createElement("div");
        flake.className = "snowflake";
        flake.textContent = "❄";
        flake.style.left = Math.random() * window.innerWidth + "px";
        flake.style.animationDuration = (3 + Math.random() * 5) + "s";
        flake.style.fontSize = (10 + Math.random() * 20) + "px";
        document.body.appendChild(flake);
        setTimeout(() => flake.remove(), 8000);
    };

    setInterval(snow, 200);
}