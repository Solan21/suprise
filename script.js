/* ===============================
   STEP REFERENCES
================================= */
const steps = {
    step1: document.getElementById("step1"),
    stepNo: document.getElementById("step-no"),
    step2: document.getElementById("step2"),
    step3: document.getElementById("step3"),
    finalContent: document.getElementById("finalContent"),
    finalStep: document.getElementById("finalStep")
};

/* ===============================
   SHOW FUNCTION
================================= */
function show(stepId) {

    Object.values(steps).forEach(section => {
        section.classList.add("hidden");
    });

    steps[stepId].classList.remove("hidden");

    // Petals only on Page 3
    if (stepId === "step3") {
        startPetals();
    } else {
        stopPetals();
    }
}

/* ===============================
   BUTTON NAVIGATION
================================= */
document.getElementById("yesBtn").onclick = () => show("step2");
document.getElementById("noBtn").onclick = () => show("stepNo");
document.getElementById("proceedBtn").onclick = () => show("step3");

document.getElementById("finalBtn").onclick = () => {
    show("finalContent");
    startTyping();
};

function resetPage() {
    show("step1");
}

/* ===============================
   NO BUTTON ESCAPE ANIMATION
================================= */
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseenter", () => {
    const randomX = Math.floor(Math.random() * 200) - 100;
    const randomY = Math.floor(Math.random() * 200) - 100;

    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
});

/* ===============================
   TYPING EFFECT
================================= */
async function typeWriter(id, text) {
    const el = document.getElementById(id);
    el.innerHTML = "";

    for (let i = 0; i < text.length; i++) {
        el.innerHTML += text.charAt(i);
        await new Promise(resolve => setTimeout(resolve, 35));
    }
}

async function startTyping() {

    await typeWriter(
        "type1",
        "This is for the love I never planned but somehow found in you. It grew quietly, softly, and beautifully."
    );

    await typeWriter(
        "type2",
        "This is for the care I feel for you — the kind that shows up in small ways and makes everything feel warmer."
    );

    await typeWriter(
        "type3",
        "And I just needed you to know… you mean everything to me. 💖"
    );

    // Auto move to final page after 4 seconds
    setTimeout(() => {
        show("finalStep");
    }, 4000);
}

/* ===============================
   PETALS ANIMATION (PAGE 3 ONLY)
================================= */
let petalInterval;

function startPetals() {

    stopPetals(); // prevent duplicate intervals

    petalInterval = setInterval(() => {

        const petal = document.createElement("div");
        petal.classList.add("petal");
        petal.innerHTML = "🌸";

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.animationDuration =
            (Math.random() * 3 + 3) + "s";

        document.body.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 6000);

    }, 400);
}

function stopPetals() {
    clearInterval(petalInterval);
}

/* ===============================
   MUSIC TOGGLE + 4 MIN LIMIT
================================= */
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicTimer;

musicBtn.addEventListener("click", function () {

    if (music.paused) {

        music.play()
            .then(() => {

                musicBtn.innerText = "⏸ Pause Song";

                // Clear previous timer
                clearTimeout(musicTimer);

                // Stop after 4 minutes (240000ms)
                musicTimer = setTimeout(() => {
                    music.pause();
                    music.currentTime = 0;
                    musicBtn.innerText = "🎵 Play Song";
                }, 240000);

            })
            .catch(error => {
                console.log("Playback failed:", error);
            });

    } else {

        music.pause();
        musicBtn.innerText = "🎵 Play Song";
        clearTimeout(musicTimer);
    }

});

/* ===============================
   AUTO PLAY AFTER FIRST CLICK
================================= */
document.body.addEventListener("click", function () {
    if (music.paused) {
        music.play().catch(() => {});
    }
}, { once: true });
