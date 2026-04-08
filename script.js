console.log("JS OK");
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
for (let i = 0; i < 200; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2,
    speed: Math.random() * 0.5
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";

  stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    s.y += s.speed;
     if (s.y > canvas.height) s.y = 0;
  });

  requestAnimationFrame(drawStars);
}

drawStars();

function sendWish() {
  const input = document.getElementById("wishInput");
  const text = input.value.trim();
  if (!text) return;

  const wish = document.createElement("div");
  wish.className = "wish";
  wish.innerText = text;

  wish.style.left = Math.random() * window.innerWidth + "px";
  wish.style.top = window.innerHeight + "px";

  document.body.appendChild(wish);
  setTimeout(() => wish.remove(), 5000);

  input.value = "";
}

setInterval(() => {
  const lantern = document.createElement("div");
  lantern.className = "lantern";
  lantern.style.left = Math.random() * window.innerWidth + "px";
  lantern.style.top = window.innerHeight + "px";

  document.body.appendChild(lantern);
  setTimeout(() => lantern.remove(), 10000);
}, 1500);
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
// ✨ MAGIC CURSOR TRAIL
window.addEventListener("mousemove", (e) => {
  const sparkle = document.createElement("div");
  sparkle.className = "magic";
  sparkle.style.left = e.clientX + "px";
  sparkle.style.top = e.clientY + "px";
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1000);
});

// 🌠 SHOOTING STARS
setInterval(() => {
  const shooting = document.createElement("div");
  shooting.style.position = "absolute";
  shooting.style.width = "2px";
  shooting.style.height = "80px";
  shooting.style.background = "linear-gradient(white, transparent)";
  shooting.style.left = Math.random() * window.innerWidth + "px";
  shooting.style.top = "0px";
  shooting.style.transform = "rotate(45deg)";
  shooting.style.opacity = "0.8";
  shooting.style.zIndex = "2";

  document.body.appendChild(shooting);

  let pos = 0;
  const fall = setInterval(() => {
    pos += 10;
    shooting.style.top = pos + "px";
    shooting.style.left = (parseInt(shooting.style.left) + 5) + "px";

    if (pos > window.innerHeight) {
      clearInterval(fall);
      shooting.remove();
    }
  }, 30);
}, 3000);