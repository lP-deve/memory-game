const cardsContainer = document.querySelector(".cards");
const resetBtn = document.querySelector(".reset");
const scoreDisplay = document.querySelector(".score");
const triesDisplay = document.querySelector(".tries");
const modal = document.querySelector(".modal");

const images = [
    "imgs/balls.jpg", "imgs/download (1).jpg", "imgs/download (2).jpg", "imgs/download (3).jpg",
    "imgs/download.jpg", "imgs/gifts.jpg", "imgs/tree.jpg", "imgs/Санта.jpg",
    "imgs/balls.jpg", "imgs/download (1).jpg", "imgs/download (2).jpg", "imgs/download (3).jpg",
    "imgs/download.jpg", "imgs/gifts.jpg", "imgs/tree.jpg", "imgs/Санта.jpg"
];

let firstCard = null;
let secondCard = null;
let preventClick = false;
let score = 0;
let tries = 0;

function game(card, imgSrc) {
    card.addEventListener("click", () => {
        if (preventClick) return;
        if (card === firstCard) return;
        if (card.classList.contains("matched")) return;

        card.innerHTML = `<img src="${imgSrc}" class="card">`;
        
        card.style.transform = "rotateY(180deg)";
        card.style.transition= "0.8s";

        if (!firstCard) {
            firstCard = card;
        } else {
            secondCard = card;
            preventClick = true;
            tries++;
            triesDisplay.textContent = tries;

            const firstImg = firstCard.querySelector("img").src;
            const secondImg = secondCard.querySelector("img").src;

            if (firstImg === secondImg) {
                score++;
                scoreDisplay.textContent = score;

                firstCard.classList.add("matched");
                secondCard.classList.add("matched");

                resetTurn();

                if (score === images.length / 2) {
                    modal.style.display = "block";
                    cardsContainer.style.opacity = "0.4";

                    setTimeout(() => {
                        modal.style.display = "none";
                        cardsContainer.style.opacity = "1";
                    }, 2000);
                }
            } else {
                setTimeout(() => {
                    firstCard.innerHTML = `<img src="mygifts.jpg" class="img">`;
                    secondCard.innerHTML = `<img src="mygifts.jpg" class="img">`;
                    firstCard.style.transform = "rotateY(0deg)";
                    secondCard.style.transform = "rotateY(0deg)";
                    resetTurn();
                }, 1000);
            }
        }
    });
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    preventClick = false;
}

function createCards() {
    images.sort(() => Math.random() - 0.5);
    cardsContainer.innerHTML = "";
    score = 0;
    tries = 0;

    scoreDisplay.textContent = score;
    triesDisplay.textContent = tries;

    images.forEach(imgSrc => {
        const card = document.createElement("div");
        card.classList.add("card-wrapper");
        card.innerHTML = `<img src="mygifts.jpg" class="img">`;
        cardsContainer.appendChild(card);

        game(card, imgSrc);
    });
}

resetBtn.addEventListener("click", createCards);
createCards();
