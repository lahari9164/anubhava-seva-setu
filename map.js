const allMap = L.map("all-homes-map").setView([12.9716, 77.5946], 11);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "© OpenStreetMap contributors"
}).addTo(allMap);

// Makes text safe before putting it inside the popup
function safe(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

const orgs = JSON.parse(localStorage.getItem("organizations")) || [];

// Only homes that have a pinned location can be shown
const pinned = orgs.filter(function (o) {
  return o.lat !== undefined && o.lng !== undefined;
});

const countText = document.getElementById("map-count");

if (pinned.length === 0) {
  countText.textContent = "No homes have pinned their location yet.";
} else {
  countText.textContent = pinned.length + " home(s) on the map. Click a pin for details.";

  const bounds = [];

  pinned.forEach(function (o) {
          const popup = `
      <strong>${safe(o.name)}</strong><br>
      ${o.address ? safe(o.address) + "<br>" : ""}
      Area: ${safe(o.area)}, ${safe(o.taluk)}, ${safe(o.district)}<br>
      ${o.residents ? "Residents: " + safe(o.residents) + "<br>" : ""}
      Needs: ${o.needs.map(safe).join(", ")}<br>
      <a href="https://www.google.com/maps/dir/?api=1&destination=${o.lat},${o.lng}" target="_blank">Get directions</a>
    `;

    L.marker([o.lat, o.lng]).addTo(allMap).bindPopup(popup);
    bounds.push([o.lat, o.lng]);
  });

  // Zoom the map so every pin is visible
  allMap.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
}