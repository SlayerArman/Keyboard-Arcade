const BOARD_SIZE = 24;
const STARTING_SPEED = 120;

const board = document.querySelector("#game-board");
const scoreElement = document.querySelector("#score");
const bestScoreElement = document.querySelector("#best-score");
const messageTitle = document.querySelector("#message-title");
const messageText = document.querySelector("#message-text");

let snake = [];
let food = null;

let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };

let score = 0;

let bestScore = Number(
  localStorage.getItem("neon-snake-best") || 0
);

let gameState = "ready";
let gameTimer = null;

bestScoreElement.textContent = formatScore(bestScore);

function formatScore(value) {
  return String(value).padStart(6, "0");
}

function createBoard() {
    board.innerHTML = "";

    for (let i = 0; i < BOARD_SIZE * BOARD_SIZE; i += 1) {
        const cell = document.createElement("div");

        cell.className = "snake-cell";
        board.appendChild(cell);
    }
}

function getCell(x, y) {
  return board.children[y * BOARD_SIZE + x];
}

function resetGame() {
  snake = [
    { x: 12, y: 12 },
    { x: 11, y: 12 },
    { x: 10, y: 12 }
  ];

  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };

  score = 0;

  scoreElement.textContent = formatScore(score);

  spawnFood();
  render();
}

function spawnFood() {
  const availableCells = [];

  for (let y = 0; y < BOARD_SIZE; y += 1) {
    for (let x = 0; x < BOARD_SIZE; x += 1) {
      const occupied = snake.some(
        (segment) =>
          segment.x === x &&
          segment.y === y
      );

      if (!occupied) {
        availableCells.push({ x, y });
      }
    }
  }

  if (availableCells.length === 0) {
    endGame(true);
    return;
  }

  const randomIndex = Math.floor(
    Math.random() * availableCells.length
  );

  food = availableCells[randomIndex];
}

function render() {
  const cells = board.children;

  for (const cell of cells) {
    cell.className = "snake-cell";
  }

  snake.forEach((segment, index) => {
    const cell = getCell(
      segment.x,
      segment.y
    );

    if (!cell) {
      return;
    }

    cell.classList.add("snake");

    if (index === 0) {
      cell.classList.add("snake-head");
    }
  });

  if (food) {
    const foodCell = getCell(
      food.x,
      food.y
    );

    if (foodCell) {
      foodCell.classList.add("food");
    }
  }
}

function update() {
  direction = nextDirection;

  const head = snake[0];

  const newHead = {
    x: head.x + direction.x,
    y: head.y + direction.y
  };

  if (
    hitsWall(newHead) ||
    hitsSnake(newHead)
  ) {
    endGame(false);
    return;
  }

  snake.unshift(newHead);

  if (
    food &&
    newHead.x === food.x &&
    newHead.y === food.y
  ) {
    score += 10;

    scoreElement.textContent =
      formatScore(score);

    if (score > bestScore) {
      bestScore = score;

      localStorage.setItem(
        "neon-snake-best",
        bestScore
      );

      bestScoreElement.textContent =
        formatScore(bestScore);
    }

    spawnFood();
  } else {
    snake.pop();
  }

  render();
}

function hitsWall(position) {
  return (
    position.x < 0 ||
    position.x >= BOARD_SIZE ||
    position.y < 0 ||
    position.y >= BOARD_SIZE
  );
}

function hitsSnake(position) {
    return snake
        .slice(0, -1)
        .some(
            segment =>
                segment.x === position.x &&
                segment.y === position.y
        );
}

function startGame() {
  clearInterval(gameTimer)
  resetGame();
  gameState = "playing";
  messageTitle.textContent = "NEON SNAKE";
  messageText.textContent = "P PAUSE  •  ESC ARCADE";
  gameTimer = setInterval(update, STARTING_SPEED);
}

function pauseGame() {
  if (gameState !== "playing") {
    return;
  }

  clearInterval(gameTimer);
  gameTimer = null;

  gameState = "paused";

  messageTitle.textContent = "PAUSED";
  messageText.textContent =
    "PRESS P TO RESUME";
}

function resumeGame() {
  if (gameState !== "paused") {
    return;
  }

  gameState = "playing";

  messageTitle.textContent = "NEON SNAKE";
  messageText.textContent =
    "P PAUSE  •  ESC ARCADE";

  gameTimer = setInterval(
    update,
    STARTING_SPEED
  );
}

function endGame(won) {
  clearInterval(gameTimer);
  gameTimer = null;

  gameState = "game-over";

  if (won) {
    messageTitle.textContent = "YOU WIN";
  } else {
    messageTitle.textContent = "GAME OVER";
  }

  messageText.textContent =
    "ENTER RESTART  •  ESC ARCADE";
}

function changeDirection(newDirection) {
  if (gameState !== "playing") {
    return;
  }

  const isOpposite =
    newDirection.x === -direction.x &&
    newDirection.y === -direction.y;

  if (isOpposite) {
    return;
  }

  nextDirection = newDirection;
}

function returnToArcade() {
  window.location.href =
    "../../../index.html";
}

document.addEventListener(
  "keydown",
  (event) => {
    const key = event.key.toLowerCase();

    const controlledKeys = [
      "arrowup",
      "arrowdown",
      "arrowleft",
      "arrowright",
      "w",
      "a",
      "s",
      "d",
      "p",
      "enter",
      "escape"
    ];

    if (controlledKeys.includes(key)) {
      event.preventDefault();
    }

    if (key === "escape") {
      returnToArcade();
      return;
    }

    if (key === "enter") {
      if (
        gameState === "ready" ||
        gameState === "game-over"
      ) {
        startGame();
      }
      return;
    }

    if (key === "p") {
      if (gameState === "playing") {
        pauseGame();
      } else if (
        gameState === "paused"
      ) {
        resumeGame();
      }
      return;
    }

    const directions = {
      arrowup: { x: 0, y: -1 },
      w: { x: 0, y: -1 },
      arrowdown: { x: 0, y: 1 },
      s: { x: 0, y: 1 },
      arrowleft: { x: -1, y: 0 },
      a: { x: -1, y: 0 },
      arrowright: { x: 1, y: 0 },
      d: { x: 1, y: 0 }
    };

    if (directions[key]) {
      changeDirection(
        directions[key]
      );
    }
  }
);

createBoard();
resetGame();