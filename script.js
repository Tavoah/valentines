const clickPaper = document.getElementById("clickPaper");
const note = document.getElementById("note");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const tryAgain = document.getElementById("tryAgain");
const yesMessage = document.getElementById("yesMessage");

/* Faster fade transition */
clickPaper.addEventListener("click", () => {
  clickPaper.style.opacity = "0";

  setTimeout(() => {
    clickPaper.classList.add("hidden");
    note.classList.remove("hidden");

    setTimeout(() => {
      note.classList.add("show");
    }, 10);

  }, 300); // faster
});

/* NO button */
noBtn.addEventListener("click", () => {
  tryAgain.classList.remove("hidden");
  noBtn.style.display = "none";
  yesBtn.style.display = "block";
  yesBtn.style.margin = "0 auto";
});

/* YES button */
yesBtn.addEventListener("click", () => {
  tryAgain.classList.add("hidden");
  noBtn.style.display = "none";

  yesMessage.classList.remove("hidden");
  setTimeout(() => {
    yesMessage.classList.add("show");
  }, 10);

  note.classList.add("glow");

  dropRoses();
});

/* Rose animation */
function dropRoses() {
  for (let i = 0; i < 25; i++) {
    const rose = document.createElement("div");
    rose.classList.add("rose");
    rose.innerText = "🌹";

    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = (3 + Math.random() * 2) + "s";

    document.body.appendChild(rose);

    setTimeout(() => {
      rose.remove();
    }, 5000);
  }
}
