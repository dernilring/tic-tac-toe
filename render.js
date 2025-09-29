
const boardElement = document.getElementById("gameBoard");
const statusElement = document.getElementById("status");

function renderGameBoard() {
    boardElement.innerHTML = "";
    boardElement.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

    gameBoard.forEach((row, indexRow) => {
        row.forEach((cell, indexColumn) => {
            const cellElement = document.createElement("div");
            cellElement.classList.add("cell");
            cellElement.textContent = cell;
            cellElement.addEventListener("click", () => handleClick(indexRow, indexColumn));
            boardElement.appendChild(cellElement);
        });
    });
}

function handleClick(row, col) {
    if (gameOver || gameBoard[row][col]) return;

    const message = makeMove(row, col);
    statusElement.textContent = message;

    renderGameBoard();
}

renderGameBoard();