/* ===================================================== */
/* ELEMENT REFERENCES                                    */
/* ===================================================== */

const scenes = document.querySelectorAll(".scene");
const dots = document.querySelectorAll(".progress-dot");
const startBtn = document.getElementById("startBtn");
const bgMusic = document.getElementById("bgMusic");
const sparkleLayer = document.getElementById("sparkle-layer");

/* ===================================================== */
/* GLOBAL STATE VARIABLES                                */
/* ===================================================== */

let currentScene = 0;
const SCENE_DURATION = 15000;  // 15 seconds per scene
let interval = null;
let sparkleInterval = null;

/* ===================================================== */
/* SPARKLE EFFECT LOGIC                                  */
/* ===================================================== */

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.innerText = "✨";

    sparkle.style.position = "absolute";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = "110vh";

    sparkle.style.fontSize = (12 + Math.random() * 18) + "px";
    sparkle.style.opacity = "0.7";
    sparkle.style.pointerEvents = "none";
    sparkle.style.animation = "sparkleMove 14s linear forwards";

    sparkleLayer.appendChild(sparkle);

    setTimeout(function () {
        sparkle.remove();
    }, 15000);
}

/* Inject sparkle animation */
const sparkleStyle = document.createElement("style");

sparkleStyle.innerHTML = `
@keyframes sparkleMove {
    from {
        transform: translateY(0);
        opacity: 0.8;
    }
    to {
        transform: translateY(-140vh);
        opacity: 0;
    }
}
`;

document.head.appendChild(sparkleStyle);

/* Start sparkle generator */
function startSparkles() {
    sparkleInterval = setInterval(function () {
        createSparkle();
    }, 400);
}

/* Stop sparkle generator */
function stopSparkles() {
    if (sparkleInterval !== null) {
        clearInterval(sparkleInterval);
        sparkleInterval = null;
    }
    sparkleLayer.innerHTML = "";
}

/* ===================================================== */
/* PROGRESS DOT CONTROL                                  */
/* ===================================================== */

function updateDots(index) {

    dots.forEach(function (dot) {
        dot.classList.remove("active");
    });

    if (dots[index]) {
        dots[index].classList.add("active");
    }
}

/* ===================================================== */
/* SCENE CONTROL                                         */
/* ===================================================== */

function showScene(index) {

    scenes.forEach(function (scene) {
        scene.classList.remove("active");
    });

    if (scenes[index]) {
        scenes[index].classList.add("active");
        updateDots(index);
    }
}

/* ===================================================== */
/* MAIN FLOW CONTROL                                     */
/* ===================================================== */

function startFlow() {

    /* Prevent multiple start clicks */
    if (interval !== null) {
        return;
    }

    /* Reset music */
    bgMusic.currentTime = 0;
    bgMusic.volume = 0.35;
    bgMusic.play();

    /* Start sparkle animation */
    startSparkles();

    /* Move to first real scene */
    currentScene = 1;
    showScene(currentScene);

    /* Scene interval */
    interval = setInterval(function () {

        currentScene++;

        if (currentScene < scenes.length) {

            showScene(currentScene);

        } else {

            clearInterval(interval);
            interval = null;

            stopSparkles();
            fadeOutMusic();
        }

    }, SCENE_DURATION);
}

/* ===================================================== */
/* MUSIC FADE OUT                                        */
/* ===================================================== */

function fadeOutMusic() {

    let currentVolume = bgMusic.volume;

    const fadeInterval = setInterval(function () {

        currentVolume -= 0.03;

        if (currentVolume <= 0) {

            bgMusic.volume = 0;
            bgMusic.pause();
            clearInterval(fadeInterval);

        } else {

            bgMusic.volume = currentVolume;
        }

    }, 200);
}

/* ===================================================== */
/* EVENT LISTENERS                                       */
/* ===================================================== */

startBtn.addEventListener("click", function () {
    startFlow();
});

document.addEventListener("DOMContentLoaded", function () {

    showScene(0);

    /* Reset music on load */
    bgMusic.pause();
    bgMusic.currentTime = 0;

});
