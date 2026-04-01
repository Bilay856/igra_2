const game = document.getElementById("game");
const car = document.getElementById("car");
const scoreEl = document.getElementById("score");
const boostEl = document.getElementById("boost");

let carX = 175;
let carY = 480;

let speed = 5;
let boost = 100;
let boosting = false;

let score = 0;
let enemies = [];

let keys = {};

// управление
document.addEventListener("keydown", e => {
  keys[e.key.toLowerCase()] = true;
  if (e.code === "Space") boosting = true;
});

document.addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
  if (e.code === "Space") boosting = false;
});

// создание машин сверху
function createEnemy() {
  const enemy = document.createElement("div");
  enemy.classList.add("enemy");

  enemy.style.left = Math.floor(Math.random() * 350) + "px";
  enemy.style.top = "-100px";

  game.appendChild(enemy);
  enemies.push(enemy);
}

// движение врагов
function moveEnemies() {
  enemies.forEach((enemy, index) => {
    let top = parseInt(enemy.style.top);
    enemy.style.top = top + (speed + 2) + "px";

    // если прошёл — увеличиваем счёт
    if (top > 600) {
      enemy.remove();
      enemies.splice(index, 1);
      score++;
      scoreEl.innerText = "Счёт: " + score;
    }

    // столкновение
    if (isCollide(car, enemy)) {
      alert("Ты проиграл! Счёт: " + score);
      location.reload();
    }
  });
}

// проверка столкновения
function isCollide(a, b) {
  const aRect = a.getBoundingClientRect();
  const bRect = b.getBoundingClientRect();

  return !(
    aRect.bottom < bRect.top ||
    aRect.top > bRect.bottom ||
    aRect.right < bRect.left ||
    aRect.left > bRect.right
  );
}

// движение игрока (ВО ВСЕ СТОРОНЫ)
function moveCar() {

  if (keys["a"]) carX -= speed;
  if (keys["d"]) carX += speed;
  if (keys["w"]) carY -= speed;
  if (keys["s"]) carY += speed;

  // буст
  if (boosting && boost > 0) {
    speed = 12;
    boost -= 1;
  } else {
    if (boost < 100) boost += 0.5;
    speed = 5;
  }

  // границы
  if (carX < 0) carX = 0;
  if (carX > 350) carX = 350;

  if (carY < 0) carY = 0;
  if (carY > 520) carY = 520;

  car.style.left = carX + "px";
  car.style.top = carY + "px";

  boostEl.innerText = "Буст: " + Math.floor(boost) + "%";

  requestAnimationFrame(moveCar);
}

// игровой цикл
function gameLoop() {
  moveEnemies();
  requestAnimationFrame(gameLoop);
}

// запуск
setInterval(createEnemy, 1000);
moveCar();
gameLoop();