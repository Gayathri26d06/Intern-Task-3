// Game state variables
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

// DOM elements
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const gameModal = document.getElementById('gameModal');
const modalIcon = document.getElementById('modalIcon');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalRestartBtn = document.getElementById('modalRestartBtn');
const confettiContainer = document.getElementById('confetti-container');

// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Initialize game
function initGame() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    restartBtn.addEventListener('click', restartGame);
}

// Handle cell click
function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    // Check if cell is already taken or game is not active
    if (gameBoard[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    // Update game state
    updateCell(clickedCell, clickedCellIndex);
    checkResult();
}

// Update cell with player mark
function updateCell(cell, index) {
    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add('taken');
    cell.classList.add(currentPlayer.toLowerCase());
}

// Check for win or draw
function checkResult() {
    let roundWon = false;
    let winningCombination = [];

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        
        if (gameBoard[a] === '' || gameBoard[b] === '' || gameBoard[c] === '') {
            continue;
        }
        
        if (gameBoard[a] === gameBoard[b] && gameBoard[b] === gameBoard[c]) {
            roundWon = true;
            winningCombination = [a, b, c];
            break;
        }
    }

    if (roundWon) {
        handleWin(winningCombination);
        return;
    }

    // Check for draw
    if (!gameBoard.includes('')) {
        handleDraw();
        return;
    }

    // Switch player
    switchPlayer();
}

// Handle win
function handleWin(combination) {
    statusDisplay.textContent = `Player ${currentPlayer} Wins! 🎉`;
    statusDisplay.style.color = currentPlayer === 'X' ? '#667eea' : '#764ba2';
    gameActive = false;
    
    // Highlight winning cells
    combination.forEach(index => {
        cells[index].classList.add('winner');
    });
    
    // Show restart button
    restartBtn.classList.remove('hidden');
}

// Handle draw
function handleDraw() {
    statusDisplay.textContent = "It's a Draw! 🤝";
    statusDisplay.style.color = '#ff6b6b';
    gameActive = false;
    restartBtn.classList.remove('hidden');
}

// Switch player
function switchPlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
    statusDisplay.style.color = currentPlayer === 'X' ? '#667eea' : '#764ba2';
}

// Restart game
function restartGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    statusDisplay.textContent = "Player X's Turn";
    statusDisplay.style.color = '#667eea';
    restartBtn.classList.add('hidden');
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'x', 'o', 'winner');
    });
}

// Start the game
initGame();