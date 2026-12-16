// Firebase Realtime Database va Auth sozlamalari
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

let db = null;
let isFirebaseEnabled = false;

try {
  if (
    typeof firebase !== "undefined" &&
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== "YOUR_API_KEY"
  ) {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
    isFirebaseEnabled = true;
    console.log("Firebase Realtime Database ulandi!");
  }
} catch (err) {
  console.warn("Firebase ulanmadi, lokal xotira (localStorage) ishlatilmoqda:", err);
}

// 12 ta xilma-xil dizayndagi xonalar bazasi (4 qavat)
const DEFAULT_ROOMS = [
  // 1-QAVAT: Standart xonalar
  {
    id: "room_101",
    number: "101",
    title: "Shinam Standart",
    type: "Standart",
    floor: 1,
    capacity: 2,
    price: 350000,
    status: "active",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
    amenities: ["Wi-Fi", "Konditsioner", "Smart TV"]
  },
  {
    id: "room_102",
    number: "102",
    title: "Ikki kishilik Standart",
    type: "Standart",
    floor: 1,
    capacity: 2,
    price: 380000,
    status: "active",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
    amenities: ["Wi-Fi", "Nonushta", "Ish stoli"]
  },
  {
    id: "room_103",
    number: "103",
    title: "Komfort Standart Plus",
    type: "Standart",
    floor: 1,
    capacity: 2,
    price: 420000,
    status: "active",
    image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=80",
    amenities: ["Wi-Fi", "Nonushta", "Konditsioner", "Smart TV"]
  },

  // 2-QAVAT: Studio va Biznes Luxe xonalar
  {
    id: "room_201",
    number: "201",
    title: "Panorama Luxe",
    type: "Luxe",
    floor: 2,
    capacity: 3,
    price: 650000,
    status: "active",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    amenities: ["Wi-Fi", "Nonushta", "Balkon", "Mini-bar"]
  },
  {
    id: "room_202",
    number: "202",
    title: "Biznes Luxe",
    type: "Luxe",
    floor: 2,
    capacity: 2,
    price: 600000,
    status: "active",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    amenities: ["Wi-Fi", "Nonushta", "Jakuzi", "Smart TV"]
  },
  {
    id: "room_203",
    number: "203",
    title: "Yorug‘ Studio Standart",
    type: "Standart",
    floor: 2,
    capacity: 2,
    price: 450000,
    status: "active",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    amenities: ["Wi-Fi", "Balkon", "Ish stoli", "Smart TV"]
  },

  // 3-QAVAT: Premium Luxe xonalar
  {
    id: "room_301",
    number: "301",
    title: "Royal Jakuzi Luxe",
    type: "Luxe",
    floor: 3,
    capacity: 2,
    price: 750000,
    status: "active",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    amenities: ["Wi-Fi", "Nonushta", "Jakuzi", "Balkon"]
  },
  {
    id: "room_302",
    number: "302",
    title: "Registon View Luxe",
    type: "Luxe",
    floor: 3,
    capacity: 3,
    price: 790000,
    status: "active",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80",
    amenities: ["Wi-Fi", "Nonushta", "Balkon", "Mini-bar"]
  },
  {
    id: "room_303",
    number: "303",
    title: "Gold Executive Luxe",
    type: "Luxe",
    floor: 3,
    capacity: 2,
    price: 820000,
    status: "cleaning",
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80",
    amenities: ["Wi-Fi", "Nonushta", "Jakuzi", "Smart TV"]
  },

  // 4-QAVAT: Oilaviy va VIP Apartamentlar
  {
    id: "room_401",
    number: "401",
    title: "Oilaviy Suite",
    type: "Family",
    floor: 4,
    capacity: 4,
    price: 850000,
    status: "active",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
    amenities: ["2 ta yotoqxona", "Nonushta", "Wi-Fi", "Balkon"]
  },
  {
    id: "room_402",
    number: "402",
    title: "Katta Oilaviy Apartament",
    type: "Family",
    floor: 4,
    capacity: 4,
    price: 950000,
    status: "active",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    amenities: ["2 ta yotoqxona", "Nonushta", "Jakuzi", "Wi-Fi"]
  },
  {
    id: "room_403",
    number: "403",
    title: "Silk Road Prezident Suite",
    type: "Family",
    floor: 4,
    capacity: 4,
    price: 1250000,
    status: "active",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
    amenities: ["2 ta yotoqxona", "Nonushta", "Jakuzi", "Balkon"]
  }
];

// Eski keshlangan xonalarni avtomatik yangi 12 ta xonaga almashtirish
const ROOMS_DATA_VERSION = "v2_12_rooms";
if (localStorage.getItem("hotel_rooms_version") !== ROOMS_DATA_VERSION) {
  localStorage.setItem("hotel_rooms", JSON.stringify(DEFAULT_ROOMS));
  localStorage.setItem("hotel_rooms_version", ROOMS_DATA_VERSION);
}

// Standart Telegram bot sozlamalari (barcha qurilmalardan ishlashi uchun)
const DEFAULT_TELEGRAM_CONFIG = {
  botToken: "9100356229:AAFLxWiYjnVRzFHidYA8MpSN4b_OuY627Zc",
  chatId: "6661796377"
};

// Tungi / Kunduzgi rejimni boshqarish
(function initThemeToggle() {
  const savedTheme = localStorage.getItem("hotel_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;

  themeBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("hotel_theme", next);
    themeBtn.textContent = next === "dark" ? "☀️" : "🌙";
  });
})();
