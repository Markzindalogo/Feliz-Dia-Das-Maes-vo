const button = document.getElementById("openBtn");

const hiddenElements = document.querySelectorAll(".hidden");

const heartsContainer = document.querySelector(".hearts");

/* ABRIR CONTEÚDO */
button.addEventListener("click", () => {

  hiddenElements.forEach((el, index) => {

    setTimeout(() => {
      el.classList.add("show");
    }, index * 350);

  });

  button.style.display = "none";
});


/* CORAÇÕES */
function createHeart() {

  const heart = document.createElement("div");

  heart.classList.add("heart");

  heart.innerHTML = "💜";

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.animationDuration = (Math.random() * 3 + 4) + "s";

  heart.style.fontSize = (Math.random() * 20 + 10) + "px";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(createHeart, 300);


/* MÚSICA (BOTÃO OPCIONAL) */
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

if (music && musicBtn) {
  musicBtn.addEventListener("click", () => {

    if (!playing) {
      music.play();
      musicBtn.textContent = "⏸ Pausar música";
    } else {
      music.pause();
      musicBtn.textContent = "🎵 Tocar música";
    }

    playing = !playing;
  });
}