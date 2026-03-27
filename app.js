const die1 = document.getElementById("die1");
const die2 = document.getElementById("die2");
const rollButton = document.getElementById("rollButton");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");

const faces = {
  1: "⚀",
  2: "⚁",
  3: "⚂",
  4: "⚃",
  5: "⚄",
  6: "⚅"
};

let isRolling = false;

function randomDie() {
  return Math.floor(Math.random() * 6) + 1;
}

function randomDurationMs() {
  return Math.floor(Math.random() * 3000) + 2000; // 2000 t/m 4999 ms
}

function setDice(v1, v2) {
  die1.textContent = faces[v1];
  die2.textContent = faces[v2];
}

function startRollingAnimation() {
  die1.classList.add("rolling");
  die2.classList.add("rolling");
}

function stopRollingAnimation() {
  die1.classList.remove("rolling");
  die2.classList.remove("rolling");
}

function rollDice() {
  if (isRolling) return;

  isRolling = true;
  rollButton.disabled = true;
  resultEl.textContent = "Totaal: -";
  statusEl.textContent = "De dobbelstenen rollen...";

  startRollingAnimation();

  const rollInterval = setInterval(() => {
    setDice(randomDie(), randomDie());
  }, 120);

  const duration = randomDurationMs();

  setTimeout(() => {
    clearInterval(rollInterval);

    const final1 = randomDie();
    const final2 = randomDie();
    const total = final1 + final2;

    setDice(final1, final2);
    stopRollingAnimation();

    statusEl.textContent = "De stenen liggen stil";
    resultEl.textContent = `Totaal: ${total}`;

    rollButton.disabled = false;
    isRolling = false;
  }, duration);
}

rollButton.addEventListener("click", rollDice);