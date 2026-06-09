const characters = [
    'subaru',
    'emilia',
    'reinhard2',
    'beatrice',
    'otto',
    'garfiel',
    'regulus3',
    'liliana',
    'gula',
    'sirius'
];

const gameBoard = document.getElementById('gameBoard');
const moveCounter = document.getElementById('moveCounter');
const playerNameDisplay = document.getElementById('playerName');
const foundPairsCounter = document.getElementById('foundPairs');
const remainingPairsCounter = document.getElementById('remainingPairs');

let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let boardLocked = false;
let firstFlip = true;

function createCard(character) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.character = character;
    const front = document.createElement('div');
    front.className = 'face front';
    const frontImg = document.createElement('img');
    frontImg.src = 'imagens_mg/carta_a.jpg';
    front.appendChild(frontImg);
    const back = document.createElement('div');
    back.className = 'face back';
    const backImg = document.createElement('img');
    backImg.src = `imagens_mg/${character}.png`;
    back.appendChild(backImg);
    card.appendChild(front);
    card.appendChild(back);
    card.addEventListener('click', flipCard);
    return card;
}

function flipCard() {
    if (boardLocked || this.classList.contains('flipped') || flippedCards.length >= 2) return;
    this.classList.add('flipped');
    flippedCards.push(this);
    if (firstFlip) {
        const bgMusic = document.getElementById('bgMusic');
        bgMusic.play();
        firstFlip = false;
    }
    if (flippedCards.length === 2) {
        moves++;
        moveCounter.textContent = moves;
        boardLocked = true;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.character === card2.dataset.character) {
        const char = card1.dataset.character;
        card1.querySelector('.face.front img').src = `imagens_mg/${char}.png`;
        card2.querySelector('.face.front img').src = `imagens_mg/${char}.png`;
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        updatePairCounters();
        boardLocked = false;
        if (matchedPairs === characters.length) {
            setTimeout(() => alert('Parabéns! Você venceu!'), 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            boardLocked = false;
        }, 1500);
    }
    flippedCards = [];
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function loadPlayerName() {
    const name = localStorage.getItem('playerName');
    playerNameDisplay.textContent = name ? name : 'Visitante';
}

function updatePairCounters() {
    foundPairsCounter.textContent = matchedPairs;
    remainingPairsCounter.textContent = characters.length - matchedPairs;
}

function initGame() {
    const cards = characters.concat(characters); // duplicate for pairs
    shuffle(cards);
    cards.forEach(character => {
        const card = createCard(character);
        gameBoard.appendChild(card);
    });
    updatePairCounters();
    // Tocar música de fundo
    const bgMusic = document.getElementById('bgMusic');
    bgMusic.play().catch(e => console.log('Autoplay blocked, music will play on first click'));
}

loadPlayerName();
initGame();
