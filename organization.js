// ---------- NEEDS OPTIONS ----------
const needOptions = [
  "Companionship and conversation",
  "Medical help / health check-ups",
  "Teaching skills (phone, reading, etc.)",
  "Entertainment and events",
  "Cleaning and maintenance",
  "Food and donations"
];

const needsBox = document.getElementById("needs-options");
const otherCheck = document.getElementById("need-other");
const otherText = document.getElementById("other-text");
const orgForm = document.getElementById("org-form");
const orgMessage = document.getElementById("org-message");

needOptions.forEach(function (need) {
  const label = document.createElement("label");
  label.className = "need-item";
  label.innerHTML = `
    <input type="checkbox" class="need-box" value="${need}">
    <span>${need}</span>
  `;
  needsBox.appendChild(label);
});

otherCheck.addEventListener("change", function () {
  if (otherCheck.checked) {
    otherText.classList.remove("hidden");
    otherText.required = true;
  } else {
    otherText.classList.add("hidden");
    otherText.required = false;
    otherText.value = "";
  }
});

// ---------- LOCATION PICKER ----------
setupLocationPicker("org-district", "org-taluk", "org-area");

// ---------- MAP PIN ----------
const map = L.map("org-map").setView([12.9716, 77.5946], 11);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

let marker = null;
let pinLat = null;
let pinLng = null;
const pinStatus = document.getElementById("pin-status");

function updatePinStatus() {
  pinStatus.textContent = "Pinned: " + pinLat.toFixed(5) + ", " + pinLng.toFixed(5);
}

function setPin(lat, lng) {
  pinLat = lat;
  pinLng = lng;

  if (marker) {
    marker.setLatLng([lat, lng]);
  } else {
    marker = L.marker([lat, lng], { draggable: true }).addTo(map);
    marker.on("dragend", function () {
      const p = marker.getLatLng();
      pinLat = p.lat;
      pinLng = p.lng;
      updatePinStatus();
    });
  }
  updatePinStatus();
}

function resetPin() {
  if (marker) {
    map.removeLayer(marker);
    marker = null;
  }
  pinLat = null;
  pinLng = null;
  pinStatus.textContent = "No location pinned yet";
}

map.on("click", function (e) {
  setPin(e.latlng.lat, e.latlng.lng);
});

document.getElementById("locate-btn").addEventListener("click", function () {
  navigator.geolocation.getCurrentPosition(
    function (pos) {
      setPin(pos.coords.latitude, pos.coords.longitude);
      map.setView([pos.coords.latitude, pos.coords.longitude], 16);
    },
    function () {
      alert("Could not get your location. Please click on the map instead.");
    }
  );
});

// ---------- SAVE ORGANIZATION ----------
orgForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (pinLat === null) {
    alert("Please pin your home's location on the map");
    return;
  }

  const chosen = [];
  document.querySelectorAll(".need-box").forEach(function (box) {
    if (box.checked) {
      chosen.push(box.value);
    }
  });

  if (otherCheck.checked) {
    chosen.push(otherText.value);
  }

  if (chosen.length === 0) {
    alert("Please pick at least one requirement");
    return;
  }

  const org = {
    id: Date.now(),
    name: document.getElementById("org-name").value,
    contact: document.getElementById("org-contact").value,
    phone: document.getElementById("org-phone").value,
    residents: document.getElementById("org-residents").value,
    district: document.getElementById("org-district").value,
    taluk: document.getElementById("org-taluk").value,
    area: document.getElementById("org-area").value,
    lat: pinLat,
    lng: pinLng,
    needs: chosen
  };

  const all = JSON.parse(localStorage.getItem("organizations")) || [];
  all.push(org);
  localStorage.setItem("organizations", JSON.stringify(all));

  orgMessage.textContent = org.name + " is registered!";
  orgForm.reset();
  document.getElementById("org-district").dispatchEvent(new Event("change"));
  otherText.classList.add("hidden");
  resetPin();
});