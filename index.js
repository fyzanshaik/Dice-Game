document.addEventListener("DOMContentLoaded", () => {

  const dice1 = document.getElementById("dice1");
  const dice2 = document.getElementById("dice2");

  const score1 = document.getElementById("index");
  const score2 = document.getElementById("index1");

  const resultText = document.getElementById("result");
  const starsContainer = document.getElementById("stars-container");

  function randomDice() {
    return Math.floor(Math.random() * 6) + 1;
  }

  function createStars(count) {
    starsContainer.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const star = document.createElement("div");
      star.classList.add("star");
      starsContainer.appendChild(star);
    }
  }

  function rollDice() {
    const p1 = randomDice();
    const p2 = randomDice();

    // Update number scores
    score1.textContent = p1;
    score2.textContent = p2;

    // Update dice images
    dice1.src = `images/dice${p1}.png`;
    dice2.src = `images/dice${p2}.png`;

    // Add roll animation
    dice1.classList.add("roll");
    dice2.classList.add("roll");

    setTimeout(() => {
      dice1.classList.remove("roll");
      dice2.classList.remove("roll");
    }, 400);

    // Winner logic
    if (p1 > p2) {
      resultText.textContent = "Player 1 Wins!";
      createStars(p1);
    } else if (p1 < p2) {
      resultText.textContent = "Player 2 Wins!";
      createStars(p2);
    } else {
      resultText.textContent = "It's a Draw!";
      createStars(3);
    }
  }

  document.getElementById("roll-button").addEventListener("click", rollDice);

});
