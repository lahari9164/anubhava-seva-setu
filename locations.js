// Location lists for the portal. Please double-check names before your final demo.
const locations = {
  "Bengaluru Urban": {
    "Bengaluru North": [
      "Basaveshwar Nagar",
      "Goraguntepalya",
      "Hebbal",
      "Jalahalli",
      "Malleshwaram",
      "Nandini Layout",
      "Palace Road",
      "Peenya",
      "Rajajinagar",
      "Sanjay Nagar",
      "Shivaji Nagar",
      "Sunkadakatte",
      "Vidyaranyapura",
      "Vijayanagar",
      "Yelahanka",
      "Yelahanka New Town",
      "Yeshwanthpur"
    ],
    "Bengaluru South": [
      "BTM Layout",
      "Banashankari",
      "Basavanagudi",
      "Begur",
      "Bilekahalli",
      "Bommanahalli",
      "Hulimavu",
      "JP Nagar",
      "Jayanagar",
      "Kanakapura Road",
      "Kengeri",
      "Rajarajeshwari Nagar",
      "Richmond Town",
      "Uttarahalli"
    ],
    "Bengaluru East": [
      "Banaswadi",
      "Bellandur",
      "HSR Layout",
      "Indiranagar",
      "KR Puram",
      "Koramangala",
      "Mahadevapura",
      "Marathahalli",
      "Siddapura",
      "Thirumalashettyhalli",
      "Whitefield"
    ],
    "Anekal": [
      "Attibele",
      "Electronic City",
      "Jigani",
      "Marsur",
      "Sarjapur"
    ]
  },
  "Bengaluru Rural": {
    "Devanahalli": [
      "Devanahalli Town",
      "Vijayapura"
    ],
    "Doddaballapura": [
      "Doddaballapura Town",
      "Tubagere"
    ],
    "Hosakote": [
      "Hosakote Town",
      "Nandagudi"
    ]
  },
  "Mysuru": {
    "Mysuru": [
      "Jayalakshmipuram",
      "Kuvempunagar",
      "Saraswathipuram",
      "Vijayanagar"
    ],
    "Nanjangud": [
      "Kadakola",
      "Nanjangud Town"
    ],
    "Hunsur": [
      "Bilikere",
      "Hunsur Town"
    ]
  },
  "Dharwad": {
    "Hubballi": [
      "Gokul Road",
      "Keshwapur",
      "Vidyanagar"
    ],
    "Dharwad": [
      "Jubilee Circle",
      "Saptapur",
      "Vidyagiri"
    ]
  }
};

function fillSelect(select, placeholder, items) {
  select.innerHTML = '<option value="">' + placeholder + '</option>';
  items.forEach(function (item) {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    select.appendChild(option);
  });
  select.disabled = items.length === 0;
}

function setupLocationPicker(districtId, talukId, areaId) {
  const districtSelect = document.getElementById(districtId);
  const talukSelect = document.getElementById(talukId);
  const areaSelect = document.getElementById(areaId);

  fillSelect(districtSelect, "Select district", Object.keys(locations));
  fillSelect(talukSelect, "Select taluk", []);
  fillSelect(areaSelect, "Select area", []);

  districtSelect.addEventListener("change", function () {
    const taluks = districtSelect.value ? Object.keys(locations[districtSelect.value]) : [];
    fillSelect(talukSelect, "Select taluk", taluks);
    fillSelect(areaSelect, "Select area", []);
  });

  talukSelect.addEventListener("change", function () {
    const areas = talukSelect.value ? locations[districtSelect.value][talukSelect.value] : [];
    fillSelect(areaSelect, "Select area", areas);
  });
}

// END OF FILE