document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('tiles-grid');
    const message = document.getElementById('tiles-message');

    // 1. ESTRUCTURA DE DATOS: Objetos con propiedades
    // Definimos un set de fichas, asegurándonos de que haya pares para cada atributo.
    const tileData = [
        // Pares por textura: 'solid'
        { id: 1,  shape: 'circle',   texture: 'solid',   color: '#e74c3c' },
        { id: 2,  shape: 'square',   texture: 'solid',   color: '#2ecc71' },
        // Pares por textura: 'striped'
        { id: 3,  shape: 'square',   texture: 'striped', color: '#3498db' },
        { id: 4,  shape: 'triangle', texture: 'striped', color: '#f1c40f' },
        // Pares por forma: 'circle'
        { id: 5,  shape: 'circle',   texture: 'dotted',  color: '#9b59b6' },
        { id: 6,  shape: 'circle',   texture: 'striped', color: '#1abc9c' },
        // Pares por forma: 'square'
        { id: 7,  shape: 'square',   texture: 'dotted',  color: '#e67e22' },
        { id: 8,  shape: 'square',   texture: 'solid',   color: '#34495e' },
    ];

    // Para este demo, duplicamos los datos para tener una cuadrícula de 4x4
    let tiles = [...tileData, ...tileData.map(t => ({...t, id: t.id + 100}))];

    // 2. REGLA DEL JUEGO: Por cuál atributo se deben emparejar.
    // Puedes cambiar 'texture' por 'shape' para otra partida.
    const currentRule = 'texture'; 
    message.textContent = `Find pairs with the same ${currentRule}`;
    
    let selectedTiles = [];
    let matchedTiles = 0;

    function shuffleTiles() {
        tiles.sort(() => 0.5 - Math.random());
    }

    // 3. GENERAR LA CUADRÍCULA a partir de los objetos
    function createGrid() {
        grid.innerHTML = '';
        tiles.forEach(tileInfo => {
            const tileElement = document.createElement('div');
            tileElement.classList.add('tile');
            tileElement.dataset.id = tileInfo.id;
            
            const shapeElement = document.createElement('div');
            shapeElement.classList.add('shape', tileInfo.shape);
            
            const textureElement = document.createElement('div');
            textureElement.classList.add('texture', tileInfo.texture);
            
            // Usar variable CSS para el color
            textureElement.style.setProperty('--tile-color', tileInfo.color);
            
            shapeElement.appendChild(textureElement);
            tileElement.appendChild(shapeElement);

            tileElement.addEventListener('click', () => handleTileClick(tileElement, tileInfo));
            grid.appendChild(tileElement);
        });
    }
    
    // 4. MANEJAR CLICS Y LÓGICA DE EMPAREJAMIENTO
    function handleTileClick(tileElement, tileInfo) {
        if (tileElement.classList.contains('matched') || selectedTiles.some(t => t.id === tileInfo.id)) {
            return;
        }

        tileElement.classList.add('selected');
        selectedTiles.push({element: tileElement, info: tileInfo});

        if (selectedTiles.length === 2) {
            checkMatch();
        }
    }

    function checkMatch() {
        const [first, second] = selectedTiles;

        // Comparamos las fichas basándonos en la regla actual
        if (first.info[currentRule] === second.info[currentRule]) {
            // ¡Es un par!
            first.element.classList.add('matched');
            second.element.classList.add('matched');
            matchedTiles += 2;
            
            // 5. DETECTAR VICTORIA
            if (matchedTiles === tiles.length) {
                message.textContent = "Congratulations! You cleared the board!";
            }
        } else {
            // No es un par, deseleccionar tras un momento
            setTimeout(() => {
                first.element.classList.remove('selected');
                second.element.classList.remove('selected');
            }, 500);
        }
        
        selectedTiles = []; // Limpiar selección
    }

    // Iniciar el juego
    shuffleTiles();
    createGrid();
});