(function () {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const txLines = document.querySelectorAll(".memory-header .tx-line");
    const universe = document.querySelector(".universe");
    const fadeLines = document.querySelectorAll(".memory-letter .fade-line");
    const letter = document.getElementById("letter");

    function revealHeaders() {
        txLines.forEach((el) => {
            if (prefersReduced) {
                el.classList.add("is-visible");
                return;
            }
            const delay = Number(el.dataset.delay) || 0;
            setTimeout(() => el.classList.add("is-visible"), delay);
        });
    }

    function startConnection() {
        if (!universe) return;
        const delay = prefersReduced ? 0 : 2200;
        setTimeout(() => {
            universe.classList.add("is-active");
        }, delay);
    }

    function observeLetter() {
        if (prefersReduced) {
            fadeLines.forEach((el) => el.classList.add("is-visible"));
            if (letter) letter.classList.add("is-ready");
            return;
        }

        setTimeout(() => {
            if (letter) letter.classList.add("is-ready");
        }, 4200);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                threshold: 0.2,
                rootMargin: "0px 0px -8% 0px",
            }
        );

        fadeLines.forEach((el, index) => {
            el.style.transitionDelay = `${Math.min(index * 0.14, 0.7)}s`;
            observer.observe(el);
        });
    }

    revealHeaders();
    startConnection();
    observeLetter();
})();
