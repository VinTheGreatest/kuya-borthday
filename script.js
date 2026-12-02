
const scene = document.getElementById("scene");
const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const memory = document.getElementById("memory");
const letter = document.getElementById("letter");

let opened = false;

openBtn.addEventListener("click", () => {
    if (opened) return;

    opened = true;
    openBtn.disabled = true;

    // 1. Open the envelope flap
    envelope.classList.add("open");

    // 2. Let the letter slide out
    setTimeout(() => {
        scene.classList.add("opened");
    }, 1500);

    // 3. Reveal the photo
    setTimeout(() => {
        memory.classList.add("show");
    }, 3000);

    // 4. Reset letter scroll
    setTimeout(() => {
        letter.scrollTop = 0;
    }, 2600);
});
