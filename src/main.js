const gameOptions = [...document.querySelectorAll(".game-option")];
const selectionMessage = document.querySelector("#selection-message");

let selectedIndex = 0;

function updateSelection() {
  gameOptions.forEach((option, index) => {
    option.classList.toggle("is-selected", index === selectedIndex);
  });

  gameOptions[selectedIndex].focus();
}

function moveSelection(direction) {
  selectedIndex += direction;

  if (selectedIndex < 0) {
    selectedIndex = gameOptions.length - 1;
  }

  if (selectedIndex >= gameOptions.length) {
    selectedIndex = 0;
  }

  updateSelection();
}

function selectGame() {
  const selectedGame = gameOptions[selectedIndex];
  const gameName = selectedGame
    .querySelector(".game-name")
    .textContent
    .trim();

  if (gameName.toUpperCase() === "NEON SNAKE") {
    window.location.href = "src/games/neon-snake/index.html";
    return;
  }

  selectionMessage.textContent =
    `${gameName.toUpperCase()} — COMING SOON`;
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") {
    event.preventDefault();
    moveSelection(1);
    return;
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    moveSelection(-1);
    return;
  }

  if (event.key === "Enter") {
    event.preventDefault();

    if (gameOptions.includes(document.activeElement)) {
      selectGame();
    }
  }
});

updateSelection();