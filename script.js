// ---------- HOMES ----------
const defaultHomes = [
  { id: 1, name: "Sneha Nilaya", area: "Jayanagar", needs: "Storytelling and company" },
  { id: 2, name: "Shanthi Ashram", area: "Indiranagar", needs: "Help with events and games" },
  { id: 3, name: "Anand Vihar", area: "Whitefield", needs: "Teaching phone and tech basics" }
];

let homes = JSON.parse(localStorage.getItem("homes")) || defaultHomes;

const homesList = document.getElementById("homes-list");
const homeSelect = document.getElementById("v-home");

function showHomes() {
  homesList.innerHTML = "";
  homeSelect.innerHTML = '<option value="">Select an old age home</option>';

  homes.forEach(function (home) {
    const card = document.createElement("div");
    card.className = "home-card";
    card.innerHTML = `
      <h3>${home.name}</h3>
      <p> ${home.area}</p>
      <p>Needs: ${home.needs}</p>
    `;
    homesList.appendChild(card);

    const option = document.createElement("option");
    option.value = home.name;
    option.textContent = home.name;
    homeSelect.appendChild(option);
      showStats();
  });
}

const homeForm = document.getElementById("home-form");
const homeMessage = document.getElementById("home-message");

homeForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const newHome = {
    id: Date.now(),
    name: document.getElementById("h-name").value,
    area: document.getElementById("h-area").value,
    needs: document.getElementById("h-needs").value
  };

  homes.push(newHome);
  localStorage.setItem("homes", JSON.stringify(homes));

  homeMessage.textContent = newHome.name + " is now on the portal 💛";
  homeForm.reset();
  showHomes();
});

// ---------- BOOKINGS ----------
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

const form = document.getElementById("volunteer-form");
const message = document.getElementById("form-message");
const bookingsList = document.getElementById("bookings-list");

function showBookings() {
      showStats();
  bookingsList.innerHTML = "";

  if (bookings.length === 0) {
    bookingsList.innerHTML = "<p>No visits booked yet.</p>";
    return;
  }

  bookings.forEach(function (b, index) {
    const item = document.createElement("div");
    item.className = "booking-item";
    item.innerHTML = `
      <span>
        <strong>${b.name}</strong> is visiting
        <strong>${b.home}</strong> on ${b.date}
      </span>
      <button class="cancel-btn" data-index="${index}">Cancel</button>
    `;
    bookingsList.appendChild(item);
  });
}

// One listener handles every Cancel button
bookingsList.addEventListener("click", function (e) {
  if (e.target.classList.contains("cancel-btn")) {
    const index = e.target.dataset.index;
    bookings.splice(index, 1);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    showBookings();
  }
});

  bookings.forEach(function (b) {
    const item = document.createElement("div");
    item.className = "booking-item";
    item.innerHTML = `
      <strong>${b.name}</strong> is visiting
      <strong>${b.home}</strong> on ${b.date}
    `;
    bookingsList.appendChild(item);
  });


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const booking = {
    name: document.getElementById("v-name").value,
    phone: document.getElementById("v-phone").value,
    home: document.getElementById("v-home").value,
    date: document.getElementById("v-date").value
  };

  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  message.textContent = "Thank you, " + booking.name + "! Your visit is booked 💛";
  form.reset();
  showBookings();
});
function showStats() {
  document.getElementById("stats").innerHTML = `
    <div class="stat"><strong>${homes.length}</strong><span>Homes</span></div>
    <div class="stat"><strong>${bookings.length}</strong><span>Visits booked</span></div>
  `;
}

// ---------- START ----------
document.getElementById("v-date").min = new Date().toISOString().split("T")[0];
showHomes();
showBookings();