const startScreen = document.getElementById("start-screen");
const setupScreen = document.getElementById("setup-screen");
const gameScreen = document.getElementById("game-screen");

const startBtn = document.getElementById("start-btn");
const startGameBtn = document.getElementById("start-game-btn");
const nextRoundBtn = document.getElementById("next-round");

const p1NameInput = document.getElementById("player1-name");
const p2NameInput = document.getElementById("player2-name");
const symbolInputs = document.getElementsByName("symbol");

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");

const p1ScoreEl = document.getElementById("p1-score");
const p2ScoreEl = document.getElementById("p2-score");
const drawsEl = document.getElementById("draws");
const p1NameEl = document.getElementById("p1-name");
const p2NameEl = document.getElementById("p2-name");

let player1 = { name: "", symbol: "X", score: 0 };
let player2 = { name: "", symbol: "O", score: 0 };
let board = Array(9).fill("");
let currentPlayer;
let draws = 0;
let roundStarter; // alternates each round

startBtn.onclick = () => {
  startScreen.classList.remove("active");
  setupScreen.classList.add("active");
};

startGameBtn.onclick = () => {
  const p1Name = p1NameInput.value.trim() || "Player 1";
  const p2Name = p2NameInput.value.trim() || "Player 2";
  const symbol = [...symbolInputs].find(s => s.checked).value;

  player1.name = p1Name;
  player2.name = p2Name;

  player1.symbol = symbol;
  player2.symbol = symbol === "X" ? "O" : "X";

  p1NameEl.textContent = player1.name + ` (${player1.symbol})`;
  p2NameEl.textContent = player2.name + ` (${player2.symbol})`;

  setupScreen.classList.remove("active");
  gameScreen.classList.add("active");

  roundStarter = player1;
  startRound();
};

function startRound() {
  board = Array(9).fill("");
  boardEl.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.onclick = handleMove;
    boardEl.appendChild(cell);
  }
  currentPlayer = roundStarter;
  statusEl.textContent = `${currentPlayer.name}'s turn (${currentPlayer.symbol})`;
  nextRoundBtn.style.display = "none";
}

function handleMove(e) {
  const index = e.target.dataset.index;
  if (board[index] !== "") return;
  board[index] = currentPlayer.symbol;
  e.target.textContent = currentPlayer.symbol;

  if (checkWin(currentPlayer.symbol)) {
    statusEl.textContent = `${currentPlayer.name} wins this round!`;
    currentPlayer.score++;
    updateScores();
    endRound();
    return;
  }

  if (board.every(c => c !== "")) {
    statusEl.textContent = "It's a draw!";
    draws++;
    drawsEl.textContent = draws;
    endRound();
    return;
  }

  currentPlayer = currentPlayer === player1 ? player2 : player1;
  statusEl.textContent = `${currentPlayer.name}'s turn (${currentPlayer.symbol})`;
}

function checkWin(sym) {
  const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  return wins.some(pattern => pattern.every(i => board[i] === sym));
}

function endRound() {
  document.querySelectorAll(".cell").forEach(c => (c.onclick = null));
  nextRoundBtn.style.display = "inline-block";
}

function updateScores() {
  p1ScoreEl.textContent = player1.score;
  p2ScoreEl.textContent = player2.score;
}

nextRoundBtn.onclick = () => {
  roundStarter = roundStarter === player1 ? player2 : player1; // alternate starter
  startRound();
};
