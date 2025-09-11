document.addEventListener('DOMContentLoaded', () => {
    const puzzles = {
        easy: {
            start: [
                [5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],
                [8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],
                [0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]
            ],
            solved: [
                [5,3,4,6,7,8,9,1,2],[6,7,2,1,9,5,3,4,8],[1,9,8,3,4,2,5,6,7],
                [8,5,9,7,6,1,4,2,3],[4,2,6,8,5,3,7,9,1],[7,1,3,9,2,4,8,5,6],
                [9,6,1,5,3,7,2,8,4],[2,8,7,4,1,9,6,3,5],[3,4,5,2,8,6,1,7,9]
            ]
        },
        medium: {
            start: [
                [0,2,0,6,0,8,0,0,0],[5,8,0,0,0,9,7,0,0],[0,0,0,0,4,0,0,0,0],
                [3,7,0,0,0,0,5,0,0],[6,0,0,0,0,0,0,0,4],[0,0,8,0,0,0,0,1,3],
                [0,0,0,0,2,0,0,0,0],[0,0,9,8,0,0,0,3,6],[0,0,0,3,0,6,0,9,0]
            ],
            solved: [
                [1,2,3,6,7,8,9,4,5],[5,8,4,2,3,9,7,6,1],[9,6,7,1,4,5,3,2,8],
                [3,7,1,9,8,4,5,2,6],[6,9,2,5,1,3,8,7,4],[4,5,8,7,6,2,9,1,3],
                [8,3,6,4,2,1,7,5,9],[2,1,9,8,5,7,4,3,6],[7,4,5,3,9,6,1,8,2]
            ]
        },
        hard: {
            start: [
                [0,0,0,7,0,0,0,0,0],[1,0,3,0,0,0,0,0,0],[0,0,0,0,2,0,0,6,0],
                [0,0,1,0,5,0,4,0,0],[0,9,0,0,0,0,0,2,0],[0,0,2,0,1,0,9,0,0],
                [0,5,0,0,4,0,0,0,0],[0,0,0,0,0,0,2,0,8],[0,0,0,0,0,5,0,0,0]
            ],
            solved: [
                [6,2,4,7,3,9,8,1,5],[1,8,3,5,6,4,7,9,2],[9,7,5,1,2,8,3,6,4],
                [8,6,1,9,5,2,4,7,3],[5,9,7,4,8,3,1,2,6],[4,3,2,6,1,7,9,5,8],
                [2,5,8,3,4,1,6,8,7],[7,4,9,8,1,6,2,3,8],[3,1,6,2,7,5,8,4,9]
            ]
        }
    };

    const boardElement = document.getElementById('sudoku-board');
    const statusElement = document.getElementById('game-status');
    const difficultySelector = document.getElementById('difficulty-selector');
    // La referencia al botón ha sido eliminada
    
    let currentBoard;

    function newGame(difficulty) {
        currentBoard = puzzles[difficulty];
        boardElement.innerHTML = '';
        statusElement.textContent = '';
        
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const cell = document.createElement('input');
                cell.classList.add('sudoku-cell');
                cell.dataset.row = r;
                cell.dataset.col = c;

                const givenValue = currentBoard.start[r][c];
                if (givenValue !== 0) {
                    cell.value = givenValue;
                    cell.readOnly = true;
                    cell.classList.add('given-cell');
                } else {
                    cell.classList.add('user-cell');
                    cell.addEventListener('input', (e) => {
                        let value = e.target.value.replace(/[^1-9]/g, '');
                        if (value.length > 1) value = value.slice(0, 1);
                        e.target.value = value;
                        checkWin();
                    });
                }
                boardElement.appendChild(cell);
            }
        }
    }

    function checkWin() {
        const cells = boardElement.querySelectorAll('.sudoku-cell');
        let isComplete = true;
        let isCorrect = true;

        for (let i = 0; i < cells.length; i++) {
            const cell = cells[i];
            const r = parseInt(cell.dataset.row);
            const c = parseInt(cell.dataset.col);
            const currentValue = parseInt(cell.value);

            if (!currentValue) {
                isComplete = false;
                break;
            }
            if (currentValue !== currentBoard.solved[r][c]) {
                isCorrect = false;
            }
        }

        if (isComplete && isCorrect) {
            statusElement.textContent = "¡Felicidades, lo resolviste!";
        } else if (isComplete && !isCorrect) {
            statusElement.textContent = "Algo no está bien...";
        }
    }
    
    // El listener del botón ha sido eliminado
    
    // Este es el único listener que controla el juego ahora
    difficultySelector.addEventListener('change', () => {
        const selectedDifficulty = difficultySelector.value;
        newGame(selectedDifficulty);
    });

    // Iniciar el primer juego
    newGame('easy');
});