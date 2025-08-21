document.addEventListener("DOMContentLoaded", () => {
  const startButton = document.querySelector(".my-button");
  const cardContainer = document.getElementById("cardContainer");
  const deckDiv = document.getElementById("deck");
  const drawnCardDiv = document.getElementById("drawnCard");

  const suits = [
    { name: "spade", symbol: "♠" },
    { name: "club", symbol: "♣" },
    { name: "heart", symbol: "♥" },
    { name: "diamond", symbol: "♦" }
  ];
  const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  let deck = [];

  startButton.addEventListener("click", () => {
    startButton.style.display = "none";
    cardContainer.classList.remove("hidden");
    prepareDeck();
    setInterval(()=> {
      if(deck.length > 0){
        const card = drawCard();
        showCard(card);
      }
    }, 10000);
    renderDeckBacks();
    drawnCardDiv.classList.add("hidden");
  });

  deckDiv.addEventListener("click", () => {
    if (deck.length === 0) {
      alert("Brak więcej kart!");
      return;
    }
    const card = drawCard();
    showCard(card);
  });

  function prepareDeck() {
    deck = [];
    for (const suit of suits) {
      for (const value of values) {
        deck.push({ suit, value });
      }
    }
    deck = deck.sort(() => Math.random() - 0.5);
  }

  function renderDeckBacks() {
    deckDiv.innerHTML = "";
    for (let i = 0; i < 4; i++) {
      const backCard = document.createElement("div");
      backCard.classList.add("deck-card");
      deckDiv.appendChild(backCard);
    }
  }

  function drawCard() {
    return deck.pop();
  }

  function showCard(card) {

    drawnCardDiv.classList.remove("red");
    drawnCardDiv.classList.remove("black");


    const isRed = card.suit.name === "heart" || card.suit.name === "diamond";
    drawnCardDiv.style.color = isRed ? "red" : "black";


    drawnCardDiv.querySelector(".corner.top-left .value").textContent = card.value;
    drawnCardDiv.querySelector(".corner.top-left .suit").textContent = card.suit.symbol;
    drawnCardDiv.querySelector(".corner.bottom-right .value").textContent = card.value;
    drawnCardDiv.querySelector(".corner.bottom-right .suit").textContent = card.suit.symbol;
    drawnCardDiv.querySelector(".center").textContent = card.suit.symbol;

    drawnCardDiv.classList.remove("hidden");
  }
});
