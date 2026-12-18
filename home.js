const floatIcons = ["flower-2", "heart", "sparkles", "leaf", "flame"];

function spawnFloaties(container, count, extraClass) {
  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "floaty " + (extraClass || "");

    const size = 18 + Math.random() * 26;
    span.style.width = size + "px";
    span.style.height = size + "px";
    span.style.left = Math.random() * 100 + "%";
    span.style.animationDuration = (5 + Math.random() * 6) + "s";
    span.style.animationDelay = (Math.random() * 4) + "s";

    const name = floatIcons[Math.floor(Math.random() * floatIcons.length)];
    span.innerHTML = '<i data-lucide="' + name + '"></i>';
    container.appendChild(span);
  }
}

const loader = document.getElementById("loader");
const hero = document.querySelector(".hero");

// Show the loading screen only once per browser tab
let alreadySeen = false;
try {
  alreadySeen = sessionStorage.getItem("seenLoader") === "yes";
} catch (e) {}

if (alreadySeen) {
  loader.remove();
} else {
  spawnFloaties(loader, 22);
}

spawnFloaties(hero, 10, "soft");

// Turn the icon placeholders into real icons
if (window.lucide) {
  lucide.createIcons();
}

if (!alreadySeen) {
  setTimeout(function () {
    loader.classList.add("hide");
    setTimeout(function () {
      loader.remove();
    }, 900);
  }, 2600);

  try {
    sessionStorage.setItem("seenLoader", "yes");
  } catch (e) {}
}

// END OF FILE