const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");

let xTurn = true;

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function startGame() {
  cells.forEach(cell => {
    cell.classList.remove("x", "o");
    cell.textContent = "";
    cell.addEventListener("click", handleClick, { once: true });
  });
  statusText.textContent = "Player X's turn";
  xTurn = true;
}

function handleClick(e) {
  const cell = e.target;
  const currentClass = xTurn ? "x" : "o";
  cell.textContent = currentClass.toUpperCase();
  cell.classList.add(currentClass);

  if (checkWin(currentClass)) {
    statusText.textContent = `🎉 Player ${currentClass.toUpperCase()} wins!`;
    endGame();
  } else if (isDraw()) {
    statusText.textContent = "It's a Draw!";
  } else {
    xTurn = !xTurn;
    statusText.textContent = `Player ${xTurn ? "X" : "O"}'s turn`;
  }
}

function endGame() {
  cells.forEach(cell => {
    cell.removeEventListener("click", handleClick);
  });
}

function isDraw() {
  return [...cells].every(cell => cell.classList.contains("x") || cell.classList.contains("o"));
}

function checkWin(currentClass) {
  return winningCombos.some(combination =>
    combination.every(index =>
      cells[index].classList.contains(currentClass)
    )
  );
}

restartBtn.addEventListener("click", startGame);

// 🚀 Initialize game
startGame();
