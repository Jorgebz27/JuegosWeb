document.addEventListener('DOMContentLoaded', () => {
    // 1. DEFINIR EL PUZZLE
    const puzzle = {
        theme: "Musical Instruments",
        grid: [
            ['G', 'U', 'I', 'T', 'A', 'R'],
            ['E', 'I', 'P', 'N', 'O', 'V'],
            ['D', 'R', 'U', 'M', 'S', 'I'],
            ['F', 'L', 'U', 'T', 'E', 'O'],
            ['B', 'A', 'S', 'S', 'L', 'N']
        ],
        // Las soluciones incluyen la palabra y la ruta exacta de sus coordenadas
        solutions: {
            GUITAR: [{r:0,c:0},{r:0,c:1},{r:0,c:2},{r:0,c:3},{r:0,c:4},{r:0,c:5}],
            PIANO:  [{r:1,c:2},{r:1,c:3},{r:1,c:4}],
            DRUMS:  [{r:2,c:1},{r:2,c:2},{r:2,c:3},{r:2,c:4}],
            FLUTE:  [{r:3,c:0},{r:3,c:1},{r:3,c:2},{r:3,c:3},{r:3,c:4}],
            VIOLIN: [{r:1,c:5},{r:2,c:5},{r:3,c:5},{r:4,c:5},{r:4,c:4},{r:4,c:3}],
            BASS:   [{r:4,c:0},{r:4,c:1},{r:4,c:2},{r:4,c:3}]
        }
    };

    const gridElement = document.getElementById('strands-grid');
    const themeClue = document.getElementById('theme-clue');
    const progressCounter = document.getElementById('progress-counter');
    const currentWordDisplay = document.getElementById('current-word-display');
    const submitButton = document.getElementById('submit-button');
    const clearButton = document.getElementById('clear-button');
    const hintButton = document.getElementById('hint-button');
    const winMessage = document.getElementById('win-message');

    let currentSelection = []; // { element, r, c }
    let foundWords = new Set();
    
    function initializeGame() {
        // Ajustar el CSS Grid al tamaño del puzzle
        const rows = puzzle.grid.length;
        const cols = puzzle.grid[0].length;
        gridElement.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

        // Crear las celdas con las letras
        puzzle.grid.forEach((row, r) => {
            row.forEach((letter, c) => {
                const cell = document.createElement('div');
                cell.classList.add('letter-cell');
                cell.textContent = letter;
                cell.dataset.r = r;
                cell.dataset.c = c;
                cell.addEventListener('click', () => handleLetterClick(cell, r, c));
                gridElement.appendChild(cell);
            });
        });

        themeClue.textContent = puzzle.theme;
        updateProgress();
    }

    function handleLetterClick(cell, r, c) {
        if (cell.classList.contains('found')) return;

        const isSelected = currentSelection.some(sel => sel.element === cell);

        if (isSelected) {
            // Deseleccionar (solo se puede deseleccionar la última letra)
            const lastSelected = currentSelection[currentSelection.length - 1];
            if (lastSelected.element === cell) {
                cell.classList.remove('selected');
                currentSelection.pop();
            }
        } else {
            // Seleccionar, si es adyacente a la última selección
            if (currentSelection.length === 0 || isAdjacent(r, c, currentSelection[currentSelection.length-1])) {
                cell.classList.add('selected');
                currentSelection.push({ element: cell, r, c });
            }
        }
        updateCurrentWord();
    }
    
    function isAdjacent(r, c, lastSelection) {
        return Math.abs(r - lastSelection.r) <= 1 && Math.abs(c - lastSelection.c) <= 1;
    }

    function updateCurrentWord() {
        currentWordDisplay.textContent = currentSelection.map(sel => sel.element.textContent).join('');
    }
    
    function updateProgress() {
        const totalWords = Object.keys(puzzle.solutions).length;
        progressCounter.innerHTML = `<b>${foundWords.size}</b> of <b>${totalWords}</b> theme words found.`;

        if (foundWords.size === totalWords) {
            winMessage.textContent = "Congratulations! You found all the words!";
        }
    }

    function clearSelection() {
        currentSelection.forEach(sel => sel.element.classList.remove('selected'));
        currentSelection = [];
        updateCurrentWord();
    }

    function handleSubmit() {
        if (currentSelection.length === 0) return;

        const selectedWord = currentSelection.map(sel => sel.element.textContent).join('');
        const solutionPath = puzzle.solutions[selectedWord];

        // Validar que la palabra exista Y que la ruta sea la correcta
        if (solutionPath && isPathCorrect(solutionPath)) {
            foundWords.add(selectedWord);
            currentSelection.forEach(sel => {
                sel.element.classList.remove('selected');
                sel.element.classList.add('found');
            });
            updateProgress();
        }
        
        clearSelection();
    }

    function isPathCorrect(solutionPath) {
        if (solutionPath.length !== currentSelection.length) return false;
        return solutionPath.every((coord, index) => 
            coord.r === currentSelection[index].r && coord.c === currentSelection[index].c
        );
    }
    
    function showHint() {
        const unsolvedWords = Object.keys(puzzle.solutions).filter(word => !foundWords.has(word));
        if (unsolvedWords.length > 0) {
            const wordToHint = unsolvedWords[0];
            const path = puzzle.solutions[wordToHint];
            path.forEach(coord => {
                const cell = gridElement.querySelector(`[data-r='${coord.r}'][data-c='${coord.c}']`);
                cell.classList.add('hint');
                setTimeout(() => cell.classList.remove('hint'), 2000); // La pista dura 2 segundos
            });
        }
    }

    // Asignar funciones a los botones
    submitButton.addEventListener('click', handleSubmit);
    clearButton.addEventListener('click', clearSelection);
    hintButton.addEventListener('click', showHint);

    // Iniciar el juego
    initializeGame();
});