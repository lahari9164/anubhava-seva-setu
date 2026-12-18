// ---------- 1. BUILD THE BRIDGE ----------
const bridge = document.getElementById("bridge");
const bridgeText = document.getElementById("bridge-text");
const PLANKS = 12;
const planks = [];

for (let i = 0; i < PLANKS; i++) {
  const plank = document.createElement("div");
  plank.className = "plank";
  bridge.appendChild(plank);
  planks.push(plank);
}

// Place the planks along an arch
function layoutBridge() {
  const w = bridge.clientWidth;
  planks.forEach(function (plank, i) {
    const t = i / (PLANKS - 1);
    const rise = 70;
    const y = 4 * rise * t * (1 - t) + 20;
    const slope = (4 * rise * (1 - 2 * t)) / w;
    const angle = Math.atan(slope) * 180 / Math.PI;
    plank.style.left = (t * 100) + "%";
    plank.style.bottom = y + "px";
    plank.style.transform = "rotate(" + (-angle) + "deg)";
  });
}

// Light up planks as the bridge scrolls into view
function updateBridge() {
  const rect = bridge.getBoundingClientRect();
  const vh = window.innerHeight;
  const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.65)));
  const laid = Math.round(progress * PLANKS);

  planks.forEach(function (plank, i) {
    plank.classList.toggle("laid", i < laid);
  });

  if (laid === 0) {
    bridgeText.textContent = "Scroll down to start building.";
  } else if (laid < PLANKS) {
    bridgeText.textContent = laid + " of " + PLANKS + " planks laid. Keep going!";
  } else {
    bridgeText.textContent = "The bridge is complete! Now cross it: sign up below.";
  }
}

layoutBridge();
updateBridge();
window.addEventListener("scroll", updateBridge);
window.addEventListener("resize", function () {
  layoutBridge();
  updateBridge();
});

// ---------- 2. KINDNESS HEART ----------
const heartBtn = document.getElementById("heart-btn");
const heartCount = document.getElementById("heart-count");
const heartMsg = document.getElementById("heart-msg");

const heartSvg =
  '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>' +
  '</svg>';

const heartMessages = {
  1: "Thank you! That's one smile for an elder.",
  5: "5 hearts! Keep going, they can feel it.",
  10: "10 hearts! Now turn them into a real visit above.",
  25: "25! You are basically a volunteer already.",
  50: "50 hearts! Our elders would love to meet you."
};

let hearts = 0;
try {
  hearts = parseInt(localStorage.getItem("kindnessHearts")) || 0;
} catch (e) {}
heartCount.textContent = hearts;

heartBtn.addEventListener("click", function () {
  hearts++;
  heartCount.textContent = hearts;

  try {
    localStorage.setItem("kindnessHearts", hearts);
  } catch (e) {}

  heartBtn.classList.remove("beat");
  void heartBtn.offsetWidth;
  heartBtn.classList.add("beat");

  // Burst of little hearts from the button
  const rect = heartBtn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  for (let i = 0; i < 7; i++) {
    const h = document.createElement("span");
    h.className = "burst-heart";
    const size = 16 + Math.random() * 16;
    h.style.width = size + "px";
    h.style.height = size + "px";
    h.style.left = (cx - size / 2) + "px";
    h.style.top = (cy - size / 2) + "px";
    h.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    h.style.animationDuration = (0.8 + Math.random() * 0.6) + "s";
    h.innerHTML = heartSvg;
    document.body.appendChild(h);
    setTimeout(function () {
      h.remove();
    }, 1500);
  }

  if (heartMessages[hearts]) {
    heartMsg.textContent = heartMessages[hearts];
  }
});

// ---------- 3. WORDS FROM THE HEART ----------
const wisdomQuotes = [
  "Every wrinkle is a chapter. Sit down and read.",
  "An hour of your time can be the best part of someone's week.",
  "Elders planted the shade we rest in today. Visit them, and say thank you.",
  "Listening is the smallest gift that asks for the most patience.",
  "Home is not a place. It is the people who remember your name.",
  "Kindness needs no translation and has no age limit.",
  "A story told is a story saved.",
  "The old are not behind us. They are the road we walked on."
];

const wisdomCard = document.getElementById("wisdom-card");
const wisdomText = document.getElementById("wisdom-text");
let lastQuote = -1;

function toggleWisdom() {
  if (!wisdomCard.classList.contains("flipped")) {
    let n;
    do {
      n = Math.floor(Math.random() * wisdomQuotes.length);
    } while (n === lastQuote);
    lastQuote = n;
    wisdomText.textContent = wisdomQuotes[n];
  }
  wisdomCard.classList.toggle("flipped");
}

wisdomCard.addEventListener("click", toggleWisdom);
wisdomCard.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleWisdom();
  }
});

// END OF FILE