let size = 6;
let win = 5;
let players = ["X", "◯"];
let gameBoard = Array.from({ length: size }, () => Array(size).fill(""));
let currentPlayer = 0;
let moveCount = 0;
let gameOver = false;

function isWin() {
    let winCombination = players[currentPlayer].repeat(win);

    function checkLine(line) {
        return line.includes(winCombination);
    }

    if (gameBoard.some(row => checkLine(row.join("")))) return true;

    let vertical = gameBoard[0].map((el, indexRow) => gameBoard.map(row => row[indexRow]).join(""));
    if (vertical.some(checkLine)) return true;

    let diagonals = getDiagonals(gameBoard, size, win);
    if (diagonals.some(checkLine)) return true;

    return false;
}

const makeMove = (row, col) => {
    if (gameBoard[row][col] || gameOver) return false;

    gameBoard[row][col] = players[currentPlayer];
    moveCount++;

    if (isWin()) {
        gameOver = true;
        return `На ходу ${moveCount} победил ${players[currentPlayer]}`;
    }

    if (moveCount === size * size) {
        gameOver = true;
        return `На ходу ${moveCount} ничья`;
    }

    currentPlayer = (currentPlayer + 1) % players.length;
    return `Ход номер ${moveCount + 1}. Сейчас ходит ${players[currentPlayer]}`;
};

function getDiagonals(gameBoard, size, win) {
    let diagonals = [];

    gameBoard.forEach((row, indexRow) => {
        if (indexRow > size - win) return;
        row.forEach((el, indexColumn) => {
            if (indexColumn > size - win) return;
            let diagRight = "", diagLeft = "";

            Array.from({ length: win }).forEach((el, k) => {
                diagRight += gameBoard[indexRow + k]?.[indexColumn + k] || "";
                diagLeft += gameBoard[indexRow + k]?.[indexColumn + win - k - 1] || "";
            });

            diagonals.push(diagRight, diagLeft);
        });
    });

    return diagonals;
}
