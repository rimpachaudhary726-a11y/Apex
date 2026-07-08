
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

const player = { x: 220, y: 580, width: 40, height: 40, speed: 6 };
let blocks = [];
let score = 0;
let gameOver = false;
const keys = {};

window.addEventListener("keydown", (e) => (keys[e.key] = true));
window.addEventListener("keyup", (e) => (keys[e.key] = false));

function spawnBlock() {
  const size = 20 + Math.random() * 30;
  blocks.push({
    x: Math.random() * (canvas.width - size),
    y: -size,
    width: size,
    height: size,
    speed: 2 + Math.random() * 3,
  });
}

function collides(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function update() {
  if (gameOver) return;

  if ((keys["ArrowLeft"] || keys["a"]) && player.x > 0) player.x -= player.speed;
  if ((keys["ArrowRight"] || keys["d"]) && player.x < canvas.width - player.width)
    player.x += player.speed;

  if (Math.random() < 0.03) spawnBlock();

  blocks.forEach((b) => (b.y += b.speed));
  blocks = blocks.filter((b) => b.y < canvas.height);

  for (const b of blocks) {
    if (collides(player, b)) {
      gameOver = true;
    }
  }

  score += 1;
  scoreEl.textContent = "Score: " + score;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#4caf50";
  ctx.fillRect(player.x, player.y, player.width, player.height);

  ctx.fillStyle = "#f44336";
  blocks.forEach((b) => ctx.fillRect(b.x, b.y, b.width, b.height));

  if (gameOver) {
    ctx.fillStyle = "#fff";
    ctx.font = "32px sans-serif";
    ctx.fillText("Game Over!", 140, 300);
    ctx.font = "16px sans-serif";
    ctx.fillText("Final score: " + score, 190, 340);
  }
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();
