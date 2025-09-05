document.addEventListener('DOMContentLoaded', () => {
    // --- DATOS DEL PUZZLE ---
    // Guardamos tableros iniciales y sus soluciones
    const puzzles = {
        easy: {
            start: [
                [5,3,0,0,7,0,0,0,0],
                [6,0,0,1,9,5,0,0,0],
                [0,9,8,0,0,0,0,6,0],
                [8,0,0,0,6,0,0,0,3],
                [4,0,0,8,0,3,0,0,1],
                [7,0,0,0,2,0,0,0,6],
                [0,6,0,0,0,0,2,8,0],
                [0,0,0,4,1,9,0,0,5],
                [0,0,0,0,8,0,0,7,9]
            ],
            solved: [
                [5,3,4,6,7,8,9,1,2],
                [6,7,2,1,9,5,3,4,8],
                [1,9,8,3,4,2,5,6,7],
                [8,5,9,7,6,1,4,2,3],
                [4,2,6,8,5,3,7,9,1],
                [7,1,3,9,2,4,8,5,6],
                [9,6,1,5,3,7,2,8,4],
                [2,8,7,4,1,9,6,3,5],
                [3,4,5,2,8,6,1,7,9]
            ]
        },
        // Puedes agregar más puzzles 'medium' y 'hard' aquí
    };

    const boardElement = document.getElementById('sudoku-board');
    const statusElement = document.getElementById('game-status');
    const difficultySelector = document.getElementById('difficulty-selector');
    const newGameButton = document.getElementById('new-game-button');

    let currentBoard;

    function newGame(difficulty) {
        if (!puzzles[difficulty]) difficulty = 'easy'; // Por si acaso
        currentBoard = puzzles[difficulty];
        boardElement.innerHTML = '';
        statusElement.textContent = '';
        
        // Generar el tablero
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
                    // VALIDACIÓN DE ENTRADA
                    cell.addEventListener('input', (e) => {
                        // Solo permite números del 1 al 9
                        let value = e.target.value.replace(/[^1-9]/g, '');
                        // Solo permite un dígito
                        if (value.length > 1) {
                            value = value.slice(0, 1);
                        }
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
                break; // Si hay una celda vacía, no puede haber ganado
            }
            
            if (currentValue !== currentBoard.solved[r][c]) {
                isCorrect = false;
            }
        }

        if (isComplete && isCorrect) {
            statusElement.textContent = "¡Felicidades, lo resolviste!";
        }
    }

    newGameButton.addEventListener('click', () => {
        const selectedDifficulty = difficultySelector.value;
        newGame(selectedDifficulty);
    });

    // Iniciar el primer juego
    newGame('easy');
});