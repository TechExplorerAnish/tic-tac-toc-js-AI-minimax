const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const board = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
const AI = 1;
const PLAYER = -1;
const EMPTY = 0;
let isGameOver = false;
let Turn = 'O';
function getAvailableCells(board) {
    let availableCells = [];
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++)
            if (board[i][j] == EMPTY)
                availableCells.push({ i, j })

    }
    return availableCells;
}

function isMoveLeft(board) {
    return board.flat().includes(EMPTY);
}

function evaluate(board) {
    let rs = 0;
    let cs = 0;
    let ds1 = 0;
    let ds2 = 0;

    for (let i = 0; i < 3; i++) {
        rs = 0;
        cs = 0;
        for (let j = 0; j < 3; j++) {
            rs += board[i][j];
            cs += board[j][i]
            if (i == 0) {
                ds1 += board[j][j];
                ds2 += board[j][2 - j];
            }
        }
        if (rs == 3 || cs == 3 || ds1 == 3 || ds2 == 3)
            return 10;
        if (rs == -3 || cs == -3 || ds1 == -3 || ds2 == -3)
            return -10;

    }

    return 0;
}

cells.forEach((cell) => {
    cell.addEventListener('click', (e) => {
        if (Turn !== 'O' || isGameOver)
            return;

        let id = Number(e.target.id);
        let j = id % 3;
        let i = Math.floor(id / 3);
        if (board[i][j] != EMPTY) return;
        board[i][j] = PLAYER;
        fillCell(board)
        if (isGameOver) return;
        Turn = 'X';
        let bm = findBestMove(board);
        console.log(bm);
        board[bm.i][bm.j] = AI;
        fillCell(board)
        Turn = 'O'

    });
});

function checkGameOver(board) {

    const score = evaluate(board);

    if (score === 10) {
        isGameOver = true;
        statusText.textContent = "AI (X) Wins!";
        return true;
    }

    if (score === -10) {
        isGameOver = true;
        statusText.textContent = "You (O) Win!";
        return true;
    }

    if (!isMoveLeft(board)) {
        isGameOver = true;
        statusText.textContent = "Draw!";
        return true;
    }

    return false;
}

function fillCell(board) {
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            let id = i * 3 + j;
            if (cells[id].classList.contains('filled'))
                continue;
            if (board[i][j] == 1) {
                cells[id].classList.add('filled', 'X');
                cells[id].textContent = 'X';
            }
            if (board[i][j] == -1) {
                cells[id].classList.add('filled', 'O');
                cells[id].textContent = 'O';
            }
        }
    }
    checkGameOver(board)
}



function minimax(board, isMaximizing, depth) {
    let score = evaluate(board)
    if (score == 10)
        return 10 - depth;
    if (score == -10) {
        return score + depth;
    }
    if (!isMoveLeft(board)) {
        return 0;
    }

    if (isMaximizing) {
        let best = -Infinity;
        getAvailableCells(board).forEach(({ i, j }) => {
            board[i][j] = AI;
            best = Math.max(best, minimax(board, false, depth + 1));
            board[i][j] = EMPTY;
        });
        return best;
    }
    else {
        let best = Infinity;
        getAvailableCells(board).forEach(({ i, j }) => {
            board[i][j] = PLAYER;
            best = Math.min(best, minimax(board, true, depth + 1))
            board[i][j] = EMPTY;
        })
        return best;
    }

}

function findBestMove(board) {
    let bestMoveVal = -Infinity;
    let bestMove = { i: -1, j: -1 };
    let moveVal;
    getAvailableCells(board).forEach(({ i, j }) => {
        board[i][j] = AI;
        moveVal = minimax(board, false, 0)
        board[i][j] = EMPTY;
        if (moveVal > bestMoveVal) {
            bestMove = { i, j }
            bestMoveVal = moveVal;
        }
    })
    return bestMove;
}


resetBtn.addEventListener('click', resetGame);

function resetGame() {

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            board[i][j] = EMPTY;
        }
    }

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('filled', 'X', 'O');
    });

    isGameOver = false;
    Turn = 'O';

    statusText.textContent = "Your Turn (O)";
}