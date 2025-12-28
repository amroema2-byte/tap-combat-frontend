const tg = window.Telegram.WebApp;
tg.expand();

const API = "https://tap-combat.onrender.com";

let score = 0;
let power = 1;

const scoreEl = document.getElementById("score");
const powerEl = document.getElementById("power");
const modal = document.getElementById("countryModal");

async function init() {
  const res = await fetch(`${API}/me`, {
    headers: { Authorization: tg.initData }
  });
  const data = await res.json();

  if (!data.country) modal.classList.remove("hidden");

  score = data.points;
  power = data.power;
  scoreEl.innerText = score;
  powerEl.innerText = power;
}

document.getElementById("tapBtn").onclick = async () => {
  tg.HapticFeedback.impactOccurred("medium");
  score += power;
  scoreEl.innerText = score;

  fetch(`${API}/tap`, {
    method: "POST",
    headers: { Authorization: tg.initData }
  });
};

async function saveCountry() {
  const country = document.getElementById("countrySelect").value;
  await fetch(`${API}/country`, {
    method: "POST",
    headers: {
      Authorization: tg.initData,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ country })
  });
  modal.classList.add("hidden");
}

function buyBoost() {
  const stars = Number(document.getElementById("starAmount").value);
  if (!stars) return;

  tg.openInvoice(`${API}/invoice?stars=${stars}`);
}

async function loadLeaderboard() {
  const res = await fetch(`${API}/leaderboard`);
  const users = await res.json();

  const box = document.getElementById("leaderboard");
  box.innerHTML = users.map((u, i) => `
    <div class="flex justify-between py-1">
      <span>${i + 1}. ${u.username}</span>
      <span>${u.points}</span>
    </div>
  `).join("");

  box.classList.remove("hidden");
}

init();
