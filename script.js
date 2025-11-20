const tiles = Array.from(document.querySelectorAll('.tile'));
const gameDisplay = document.querySelector('.display');
const playerDisplay = document.querySelector('.display-player');
const announcer = document.querySelector('.announcer');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let isGameActive = true;

const PLAYERX_WON = 'PLAYERX_WON';
const PLAYERO_WON = 'PLAYERO_WON';
const TIE = 'TIE';

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// --- Core Game Functions ---

function handleResultValidation() {
    let roundWon = false;
    for (let i = 0; i <= 7; i++) {
        const winCondition = winningConditions[i];
        const a = board[winCondition[0]];
        const b = board[winCondition[1]];
        const c = board[winCondition[2]];

        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        announce(currentPlayer === 'X' ? PLAYERX_WON : PLAYERO_WON);
        isGameActive = false;
        return;
    }

    // Check for a Tie
    if (!board.includes('')) {
        announce(TIE);
        isGameActive = false;
    }
}

function announce(type) {
    let message = '';
    
    // 1. Determine the message content
    switch(type){
        case PLAYERO_WON:
            message = 'Player <span class="playerO">O</span> Won!';
            break;
        case PLAYERX_WON:
            message = 'Player <span class="playerX">X</span> Won!';
            break;
        case TIE:
            message = 'Tie!';
    }
    
    // 2. Set the Announcer/Modal content
    announcer.innerHTML = `
        <div class="announcer-message">${message}</div>
        <button id="newGameButton">New Game</button>
    `;
    
    // 3. Show the Modal and hide the regular turn display
    announcer.classList.remove('hide');
    gameDisplay.classList.add('hide');

    // 4. Add event listener to the NEW GAME button that was just created
    document.getElementById('newGameButton').addEventListener('click', resetBoard);
}

function updateBoard(index) {
    board[index] = currentPlayer;
}

function changePlayer() {
    playerDisplay.classList.remove(`player${currentPlayer}`);
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    playerDisplay.innerText = currentPlayer;
    playerDisplay.classList.add(`player${currentPlayer}`);
}

function userAction(tile, index) {
    if(isGameActive && board[index] === '') {
        tile.innerText = currentPlayer;
        tile.classList.add(`player${currentPlayer}`);
        updateBoard(index);
        handleResultValidation();
        if (isGameActive) { // Only change player if the game is still active
            changePlayer();
        }
    }
}

function resetBoard() {
    board = ['', '', '', '', '', '', '', '', ''];
    isGameActive = true;
    
    // Hide the Announcer/Modal and show the regular turn display
    announcer.classList.add('hide');
    gameDisplay.classList.remove('hide');

    // Reset current player display to 'X' starting
    if (currentPlayer === 'O') {
        changePlayer();
    }
    
    // Clear tiles
    tiles.forEach(tile => {
        tile.innerText = '';
        tile.classList.remove('playerX');
        tile.classList.remove('playerO');
    });
}

// --- Event Listeners ---

tiles.forEach( (tile, index) => {
    tile.addEventListener('click', () => userAction(tile, index));
});