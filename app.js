const tg = window.Telegram?.WebApp;
tg?.ready();
tg?.expand();

let balance = 1000;

const balanceElement = document.getElementById("balance");
const gameElement = document.getElementById("game");

function updateBalance() {
  balanceElement.textContent = balance;
}

function openGame(type) {
  if (type === "color") {
    gameElement.innerHTML = `
      <h2>Красное / чёрное</h2>
      <p>Выбери цвет для виртуальной игры</p>
      <div class="games">
        <button onclick="playColor('red')">🔴 Красное</button>
        <button onclick="playColor('black')">⚫ Чёрное</button>
      </div>
      <p id="result"></p>
    `;
  }

  if (type === "dice") {
    gameElement.innerHTML = `
      <h2>🎲 Кости</h2>
      <p>Нажми кнопку, чтобы бросить кубики</p>
      <button onclick="playDice()">Бросить кубики</button>
      <p id="result"></p>
    `;
  }
}

function playColor(choice) {
  const result = document.getElementById("result");
  const colors = ["red", "black"];
  const random = colors[Math.floor(Math.random() * 2)];

  if (choice === random) {
    balance += 10;
    result.textContent = "🎉 Ты угадал! +10 виртуальных очков";
  } else {
    result.textContent = "Не угадал. Попробуй ещё раз!";
  }

  updateBalance();
}

function playDice() {
  const result = document.getElementById("result");

  const first = Math.floor(Math.random() * 6) + 1;
  const second = Math.floor(Math.random() * 6) + 1;

  result.textContent = `🎲 ${first} + 🎲 ${second} = ${first + second}`;

  if (first + second >= 8) {
    balance += 10;
    result.textContent += " — Победа! +10 виртуальных очков";
  } else {
    result.textContent += " — В этот раз не повезло!";
  }

  updateBalance();
}

updateBalance();
