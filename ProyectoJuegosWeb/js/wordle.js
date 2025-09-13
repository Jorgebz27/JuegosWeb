document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('game-board');
    const messageArea = document.getElementById('message-area');
    const hiddenInput = document.getElementById('hidden-input');

    // English word list
    const words = [
        "APPLE", "BEACH", "BRAIN", "BREAD", "BRUSH", "CHAIR", "CHEST", "CHORD",
        "CLICK", "CLOCK", "CLOUD", "DANCE", "DIARY", "DRINK", "EARTH", "FIGHT",
        "FRUIT", "GHOST", "GRAPE", "GREEN", "HAPPY", "HEART", "HOUSE", "JUICE",
        "LIGHT", "LUCKY", "MONEY", "MOUSE", "MUSIC", "NIGHT", "OCEAN", "PAPER",
        "PARTY", "PHONE", "PIZZA", "PLANT", "PLATE", "PRICE", "QUIET", "RIGHT",
        "RIVER", "ROUND", "SMILE", "SOUND", "SPACE", "STORE", "SUGAR", "TABLE",
        "THANK", "TIGER", "TRAIN", "VOICE", "WATER", "WHITE", "WOMAN", "WORLD"
    ];

    // Select a random word from the list
    const solution = words[Math.floor(Math.random() * words.length)];

    let currentRow = 0;
    let currentTile = 0;
    const maxRows = 6;
    const wordLength = 5;
    let isGameOver = false;

    // Crear la cuadrícula
    for (let i = 0; i < maxRows * wordLength; i++) {
        let tile = document.createElement('div');
        tile.classList.add('tile');
        board.appendChild(tile);
    }
    const tiles = Array.from(document.querySelectorAll('.tile'));

    // 2. AL TOCAR EL TABLERO, SE ENFOCA EL INPUT Y APARECE EL TECLADO
    board.addEventListener('click', () => {
        if (!isGameOver) {
            hiddenInput.focus();
        }
    });

    // 3. CAPTURAR LO QUE SE ESCRIBE EN EL TECLADO NATIVO
    hiddenInput.addEventListener('input', (e) => {
        const value = e.target.value.toUpperCase();
        if (isGameOver || value === '' || !/^[A-Z]$/.test(value)) {
            hiddenInput.value = ''; // Limpiar si no es una letra
            return;
        }

        if (currentTile < (currentRow + 1) * wordLength) {
            tiles[currentTile].textContent = value;
            currentTile++;
            updateCurrentTileIndicator();
        }
        hiddenInput.value = ''; // Limpiar el input para la siguiente letra
    });

    // 4. MANEJAR LA TECLA DE BORRAR (BACKSPACE)
    hiddenInput.addEventListener('keydown', (e) => {
        if (isGameOver) return;
        if (e.key === 'Backspace' && currentTile > currentRow * wordLength) {
            currentTile--;
            tiles[currentTile].textContent = '';
            updateCurrentTileIndicator();
        } else if (e.key === 'Enter' && currentTile > 0 && currentTile % wordLength === 0) {
            checkWord();
        }
    });

    function checkWord() {
        const guess = [];
        const startIndex = currentRow * wordLength;
        for (let i = 0; i < wordLength; i++) {
            guess.push(tiles[startIndex + i].textContent);
        }
        const guessString = guess.join('');

        guessString.split('').forEach((letter, i) => {
            const tile = tiles[startIndex + i];
            setTimeout(() => {
                if (letter === solution[i]) tile.classList.add('correct');
                else if (solution.includes(letter)) tile.classList.add('present');
                else tile.classList.add('absent');
            }, i * 250);
        });

        if (guessString === solution) {
            setTimeout(() => {
                messageArea.textContent = 'You won! 🥳';
                isGameOver = true;
                hiddenInput.blur(); // Ocultar el teclado al ganar
                updateCurrentTileIndicator();
            }, wordLength * 250);
        } else {
            currentRow++;
            if (currentRow >= maxRows) {
                setTimeout(() => {
                    messageArea.textContent = `You lost. The word was: ${solution}`;
                    isGameOver = true;
                    hiddenInput.blur(); // Ocultar el teclado al perder
                    updateCurrentTileIndicator();
                }, wordLength * 250);
            } else {
                setTimeout(updateCurrentTileIndicator, wordLength * 250);
            }
        }
    }
    
    function updateCurrentTileIndicator() {
        tiles.forEach(tile => tile.classList.remove('current'));
        if (!isGameOver && currentTile < maxRows * wordLength) {
            tiles[currentTile].classList.add('current');
        }
    }

    // Iniciar el juego
    updateCurrentTileIndicator();
});