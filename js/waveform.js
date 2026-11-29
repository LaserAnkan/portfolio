/* VÅGFORM I HERO (dynamisk grafik med Canvas)
   Flera sinusvågor läggs ovanpå varandra och rör sig med requestAnimationFrame.
   Passar temat "audio enthusiast". Grafiken är dekorativ (aria-hidden i HTML). */

const canvas = document.querySelector("#waveform");
const ctx = canvas.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Varje våg är ett objekt: amplitud, frekvens, hastighet, genomskinlighet */
const waves = [
    { amplitude: 0.28, frequency: 1.5, speed: 0.9, opacity: 1 },
    { amplitude: 0.18, frequency: 2.7, speed: -1.4, opacity: 0.55 },
    { amplitude: 0.1, frequency: 5.2, speed: 2.1, opacity: 0.3 }
];

let accentColor = "";
let gridColor = "";
let width = 0;
let height = 0;
let animationId = null;

/* Läser färgerna från CSS-variablerna så grafiken följer temat */
function readColors() {
    const styles = getComputedStyle(document.documentElement);
    accentColor = styles.getPropertyValue("--color-accent").trim();
    gridColor = styles.getPropertyValue("--color-border").trim();
}

/* Canvas måste ha rätt antal pixlar, annars blir den suddig på retina-skärmar */
function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawGrid() {
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.6;

    for (let x = 0; x <= width; x += width / 8) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
}

/* time = sekunder sedan start. Ritar en hel bild */
function draw(time) {
    ctx.clearRect(0, 0, width, height);
    drawGrid();

    waves.forEach((wave) => {
        ctx.beginPath();
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = wave.opacity;
        ctx.lineWidth = 2.5;

        for (let x = 0; x <= width; x += 2) {
            const progress = x / width; /* 0 till 1 över bredden */
            /* "envelope" gör vågen tunnare i kanterna, som ett ljudklipp */
            const envelope = Math.sin(progress * Math.PI);
            const y = height / 2 +
                Math.sin(progress * Math.PI * 2 * wave.frequency + time * wave.speed) *
                wave.amplitude * height * envelope;

            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
    });

    ctx.globalAlpha = 1;
}

function animate(timestamp) {
    draw(timestamp / 1000);
    animationId = requestAnimationFrame(animate);
}

function start() {
    cancelAnimationFrame(animationId);
    if (reduceMotion.matches) {
        draw(0); /* bara en stillbild om användaren vill ha mindre rörelse */
    } else {
        animationId = requestAnimationFrame(animate);
    }
}

readColors();
resizeCanvas();
start();

window.addEventListener("resize", () => {
    resizeCanvas();
    if (reduceMotion.matches) draw(0);
});

/* Eventet skickas från theme.js */
document.addEventListener("themechange", () => {
    readColors();
    if (reduceMotion.matches) draw(0);
});

reduceMotion.addEventListener("change", start);
