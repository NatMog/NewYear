// ---------- СНЕГ ----------
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let flakes = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createFlakes(count) {
  flakes = [];
  for (let i = 0; i < count; i++) {
    flakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,        // радиус снежинки
      speed: Math.random() * 1.5 + 0.5, // скорость падения
      drift: Math.random() * 1 - 0.5    // лёгкий снос вбок
    });
  }
}

function drawFlakes() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.beginPath();
  for (const f of flakes) {
    f.y += f.speed;
    f.x += f.drift;
    if (f.y > canvas.height) {
      f.y = -5;
      f.x = Math.random() * canvas.width;
    }
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
  }
  ctx.fill();
  requestAnimationFrame(drawFlakes);
}

window.addEventListener("resize", () => {
  resize();
  createFlakes(150);
});

resize();
createFlakes(150);
drawFlakes();

// ---------- СЮРПРИЗ ----------
const btn = document.getElementById("btn");
const wish = document.getElementById("wish");

btn.addEventListener("click", () => {
  wish.classList.remove("hidden");
  btn.textContent = "🎄 С праздником!";
  createFlakes(400); // снегопад усиливается!
});
