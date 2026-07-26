(function () {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const txLines = document.querySelectorAll(".memory-header .tx-line");
    const cards = document.querySelectorAll(".memory-card");
    const endingLines = document.querySelectorAll(".ending .fade-line");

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

    function observeReveal(elements, options = {}) {
        if (prefersReduced) {
            elements.forEach((el) => el.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                threshold: options.threshold ?? 0.45,
                rootMargin: options.rootMargin ?? "0px",
            }
        );

        elements.forEach((el) => observer.observe(el));
    }

    cards.forEach((card) => {
        card.addEventListener("click", () => {
            const isTouch =
                window.matchMedia("(hover: none)").matches ||
                "ontouchstart" in window;
            if (!isTouch) return;
            card.classList.toggle("is-open");
        });
    });

    revealHeaders();
    observeReveal(cards, { threshold: 0.4 });
    endingLines.forEach((el, index) => {
        el.style.transitionDelay = `${Math.min(index * 0.16, 0.64)}s`;
    });
    observeReveal(endingLines, { threshold: 0.3 });
})();
