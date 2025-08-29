document.addEventListener('DOMContentLoaded', () => {

    // 1. CREAR UNA LISTA DE PUZZLES PREDEFINIDOS
    const puzzles = [
        {
            centerLetter: 'N',
            outerLetters: ['I', 'G', 'H', 'T', 'A', 'L'],
            wordList: ["NIGHT", "LIGHT", "THING", "HINT", "GAIN", "GIANT", "TAIL", "NAIL", "HIGH", "NINTH", "HATING", "NAILING", "LINT", "THAN"]
        },
        {
            centerLetter: 'R',
            outerLetters: ['A', 'C', 'E', 'L', 'P', 'T'],
            wordList: ["CARPET", "ACCEPT", "TRACE", "PALATE", "PECTORAL", "CARE", "CART", "PART", "RATE", "RACE", "REACT", "TEAR"]
        },
        {
            centerLetter: 'I',
            outerLetters: ['D', 'L', 'M', 'N', 'A', 'W'],
            wordList: ["WILD", "MAIN", "LAND", "MIND", "NAIL", "WIND", "MIDLAND", "MAINLAND", "INLAID", "MAIL", "DIAL"]
        }
    ];

    // 2. SELECCIONAR UN PUZZLE ALEATORIO AL CARGAR LA PÁGINA
    const randomPuzzle = puzzles[Math.floor(Math.random() * puzzles.length)];

    // 3. USAR LAS VARIABLES DEL PUZZLE SELECCIONADO
    const centerLetter = randomPuzzle.centerLetter;
    let outerLetters = randomPuzzle.outerLetters;
    const validWords = randomPuzzle.wordList;
    const allLetters = [centerLetter, ...outerLetters];

    // --- El resto del código usa estas variables dinámicas ---
    
    const hive = document.querySelector('.hive');
    const submitButton = document.getElementById('submit-word');
    const foundWordsList = document.getElementById('found-words-list');
    const scoreDisplay = document.getElementById('score');
    const messageArea = document.createElement('div');
    messageArea.classList.add('message-area');
    hive.after(messageArea);

    const shuffleButton = document.getElementById('shuffle-button');
    const deleteButton = document.getElementById('delete-button');
    let currentWord = '';

    let score = 0;
    const foundWords = new Set();

    function createHexagons() {
        hive.innerHTML = '';
        const centerHex = document.createElement('div');
        centerHex.classList.add('hexagon', 'center');
        centerHex.textContent = centerLetter;
        centerHex.addEventListener('click', () => addLetter(centerLetter));
        hive.appendChild(centerHex);
        
        outerLetters.forEach(letter => {
            const outerHex = document.createElement('div');
            outerHex.classList.add('hexagon');
            outerHex.textContent = letter;
            outerHex.addEventListener('click', () => addLetter(letter));
            hive.appendChild(outerHex);
        });
    }
    
    function addLetter(letter) {
        currentWord += letter;
        updateInputDisplay();
    }
    
    function shuffleLetters() {
        for (let i = outerLetters.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [outerLetters[i], outerLetters[j]] = [outerLetters[j], outerLetters[i]];
        }
        createHexagons();
    }

    function deleteLetter() {
        currentWord = currentWord.slice(0, -1);
        updateInputDisplay();
    }


    function updateInputDisplay() {
        document.getElementById('current-word-display').textContent = currentWord;
    }
    
    function checkWord() {
        const word = currentWord.toUpperCase();
        
        if (word.length < 4) {
            showMessage("Word must be at least 4 letters long.");
            return;
        }
        if (!word.includes(centerLetter)) {
            showMessage(`Word must include the center letter '${centerLetter}'.`);
            return;
        }
        for (let letter of word) {
            if (!allLetters.includes(letter)) {
                showMessage("Word contains letters not in the puzzle.");
                return;
            }
        }
        if (foundWords.has(word)) {
            showMessage("You have already found this word.");
            return;
        }
        if (!validWords.includes(word)) {
            showMessage("Not in our word list.");
            return;
        }

        foundWords.add(word);
        const li = document.createElement('li');
        li.textContent = word;
        foundWordsList.appendChild(li);
        
        score += (word.length > 4) ? word.length : 1;
        scoreDisplay.textContent = `Score: ${score}`;
        
        currentWord = '';
        updateInputDisplay();
        showMessage("Good job!", "success");
    }
    
    function showMessage(msg, type = "error") {
        messageArea.textContent = msg;
        messageArea.className = `message-area ${type}`;
        setTimeout(() => {
            messageArea.textContent = '';
            messageArea.className = 'message-area';
        }, 2000);
    }
    
    submitButton.addEventListener('click', checkWord);
    shuffleButton.addEventListener('click', shuffleLetters);
    deleteButton.addEventListener('click', deleteLetter);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            checkWord();
        } else if (e.key === 'Backspace') {
            deleteLetter();
        } else if (allLetters.includes(e.key.toUpperCase())) {
            addLetter(e.key.toUpperCase());
        }
    });

    createHexagons();
});