(function () {
    const STORAGE_KEY = "olu-music";
    const SRC = "assets/music/music.mp3";

    function loadState() {
        try {
            return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
        } catch {
            return {};
        }
    }

    function saveState(partial) {
        const next = { ...loadState(), ...partial };
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }

    const state = loadState();
    const audio = new Audio(SRC);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.35;

    if (typeof state.time === "number" && state.time > 0) {
        audio.currentTime = state.time;
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "music-toggle";
    btn.setAttribute("aria-label", "Play music");
    btn.innerHTML = `
        <span class="music-toggle-icon" aria-hidden="true">♪</span>
        <span class="music-toggle-label">Music</span>
    `;
    document.body.appendChild(btn);

    function setPlayingUI(playing) {
        btn.classList.toggle("is-playing", playing);
        btn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
        btn.querySelector(".music-toggle-label").textContent = playing ? "Pause" : "Music";
    }

    async function playMusic() {
        try {
            await audio.play();
            saveState({ playing: true });
            setPlayingUI(true);
            return true;
        } catch {
            saveState({ playing: false });
            setPlayingUI(false);
            return false;
        }
    }

    function pauseMusic() {
        audio.pause();
        saveState({ playing: false, time: audio.currentTime });
        setPlayingUI(false);
    }

    function toggleMusic() {
        if (audio.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    }

    btn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleMusic();
    });

    // Persist position while playing / leaving the page
    setInterval(() => {
        if (!audio.paused) {
            saveState({ playing: true, time: audio.currentTime });
        }
    }, 2000);

    window.addEventListener("beforeunload", () => {
        saveState({
            playing: !audio.paused,
            time: audio.currentTime,
        });
    });

    // Resume across chapters if user already started music
    if (state.playing) {
        playMusic();
    }

    // First meaningful click on the journey can start music gently
    const beginBtn = document.querySelector('.landing a[href="chapter1.html"] button, .landing a[href="chapter1.html"]');
    if (beginBtn) {
        beginBtn.addEventListener(
            "click",
            () => {
                if (audio.paused) {
                    playMusic();
                }
            },
            { once: true }
        );
    }

    // Expose tiny API if needed later
    window.UniverseMusic = {
        play: playMusic,
        pause: pauseMusic,
        toggle: toggleMusic,
        audio,
    };
})();
