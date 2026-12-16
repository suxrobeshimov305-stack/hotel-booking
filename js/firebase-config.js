// Firebase Realtime Database va Auth sozlamalari
// O'zingizning Firebase loyihangiz kalitlarini shu yerga qo'ysangiz,
// ma'lumotlar barcha qurilmalarda real vaqtda sinxronlashadi.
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

// Boshlang'ich standart xonalar bazasi
const DEFAULT_ROOMS = [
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
    id: "room_301",
    number: "301",
    title: "Oilaviy Suite",
    type: "Family",
    floor: 3,
    capacity: 4,
    price: 850000,
    status: "active",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
    amenities: ["2 ta yotoqxona", "Nonushta", "Wi-Fi", "Balkon"]
  },
  {
    id: "room_302",
    number: "302",
    title: "Qirollik Apartamenti",
    type: "Family",
    floor: 3,
    capacity: 4,
    price: 980000,
    status: "cleaning",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
    amenities: ["Nonushta", "Jakuzi", "Balkon", "Wi-Fi"]
  }
];

// Standart Telegram bot sozlamalari (barcha telefon va qurilmalardan ishlashi uchun)
const DEFAULT_TELEGRAM_CONFIG = {
  botToken: "9100356229:AAFLxWiYjnVRzFHidYA8MpSN4b_OuY627Zc",
  chatId: "6661796377"
};

// Tungi / Kunduzgi rejimni boshqarish (barcha sahifalarda avtomatik ishlaydi)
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
