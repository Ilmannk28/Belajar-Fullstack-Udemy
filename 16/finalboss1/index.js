const randomNumber1 = Math.floor(Math.random() * 6) + 1;
const randomNumber2 = Math.floor(Math.random() * 6) + 1;
const title = document.querySelector(".container h1");

const img1 = document.querySelector(".img1");
img1.setAttribute("src", `images/dice${randomNumber1}.png`);

const img2 = document.querySelector(".img2");
img2.setAttribute("src", `images/dice${randomNumber2}.png`);

if (randomNumber1 > randomNumber2) {
  title.textContent = "🚩 Player 1 Wins!";
} else if (randomNumber2 > randomNumber1) {
  title.textContent = "Player 2 Wins! 🚩";
} else {
  title.textContent = "Draw!";
}