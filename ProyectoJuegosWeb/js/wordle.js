document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('game-board');
    const messageArea = document.getElementById('message-area');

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

    // Create the game grid
    for (let i = 0; i < maxRows * wordLength; i++) {
        let tile = document.createElement('div');
        tile.classList.add('tile');
        board.appendChild(tile);
    }

    const tiles = Array.from(document.querySelectorAll('.tile'));

    // Handle keyboard input
    document.addEventListener('keydown', handleKeyPress);

    function handleKeyPress(e) {
        if (e.key === 'Enter') {
            if (currentTile % wordLength === 0 && currentTile > currentRow * wordLength) {
                checkWord();
            }
        } else if (e.key === 'Backspace') {
            if (currentTile > currentRow * wordLength) {
                currentTile--;
                tiles[currentTile].textContent = '';
            }
        } else if (e.key.match(/^[a-z]$/i) && currentTile < (currentRow + 1) * wordLength) {
            tiles[currentTile].textContent = e.key.toUpperCase();
            currentTile++;
        }
    }

    function checkWord() {
        const guess = [];
        const startIndex = currentRow * wordLength;
        for (let i = 0; i < wordLength; i++) {
            guess.push(tiles[startIndex + i].textContent);
        }
        const guessString = guess.join('');

        // Color the tiles
        for (let i = 0; i < wordLength; i++) {
            const tile = tiles[startIndex + i];
            const letter = guessString[i];
            setTimeout(() => {
                if (letter === solution[i]) {
                    tile.classList.add('correct');
                } else if (solution.includes(letter)) {
                    tile.classList.add('present');
                } else {
                    tile.classList.add('absent');
                }
            }, i * 250);
        }

        if (guessString === solution) {
            setTimeout(() => {
                messageArea.textContent = 'You won! 🥳';
                document.removeEventListener('keydown', handleKeyPress);
            }, wordLength * 250);
        } else {
            currentRow++;
            if (currentRow >= maxRows) {
                setTimeout(() => {
                    messageArea.textContent = `You lost. The word was: ${solution}`;
                    document.removeEventListener('keydown', handleKeyPress);
                }, wordLength * 250);
            }
        }
    }
});