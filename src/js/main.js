const canvas = document.getElementById("game");
const buttonPlayAgain = document.getElementById("playAgain");
const winningOverlay = document.getElementById("winning");

const ctx = canvas.getContext("2d");

const cardIdentity = {
  width: 100,
  height: 150,
  gap: 15,
  strokeColor: "blue",
  flippedStrokeColor: "red",
};

const ROW = 4;
const COL = 4;

const EMOJIS = ["🍎", "🍌", "🍒", "🍇", "🍓", "🍑", "🥝", "🍋"];
const cards = [...EMOJIS, ...EMOJIS];

canvas.width = (cardIdentity.width + cardIdentity.gap) * ROW + cardIdentity.gap;
canvas.height =
  (cardIdentity.height + cardIdentity.gap) * COL + cardIdentity.gap;

let cardsFinal = cards
  .sort(() => Math.random() - 0.5)
  .map((value, id) => {
    return {
      id,
      value,
      isFlipped: false,
      isMatched: false,
    };
  });

function drawCard(value, dx, dy) {
  if (value.isFlipped) {
    ctx.strokeStyle = cardIdentity.flippedStrokeColor;
  } else {
    ctx.strokeStyle = cardIdentity.strokeColor;
  }
  ctx.beginPath();
  ctx.roundRect(dx, dy, cardIdentity.width, cardIdentity.height, 10);
  ctx.stroke();

  if (value.isFlipped) {
    ctx.font = "bold 48px arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      value.value,
      dx + cardIdentity.width / 2,
      dy + cardIdentity.height / 2,
    );
  } else {
    ctx.font = "bold 48px arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      "?",
      dx + cardIdentity.width / 2,
      dy + cardIdentity.height / 2,
    );
  }
}

function renderAll() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let index = 0;
  for (let r = 0; r < ROW; r++) {
    for (let c = 0; c < COL; c++) {
      const value = cardsFinal[index];
      let dx = c * (cardIdentity.width + cardIdentity.gap) + cardIdentity.gap;
      let dy = r * (cardIdentity.height + cardIdentity.gap) + cardIdentity.gap;
      drawCard(value, dx, dy);
      index++;
    }
  }
  checkAllMatched();
}

function getCardIndexFromCLick(clickX, clickY) {
  let counter = 0;
  for (let r = 0; r < ROW; r++) {
    for (let c = 0; c < COL; c++) {
      let dx = c * (cardIdentity.width + cardIdentity.gap) + cardIdentity.gap;
      let dy = r * (cardIdentity.height + cardIdentity.gap) + cardIdentity.gap;
      let lebarEventClickCard = dx + cardIdentity.width;
      let panjangEventClickCard = dy + cardIdentity.height;
      if (
        clickX >= dx &&
        clickX <= lebarEventClickCard &&
        clickY >= dy &&
        clickY <= panjangEventClickCard
      ) {
        return counter;
      }
      counter++;
    }
  }
  return -1;
}

let card1, card2;

canvas.addEventListener("click", (event) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mouseX = (event.clientX - rect.left) * scaleX;
  const mouseY = (event.clientY - rect.top) * scaleY;

  const idx = getCardIndexFromCLick(mouseX, mouseY);

  if (idx !== -1 && !cardsFinal[idx].isMatched) {
    if (card1 === undefined) {
      card1 = idx;
    } else if (typeof card1 == "number") {
      card2 = idx;
      if (cardsFinal[card1].value === cardsFinal[card2].value) {
        cardsFinal[card1].isMatched = true;
        cardsFinal[card2].isMatched = true;
        card1 = undefined;
        card2 = undefined;
        renderAll();
      } else {
        setTimeout(() => {
          cardsFinal[card1].isFlipped = false;
          cardsFinal[card2].isFlipped = false;
          card1 = undefined;
          card2 = undefined;
          renderAll();
        }, 500);
      }
    }
    cardsFinal[idx].isFlipped = true;
    renderAll();
  }
});

function checkAllMatched() {
  const winn = cardsFinal.every((item) => item.isMatched === true);

  if (winn) {
    winningOverlay.classList.add("flex");
    winningOverlay.classList.remove("hidden");
  }
}

buttonPlayAgain.addEventListener("click", () => {
  cardsFinal = cards
    .sort(() => Math.random() - 0.5)
    .map((value, id) => {
      return {
        id,
        value,
        isFlipped: false,
        isMatched: false,
      };
    });

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  renderAll();

  winningOverlay.classList.remove("flex");
  winningOverlay.classList.add("hidden");
});

renderAll();
