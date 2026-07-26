const stars = document.querySelector(".stars");

for (let i = 0; i < 150; i++) {
    const star = document.createElement("span");
    const isSparkle = Math.random() < 0.12;
    const size = isSparkle
        ? Math.random() * 6 + 6
        : Math.random() * 2 + 1;

    star.className = isSparkle ? "star sparkle" : "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.animationDuration = Math.random() * 3 + 2 + "s";
    star.style.animationDelay = Math.random() * 4 + "s";

    stars.appendChild(star);
}
