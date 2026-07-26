(function () {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const txLines = document.querySelectorAll(".memory-header .tx-line");
    const bubbles = document.querySelectorAll(".chat-bubble");
    const typingIndicator = document.querySelector(".typing-indicator");
    const fadeLines = document.querySelectorAll(".memory-letter .fade-line");
    const letter = document.getElementById("letter");

    function wait(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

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

    function typeText(bubble, text) {
        return new Promise((resolve) => {
            const textEl = bubble.querySelector(".chat-text");
            const cursor = bubble.querySelector(".chat-cursor");

            bubble.setAttribute("aria-hidden", "false");
            bubble.classList.add("is-visible", "is-typing");
            textEl.textContent = "";

            if (prefersReduced) {
                textEl.textContent = text;
                bubble.classList.remove("is-typing");
                resolve();
                return;
            }

            let i = 0;
            const speed = 38;

            const timer = setInterval(() => {
                textEl.textContent = text.slice(0, i + 1);
                i += 1;

                if (i >= text.length) {
                    clearInterval(timer);
                    bubble.classList.remove("is-typing");
                    if (cursor) cursor.style.opacity = "0";
                    resolve();
                }
            }, speed);
        });
    }

    function showTypingIndicator(show) {
        if (!typingIndicator) return;
        typingIndicator.setAttribute("aria-hidden", show ? "false" : "true");
        typingIndicator.classList.toggle("is-visible", show);
    }

    function observeLetter() {
        if (prefersReduced) {
            fadeLines.forEach((el) => el.classList.add("is-visible"));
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
                threshold: 0.2,
                rootMargin: "0px 0px -8% 0px",
            }
        );

        fadeLines.forEach((el, index) => {
            el.style.transitionDelay = `${Math.min(index * 0.14, 0.7)}s`;
            observer.observe(el);
        });
    }

    async function playConversation() {
        const first = bubbles[0];
        const second = bubbles[1];

        if (!first || !second) return;

        // Let the header settle, then replay the chat like a memory
        await wait(prefersReduced ? 0 : 2800);

        await typeText(first, first.dataset.message || "");
        await wait(prefersReduced ? 0 : 1400);

        showTypingIndicator(true);
        await wait(prefersReduced ? 0 : 1100);
        showTypingIndicator(false);

        await typeText(second, second.dataset.message || "");
        await wait(prefersReduced ? 0 : 900);

        if (letter) {
            letter.classList.add("is-ready");
            observeLetter();

            if (!prefersReduced) {
                letter.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }
    }

    revealHeaders();
    playConversation();
})();
