(function () {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const button = document.getElementById("letter-button");
    const envelopeScene = document.getElementById("envelope-scene");
    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letter");
    const ending = document.getElementById("ending");
    const lines = () => letter.querySelectorAll(".letter-line");

    if (!button || !letter) return;

    let opening = false;

    function wait(ms) {
        return new Promise((resolve) => setTimeout(resolve, prefersReduced ? 0 : ms));
    }

    function scrollToLetter() {
        const top = letter.getBoundingClientRect().top + window.scrollY - 48;
        window.scrollTo({
            top: Math.max(top, 0),
            behavior: prefersReduced ? "auto" : "smooth",
        });
    }

    async function revealLines() {
        const items = lines();

        if (prefersReduced) {
            items.forEach((el) => el.classList.add("is-visible"));
            return;
        }

        for (let i = 0; i < items.length; i++) {
            items[i].classList.add("is-visible");
            await wait(i === 0 ? 280 : 220);
        }
    }

    async function openLetter() {
        if (opening) return;
        opening = true;
        button.disabled = true;

        if (envelope) {
            envelope.classList.add("is-opening");
        }

        button.classList.add("is-fading");
        await wait(450);

        button.classList.add("is-hidden");

        if (envelope) {
            envelope.classList.add("is-open");
        }

        await wait(700);

        letter.hidden = false;
        // Force reflow so the open transition plays
        void letter.offsetWidth;
        letter.classList.add("is-open");

        if (envelopeScene) {
            envelopeScene.classList.add("is-done");
        }

        await wait(200);
        scrollToLetter();

        await wait(500);
        await revealLines();

        if (ending) {
            await wait(900);
            ending.hidden = false;
            requestAnimationFrame(() => {
                ending.classList.add("is-visible");
            });
        }
    }

    button.addEventListener("click", openLetter);
})();
