// Real old age homes in Bengaluru (names and addresses from public listings).
// Pin positions are APPROXIMATE (locality level). Replace lat/lng with exact values from Google Maps when you can.
const seedHomes = [
  {
    id: "seed-1",
    name: "Navchaitanya Old Age Home",
    district: "Bengaluru Urban",
    taluk: "Bengaluru East",
    area: "Banaswadi",
    address: "Near Thimmarayaswami Temple, Horamavu Gandhi Circle, Banaswadi, Bengaluru 560043",
    lat: 13.0160,
    lng: 77.6560,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-2",
    name: "Nightingales Centre for Ageing and Alzheimer's",
    district: "Bengaluru Urban",
    taluk: "Bengaluru East",
    area: "Banaswadi",
    address: "8P6, 3rd-A Cross, East of NGEF Layout, Kasturinagar, Banaswadi, Bengaluru 560043",
    lat: 13.0085,
    lng: 77.6530,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-3",
    name: "Sudhama Old Age Home",
    district: "Bengaluru Urban",
    taluk: "Bengaluru South",
    area: "Rajarajeshwari Nagar",
    address: "#25, Reddy Layout, RR Nagar, Bengaluru 560098",
    lat: 12.9270,
    lng: 77.5170,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-4",
    name: "Lavalavike Old Age Home",
    district: "Bengaluru Urban",
    taluk: "Bengaluru North",
    area: "Vijayanagar",
    address: "673, Giri Nilaya, Near Manasa Hospital, Vijayanagar, Bengaluru 560040",
    lat: 12.9710,
    lng: 77.5340,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-5",
    name: "Nightingales Elders Enrichment Centre",
    district: "Bengaluru Urban",
    taluk: "Bengaluru North",
    area: "Malleshwaram",
    address: "No 149, 11th Main, between 16th and 17th Cross, Malleswaram, Bengaluru 560055",
    lat: 13.0045,
    lng: 77.5695,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-6",
    name: "Nagarathnamma's Home for Senior Citizens",
    district: "Bengaluru Urban",
    taluk: "Bengaluru North",
    area: "Palace Road",
    address: "Palace Road, Bengaluru",
    lat: 12.9840,
    lng: 77.5830,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-7",
    name: "Villa Maria Senior Citizens Home",
    district: "Bengaluru Urban",
    taluk: "Bengaluru South",
    area: "Richmond Town",
    address: "Maria Seva Sangha, 6 Rose Lane, Richmond Town, Bengaluru 560025",
    lat: 12.9640,
    lng: 77.6030,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-8",
    name: "Little Sisters of the Poor, Home for the Aged",
    district: "Bengaluru Urban",
    taluk: "Bengaluru South",
    area: "Richmond Town",
    address: "26, Hosur Road, Richmond Road, Bengaluru",
    lat: 12.9600,
    lng: 77.5985,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-9",
    name: "Shivabala Yogi Maharaj Trust Senior Citizens Home",
    district: "Bengaluru Urban",
    taluk: "Bengaluru South",
    area: "JP Nagar",
    address: "No. 1A, 3rd Phase, JP Nagar, Bengaluru 560078",
    lat: 12.9065,
    lng: 77.5895,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-10",
    name: "Om Ashram Old Age Care",
    district: "Bengaluru Urban",
    taluk: "Bengaluru South",
    area: "Bilekahalli",
    address: "Near Vijaya Bank Colony, Bilekahalli, Bannerghatta Road, Bengaluru",
    lat: 12.8935,
    lng: 77.6060,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-11",
    name: "Punahchethana Foundation",
    district: "Bengaluru Urban",
    taluk: "Bengaluru North",
    area: "Yelahanka",
    address: "Old No 10/2A, 102-105, Hesaraghatta Hobli, Yelahanka, Bengaluru 560089",
    lat: 13.1075,
    lng: 77.5850,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-12",
    name: "Antara Care Home, Yelahanka",
    district: "Bengaluru Urban",
    taluk: "Bengaluru North",
    area: "Yelahanka",
    address: "Yelahanka, Bengaluru (street address not confirmed)",
    lat: 13.1007,
    lng: 77.5963,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-13",
    name: "Antara Care Home, Hebbal",
    district: "Bengaluru Urban",
    taluk: "Bengaluru North",
    area: "Hebbal",
    address: "Hebbal, Bengaluru (street address not confirmed)",
    lat: 13.0358,
    lng: 77.5970,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-14",
    name: "Antara Care Home, Yeshwanthpur",
    district: "Bengaluru Urban",
    taluk: "Bengaluru North",
    area: "Yeshwanthpur",
    address: "Yeshwanthpur, Bengaluru (street address not confirmed)",
    lat: 13.0285,
    lng: 77.5400,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-15",
    name: "Antara Care Home, Rajajinagar",
    district: "Bengaluru Urban",
    taluk: "Bengaluru North",
    area: "Rajajinagar",
    address: "Rajajinagar, Bengaluru (street address not confirmed)",
    lat: 12.9910,
    lng: 77.5520,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-16",
    name: "Antara Care Home, Indiranagar",
    district: "Bengaluru Urban",
    taluk: "Bengaluru East",
    area: "Indiranagar",
    address: "Indiranagar, Bengaluru (street address not confirmed)",
    lat: 12.9784,
    lng: 77.6408,
    needs: ["Not listed yet"]
  },
  {
    id: "seed-17",
    name: "Antara Care Home, Whitefield",
    district: "Bengaluru Urban",
    taluk: "Bengaluru East",
    area: "Whitefield",
    address: "Whitefield, Bengaluru (street address not confirmed)",
    lat: 12.9698,
    lng: 77.7500,
    needs: ["Not listed yet"]
  },
  {
    "id": "seed-18",
    "name": "Avyang Foundation",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Hebbal",
    "address": "Kaveri Layout, Mariyannapalya, Hebbal Kempapura, Bengaluru, Karnataka 560024",
    "website": "http://avyang.org",
    "lat": 13.049,
    "lng": 77.602,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-19",
    "name": "Sri Kalpataru Seva Trust",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Vidyaranyapura",
    "address": "Kempegowda Enclave, 15, 10th Cross, Amba Bhavani Temple Rd, Opp. Nandan Durga Apartment, Vidyaranyapura, Shamarajpura, Bengaluru, Karnataka 560097",
    "website": "https://srikalpataruseva.com",
    "lat": 13.077,
    "lng": 77.558,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-20",
    "name": "Sri Sai Prashanthi Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Yelahanka",
    "address": "Byalkere Rd, Veersandra, Yelahanka, Bengaluru, Karnataka 560064",
    "website": "",
    "lat": 13.115,
    "lng": 77.608,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-21",
    "name": "Akshaya Old Age Home and Home Nursing Services",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Nandini Layout",
    "address": "147, Nandini Layout Main Rd, near 60 Feet Bus Stop, Shankar Nagar, Nandini Layout, Bengaluru, Karnataka 560096",
    "website": "",
    "lat": 13.01,
    "lng": 77.503,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-22",
    "name": "Sri Sai Vidya Kendra (Sri Sai Old Age Home)",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Sunkadakatte",
    "address": "Near Aralaimara Bus Stop, Hegganahalli Main Rd, Sunkadakatte, Magadi Main Rd, Bengaluru, Karnataka 560091",
    "website": "https://www.srisaioldagehomeorphanage.org/",
    "lat": 12.976,
    "lng": 77.493,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-23",
    "name": "Sree Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Basaveshwar Nagar",
    "address": "634, 8th B Main Rd, 2nd Block, 3rd Stage, Basaveshwar Nagar, Bengaluru, Karnataka 560079",
    "website": "http://sreeoldagehome.com",
    "lat": 12.989,
    "lng": 77.538,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-24",
    "name": "The Bangalore Friend In Need Society",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Shivaji Nagar",
    "address": "No. 3, Colonel Hill Rd, Sulthangunta, Shivaji Nagar, Bengaluru, Karnataka 560051",
    "website": "",
    "lat": 12.989,
    "lng": 77.604,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-25",
    "name": "St. Jerome Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Shivaji Nagar",
    "address": "105, Pettigrew St, Sultan Nagar, Bharati Nagar, Shivaji Nagar, Bengaluru, Karnataka 560001",
    "website": "",
    "lat": 12.984,
    "lng": 77.6,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-26",
    "name": "Sri Sai Krupa Charitable Trust",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru East",
    "area": "KR Puram",
    "address": "RK Building, Basavanapura Main Rd, behind Arli Katte, Chikkabasavanapura, Krishnarajapuram, Bengaluru, Karnataka 560036",
    "website": "https://saikrupatrust.org/",
    "lat": 13.005,
    "lng": 77.695,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-27",
    "name": "Sri Udaya Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru East",
    "area": "KR Puram",
    "address": "2P87+44W, Hosabasavanapura, Krishnarajapuram, Bengaluru, Karnataka 560049",
    "website": "",
    "lat": 13.015,
    "lng": 77.705,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-28",
    "name": "Ajay Elders Home (WAY Foundation)",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru East",
    "area": "Mahadevapura",
    "address": "348/1, Niles Centre Apartment, Gangamma Temple St, Andra Muniyappa Layout, Mahadevapura, Bengaluru, Karnataka 560048",
    "website": "https://www.wayfoundation.co.in/",
    "lat": 12.991,
    "lng": 77.697,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-29",
    "name": "Mathrushree Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru East",
    "area": "Thirumalashettyhalli",
    "address": "New Thirumala Layout Rd, 2nd Cross Rd, Thirumalashettyhalli, Bengaluru, Karnataka 560117",
    "website": "",
    "lat": 13.0,
    "lng": 77.77,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-30",
    "name": "Om Ashram Trust",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru South",
    "area": "Hulimavu",
    "address": "Hulimavu Gate, 19/2, 1st Main, Bannerghatta Rd, behind City Union Bank, Vijayashri Layout, Bengaluru, Karnataka 560076",
    "website": "https://omashram.org",
    "lat": 12.879,
    "lng": 77.61,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-31",
    "name": "Ananda Vihar Seva Trust",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru South",
    "area": "Begur",
    "address": "26, 4th Cross, 4th Main Rd, Akshayanagar, Begur, Bengaluru, Karnataka 560114",
    "website": "https://anandaviharsevatrust.org",
    "lat": 12.868,
    "lng": 77.629,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-32",
    "name": "Prashantha Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru South",
    "area": "Begur",
    "address": "1, 16th Main, 2nd Cross, behind St. Francis School, Begur Rd, Bengaluru, Karnataka 560114",
    "website": "http://prashanthacharitabletrust.org",
    "lat": 12.889,
    "lng": 77.633,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-33",
    "name": "Ashraya Seva Trust - Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru South",
    "area": "Uttarahalli",
    "address": "Nagegowdanapalya, Uttarahalli Manavarthekaval, Bengaluru, Karnataka 560109",
    "website": "",
    "lat": 12.903,
    "lng": 77.547,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-34",
    "name": "Nisarga Charitable Trust",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru South",
    "area": "Kanakapura Road",
    "address": "150/1 Hosapalya, Agara Village, Kanakapura Rd, Tatguni Post, Bengaluru, Karnataka 562109",
    "website": "http://nisargacharitabletrust.in",
    "lat": 12.83,
    "lng": 77.53,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-35",
    "name": "Sipani Seva Sadan",
    "district": "Bengaluru Urban",
    "taluk": "Anekal",
    "area": "Marsur",
    "address": "126/1, Adisonnhatty Village, Marsur Post, Anekal Taluk, Madivala, Karnataka 562166",
    "website": "",
    "lat": 12.78,
    "lng": 77.7,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-36",
    "name": "Priaashraya Anandam Senior Assisted Living",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Yelahanka",
    "address": "Lake View Residency, 13, Venkatala Village, Yelahanka, Bengaluru, Karnataka 560064",
    "website": "https://priaashraya.com/",
    "lat": 13.103,
    "lng": 77.58,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-37",
    "name": "Rotary Orchards Chaitanya Senior Citizens Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Yelahanka",
    "address": "No. 130, Palanahalli, Jala Hobli, Yelahanka, Bengaluru, Karnataka 560064",
    "website": "",
    "lat": 13.13,
    "lng": 77.6,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-38",
    "name": "Deeksha Old Age Home and Home Nursing Service",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Yelahanka New Town",
    "address": "No. 139, SFS 208 Colony, opp. Bright Kid School, Yelahanka New Town, Bengaluru, Karnataka 560064",
    "website": "https://deeksha-old-age-home.grexa.site/",
    "lat": 13.1,
    "lng": 77.585,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-39",
    "name": "AnK Senior Citizen & Health Care",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Yelahanka New Town",
    "address": "Muneshwara Layout, Attur Layout, Yelahanka New Town, Bengaluru, Karnataka 560064",
    "website": "https://ankseniorcitizen.in/",
    "lat": 13.101,
    "lng": 77.565,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-40",
    "name": "Siddharth Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Yeshwanthpur",
    "address": "21, 9th Main, 6th Cross, Triveni Cross Rd, S Palya, Yeshwanthpur, Bengaluru, Karnataka 560022",
    "website": "",
    "lat": 13.027,
    "lng": 77.533,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-41",
    "name": "Sri Shanthi Nilaya Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Goraguntepalya",
    "address": "No. 35, 1st Floor, KNV Complex, 5, Goraguntepalya, Yeshwanthpur, Bengaluru, Karnataka 560022",
    "website": "",
    "lat": 13.038,
    "lng": 77.524,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-42",
    "name": "Sai Pragathi Old Age Home Care and Nursing",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru North",
    "area": "Nandini Layout",
    "address": "299/1, 8th Cross, Tent Rd, beside Apoorva Power Systems, 3rd Block, Saraswathipura, Nandini Layout, Bengaluru, Karnataka 560096",
    "website": "",
    "lat": 13.012,
    "lng": 77.504,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-43",
    "name": "Amruthavana Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru East",
    "area": "Siddapura",
    "address": "G1, near Mundeshwar Temple, Patel Narayanswamy Layout, Siddapura, Whitefield, Bengaluru, Karnataka 560066",
    "website": "",
    "lat": 12.985,
    "lng": 77.745,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-44",
    "name": "Health First Senior Care",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru East",
    "area": "Whitefield",
    "address": "No. 81, Whitefield, Naganayakanakote, Bengaluru, Karnataka 560117",
    "website": "http://www.healthfirstseniorcare.org/",
    "lat": 12.988,
    "lng": 77.755,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-45",
    "name": "Countree Side Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru East",
    "area": "Whitefield",
    "address": "Ramagondanahalli Borewell Rd, Phase 1, Whitefield, Bengaluru, Karnataka 560066",
    "website": "",
    "lat": 12.973,
    "lng": 77.745,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-46",
    "name": "Belvaa Senior Care",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru East",
    "area": "Whitefield",
    "address": "19/2, Whitefield Main Rd, opposite Nexus Whitefield Mall, Palm Meadows, Whitefield, Bengaluru, Karnataka 560066",
    "website": "https://www.belvaaseniorcare.com/",
    "lat": 12.996,
    "lng": 77.699,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-47",
    "name": "Sri Sai Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru South",
    "area": "Basavanagudi",
    "address": "04, 4th A Main Rd, Krishna Rajendra Rd, Tata Silk Farm, Basavanagudi, Bengaluru, Karnataka 560004",
    "website": "",
    "lat": 12.942,
    "lng": 77.573,
    "needs": [
      "Not listed yet"
    ]
  },
  {
    "id": "seed-48",
    "name": "Shubhodaya Old Age Home",
    "district": "Bengaluru Urban",
    "taluk": "Bengaluru South",
    "area": "JP Nagar",
    "address": "Back gate, Arya Hamsa Apartment, 624, Royal County Phase 1, 8th Phase, J. P. Nagar, Bengaluru, Karnataka 560108",
    "website": "",
    "lat": 12.865,
    "lng": 77.585,
    "needs": [
      "Not listed yet"
    ]
  }
];

// Adds these homes to the portal's saved organizations.
// Homes registered through the form are never touched; seed homes are refreshed on every load.
(function loadSeedHomes() {
  try {
    const existing = JSON.parse(localStorage.getItem("organizations")) || [];
    const mine = existing.filter(function (o) {
      return String(o.id).indexOf("seed-") !== 0;
    });
    localStorage.setItem("organizations", JSON.stringify(mine.concat(seedHomes)));
  } catch (e) {}
})();

// END OF FILE