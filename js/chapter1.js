(function () {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const transmission = document.getElementById("transmission");
    const letter = document.getElementById("letter");
    const scrollCue = document.querySelector(".scroll-cue");
    const txLines = document.querySelectorAll(".tx-line");
    const fadeLines = document.querySelectorAll(".fade-line");

    function revealTransmission() {
        txLines.forEach((el) => {
            if (prefersReduced) {
                el.classList.add("is-visible");
                return;
            }
            const delay = Number(el.dataset.delay) || 0;
            setTimeout(() => el.classList.add("is-visible"), delay);
        });
    }

    function scrollToLetter() {
        letter.scrollIntoView({
            behavior: prefersReduced ? "auto" : "smooth",
            block: "start",
        });
    }

    if (scrollCue) {
        scrollCue.addEventListener("click", scrollToLetter);
    }

    if (prefersReduced) {
        fadeLines.forEach((el) => el.classList.add("is-visible"));
    } else {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                root: null,
                threshold: 0.2,
                rootMargin: "0px 0px -8% 0px",
            }
        );

        fadeLines.forEach((el, index) => {
            el.style.transitionDelay = `${Math.min(index * 0.12, 0.72)}s`;
            observer.observe(el);
        });
    }

    if (transmission) {
        revealTransmission();
    }
})();
