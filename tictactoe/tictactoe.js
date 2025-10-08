const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("#status");
const restartBtn = document.querySelector("#restart");
const winCondition = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8],
    [6, 7, 8],
];
let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;

start();

// Permainan Dimulai 
function start() {
    cells.forEach(cell => cell.addEventListener("click", cellClickked));
    restartBtn.addEventListener("click", restart);
    statusText.textContent = `Giliran ${currentPlayer}`;
    running = true;
}

// Ketika Sel diklik
function cellClickked() {
    const cellIndex = this.getAttribute("cellIndex");

    if (options[cellIndex] != "" || !running) {
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();
}

// Memperbaharui sel
function updateCell(cell, index) {
    options [index] = currentPlayer;
    cell.textContent = currentPlayer;
}

// Memeriksa Apakah Ada Pemenang
function checkWinner() {
    let roundown = false;

    for (let i = 0; i < winCondition.length; i++) {
        const condition = winCondition[i];
        let a = options[condition[0]]
        let b = options[condition[1]]
        let c = options[condition[3]]

        if (a == "" || b == "" || c == "" ) {
            continue;
        }

        if (a == b && b == c && a != "") {
            roundown = true;
            break;
        }
    }

    if (roundown) {
        statusText.textContent = `Pemenang adalah ${currentPlayer}`;
        running = false;
    } else if (!options.includes("")) {
        statusText.textContent = `seri!`;
        running = false;
    } else {
        changePlayer();
    }
}

// Mengganti Pemain 
function changePlayer() {
    currentPlayer = currentPlayer == "X" ? "O" : "X";
    statusText.textContent = `Giliran ${currentPlayer}`;
}

// Memulai Ulang Permainan
function restart () {
    options = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    cells.forEach(cell => cell.textContent = "");
    running = false ;
    start();
}