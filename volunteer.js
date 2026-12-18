const typeChoice = document.getElementById("type-choice");
const individualForm = document.getElementById("individual-form");
const groupForm = document.getElementById("group-form");
const volMessage = document.getElementById("vol-message");

// ---------- Fill the "days" dropdowns (1 to 7) ----------
document.querySelectorAll(".days-select").forEach(function (select) {
  select.innerHTML = '<option value="">Select days</option>';
  for (let i = 1; i <= 7; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i + (i === 1 ? " day" : " days");
    select.appendChild(option);
  }
});

// ---------- Location + home picker ----------
function setupHomePicker(prefix) {
  setupLocationPicker(prefix + "-district", prefix + "-taluk", prefix + "-area");

  const district = document.getElementById(prefix + "-district");
  const taluk = document.getElementById(prefix + "-taluk");
  const area = document.getElementById(prefix + "-area");
  const homeSelect = document.getElementById(prefix + "-home");
  const note = document.getElementById(prefix + "-home-note");

  function updateHomes() {
    const orgs = JSON.parse(localStorage.getItem("organizations")) || [];

    const matching = orgs.filter(function (o) {
      return o.district === district.value &&
             o.taluk === taluk.value &&
             o.area === area.value;
    });

    homeSelect.innerHTML = '<option value="">Select a home</option>';
    matching.forEach(function (o) {
      const option = document.createElement("option");
      option.value = o.name;
      option.textContent = o.name;
      homeSelect.appendChild(option);
    });
    homeSelect.disabled = matching.length === 0;

    if (!area.value) {
      note.textContent = "";
    } else if (matching.length === 0) {
      note.textContent = "No homes registered in this area yet. Try another area.";
    } else {
      note.textContent = matching.length + " home(s) found in this area";
    }
  }

  district.addEventListener("change", updateHomes);
  taluk.addEventListener("change", updateHomes);
  area.addEventListener("change", updateHomes);
  updateHomes();
}

setupHomePicker("ind");
setupHomePicker("g");

// ---------- Show / hide screens ----------
document.getElementById("pick-individual").addEventListener("click", function () {
  typeChoice.classList.add("hidden");
  individualForm.classList.remove("hidden");
});

document.getElementById("pick-group").addEventListener("click", function () {
  typeChoice.classList.add("hidden");
  groupForm.classList.remove("hidden");
});

document.querySelectorAll(".back-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    individualForm.classList.add("hidden");
    groupForm.classList.add("hidden");
    typeChoice.classList.remove("hidden");
    volMessage.textContent = "";
  });
});

// ---------- Save helper ----------
function saveRegistration(registration) {
  const all = JSON.parse(localStorage.getItem("volunteers")) || [];
  all.push(registration);
  localStorage.setItem("volunteers", JSON.stringify(all));
}

// ---------- Individual ----------
individualForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!document.getElementById("ind-home").value) {
    alert("Please select a home to volunteer at");
    return;
  }

  const registration = {
    type: "individual",
    people: [{
      name: document.getElementById("ind-name").value,
      phone: document.getElementById("ind-phone").value,
      age: document.getElementById("ind-age").value
    }],
    district: document.getElementById("ind-district").value,
    taluk: document.getElementById("ind-taluk").value,
    area: document.getElementById("ind-area").value,
    home: document.getElementById("ind-home").value,
    days: document.getElementById("ind-days").value
  };

  saveRegistration(registration);
  volMessage.textContent = "Thank you, " + registration.people[0].name +
    "! You will be visiting " + registration.home + " !";
  individualForm.reset();
  document.getElementById("ind-district").dispatchEvent(new Event("change"));
});

// ---------- Group ----------
const groupPeople = document.getElementById("group-people");
const groupStep2 = document.getElementById("group-step2");

document.getElementById("group-continue").addEventListener("click", function () {
  const count = parseInt(document.getElementById("group-count").value);

  if (!count || count < 2 || count > 20) {
    alert("Please enter a number between 2 and 20");
    return;
  }

  groupPeople.innerHTML = "";

  for (let i = 1; i <= count; i++) {
    const block = document.createElement("div");
    block.className = "person-block";
    block.innerHTML = `
      <h4>Person ${i}</h4>
      <input type="text" class="p-name" placeholder="Full name" required>
      <input type="tel" class="p-phone" placeholder="Phone number" required>
            <input type="number" class="p-age" placeholder="Age" min="16" max="90" required>
    `;
    groupPeople.appendChild(block);
  }

  groupPeople.classList.remove("hidden");
  groupStep2.classList.remove("hidden");
});

groupForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!document.getElementById("g-home").value) {
    alert("Please select a home to volunteer at");
    return;
  }

  const people = [];
  document.querySelectorAll(".person-block").forEach(function (block) {
    people.push({
      name: block.querySelector(".p-name").value,
      phone: block.querySelector(".p-phone").value,
      age: block.querySelector(".p-age").value
    });
  });

  const registration = {
    type: "group",
    people: people,
    district: document.getElementById("g-district").value,
    taluk: document.getElementById("g-taluk").value,
    area: document.getElementById("g-area").value,
    home: document.getElementById("g-home").value,
    days: document.getElementById("group-days").value
  };

  saveRegistration(registration);
  volMessage.textContent = "Thank you! Your group of " + people.length +
    " will be visiting " + registration.home + " !";
  groupForm.reset();
  document.getElementById("g-district").dispatchEvent(new Event("change"));
  groupPeople.classList.add("hidden");
  groupStep2.classList.add("hidden");
});