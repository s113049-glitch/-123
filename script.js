document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const movesCountSpan = document.getElementById('moves-count');
    const restartBtn = document.getElementById('restart-btn');

    const symbols = ['☀', '☁', '☂', '☃', '☄', '★', '☆', '☇'];
    let cards = [...symbols, ...symbols];

    let flippedCards = [];
    let matchedPairs = 0;
    let moves = 0;
    let canFlip = true;

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function createBoard() {
        gameBoard.innerHTML = '';
        shuffle(cards);
        cards.forEach(symbol => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.symbol = symbol;

            card.innerHTML = `
                <div class="card-face card-front">?</div>
                <div class="card-face card-back">${symbol}</div>
            `;

            card.addEventListener('click', () => flipCard(card));
            gameBoard.appendChild(card);
        });
    }

    function flipCard(card) {
        if (!canFlip || card.classList.contains('flipped') || flippedCards.length >= 2) {
            return;
        }

        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            updateMoves();
            checkForMatch();
        }
    }

    function checkForMatch() {
        const [card1, card2] = flippedCards;
        if (card1.dataset.symbol === card2.dataset.symbol) {
            // Match
            matchedPairs++;
            flippedCards = [];
            if (matchedPairs === symbols.length) {
                setTimeout(() => alert('恭喜你！你贏了！'), 500);
            }
        } else {
            // No match
            canFlip = false;
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
                canFlip = true;
            }, 1000);
        }
    }

    function updateMoves() {
        moves++;
        movesCountSpan.textContent = moves;
    }

    function restartGame() {
        flippedCards = [];
        matchedPairs = 0;
        moves = 0;
        canFlip = true;
        movesCountSpan.textContent = '0';
        createBoard();
    }

    restartBtn.addEventListener('click', restartGame);

    // Initial game setup
    createBoard();
});
