// 1. Boshlang'ich xonalar ro'yxati (keyingi bosqichda Firebase bazasiga ulanadi)
const defaultRooms = [
  {
    id: "room_101",
    number: "101",
    title: "Shinam Standart",
    type: "Standart",
    floor: 1,
    capacity: 2,
    price: 350000,
    status: "active",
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
    amenities: ["Wi-Fi", "Konditsioner", "Ish stoli"]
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
    amenities: ["2 ta yotoqxona", "Nonushta", "Wi-Fi", "Oshxona burchagi"]
  }
];

// Ma'lumotlarni brauzer xotirasidan olish (yoki boshlang'ich qiymatni yozish)
let rooms = JSON.parse(localStorage.getItem("hotel_rooms")) || defaultRooms;
let bookings = JSON.parse(localStorage.getItem("hotel_bookings")) || [];

if (!localStorage.getItem("hotel_rooms")) {
  localStorage.setItem("hotel_rooms", JSON.stringify(rooms));
}

// HTML elementlarni ulab olish
const checkInInput = document.getElementById("check-in");
const checkOutInput = document.getElementById("check-out");
const guestsSelect = document.getElementById("guests");
const roomTypeSelect = document.getElementById("room-type");
const searchForm = document.getElementById("search-form");
const roomsContainer = document.getElementById("rooms-container");
const filterStatus = document.getElementById("filter-status");

const modal = document.getElementById("booking-modal");
const closeModalBtn = document.getElementById("close-modal");
const bookingForm = document.getElementById("booking-form");

// 2. Sanalar bilan ishlash yordamchi funksiyalari
function getDateString(daysToAdd = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Kunlar farqini hisoblash
function calculateNights(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

// Narxni chiroyli formatlash (350 000 so'm)
function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

// 3. ASOSIY ALGORITM: Sanalar ustma-ust tushishini tekshirish
function isRoomAvailable(roomId, checkIn, checkOut) {
  return !bookings.some((bk) => {
    if (bk.roomId !== roomId || bk.status === "cancelled") return false;
    return checkIn < bk.checkOut && checkOut > bk.checkIn;
  });
}

// 4. Xonalarni ekranga chiqarish funksiyasi
function renderRooms(filteredList) {
  roomsContainer.innerHTML = "";

  if (filteredList.length === 0) {
    roomsContainer.innerHTML = `
      <div class="empty-state">
        <h3>Tanlangan sanalar uchun mos bo‘sh xona topilmadi</h3>
        <p>Boshqa sanalarni yoki mehmonlar sonini tanlab qayta qidiring.</p>
      </div>
    `;
    return;
  }

  filteredList.forEach((room) => {
    const badgeClass =
      room.type === "Luxe" ? "badge-lux" : room.type === "Family" ? "badge-family" : "";

    const amenitiesHTML = room.amenities.map((item) => `<li>${item}</li>`).join("");

    const card = document.createElement("article");
    card.className = "room-card";
    card.innerHTML = `
      <div class="room-badge ${badgeClass}">${room.type}</div>
      <div class="room-body">
        <h3>${room.number}-xona — ${room.title}</h3>
        <p class="room-meta">Sig‘imi: ${room.capacity} kishi • ${room.floor}-qavat</p>
        <ul class="amenities">${amenitiesHTML}</ul>
        <div class="room-footer">
          <div class="price">${formatPrice(room.price)} <span>/ kecha</span></div>
          <button class="btn-primary open-book-btn" data-room-id="${room.id}">Bron qilish</button>
        </div>
      </div>
    `;
    roomsContainer.appendChild(card);
  });

  // Har bir "Bron qilish" tugmasiga hodisa ulash
  document.querySelectorAll(".open-book-btn").forEach((btn) => {
    btn.addEventListener("click", () => openBookingModal(btn.dataset.roomId));
  });
}

// 5. Qidiruv va filtrlash
function filterRooms() {
  const checkIn = checkInInput.value;
  const checkOut = checkOutInput.value;
  const guests = Number(guestsSelect.value);
  const selectedType = roomTypeSelect.value;

  const nights = calculateNights(checkIn, checkOut);
  if (nights <= 0) {
    alert("Chiqish sanasi kirish sanasidan kamida 1 kun keyin bo‘lishi kerak!");
    return;
  }

  const availableRooms = rooms.filter((room) => {
    const matchesStatus = room.status === "active";
    const matchesCapacity = room.capacity >= guests;
    const matchesType = selectedType === "all" || room.type === selectedType;
    const matchesDate = isRoomAvailable(room.id, checkIn, checkOut);
    return matchesStatus && matchesCapacity && matchesType && matchesDate;
  });

  filterStatus.textContent = `${checkIn} → ${checkOut} (${nights} kecha) • ${availableRooms.length} ta bo‘sh xona`;
  renderRooms(availableRooms);
}

// 6. Modal oynani ochish va narxni hisoblash
function openBookingModal(roomId) {
  const room = rooms.find((r) => r.id === roomId);
  const checkIn = checkInInput.value;
  const checkOut = checkOutInput.value;
  const nights = calculateNights(checkIn, checkOut);

  if (!room || nights <= 0) {
    alert("Avval to‘g‘ri kirish va chiqish sanalarini tanlang!");
    return;
  }

  document.getElementById("selected-room-id").value = room.id;
  document.getElementById("modal-room-title").textContent = `${room.number}-xona (${room.title})`;
  document.getElementById("summary-dates").textContent = `${checkIn} dan ${checkOut} gacha`;
  document.getElementById("summary-nights").textContent = nights;
  document.getElementById("summary-total").textContent = formatPrice(room.price * nights);

  modal.classList.remove("hidden");
}

// Modalni yopish
closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

// 7. Bronni saqlash
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const roomId = document.getElementById("selected-room-id").value;
  const room = rooms.find((r) => r.id === roomId);
  const checkIn = checkInInput.value;
  const checkOut = checkOutInput.value;
  const nights = calculateNights(checkIn, checkOut);

  // Qayta tekshirish (band bo'lib qolmaganmi)
  if (!isRoomAvailable(roomId, checkIn, checkOut)) {
    alert("Uzr, bu xona tanlangan sanalarda allaqachon band qilingan!");
    modal.classList.add("hidden");
    filterRooms();
    return;
  }

  const newBooking = {
    id: "BK-" + Date.now().toString().slice(-5),
    roomId: room.id,
    roomNumber: room.number,
    guestName: document.getElementById("guest-name").value.trim(),
    phone: document.getElementById("guest-phone").value.trim(),
    note: document.getElementById("guest-note").value.trim(),
    checkIn,
    checkOut,
    nights,
    totalPrice: room.price * nights,
    status: "confirmed",
    createdAt: new Date().toISOString()
  };

  bookings.push(newBooking);
  localStorage.setItem("hotel_bookings", JSON.stringify(bookings));

  alert(`Bron muvaffaqiyatli tasdiqlandi!\nBron raqamingiz: ${newBooking.id}`);
  bookingForm.reset();
  modal.classList.add("hidden");
  filterRooms(); // Band qilingan xona darhol ro'yxatdan yashiriladi
});

// Kirish sanasi o'zgarganda chiqish sanasining minimal chegarasini yangilash
checkInInput.addEventListener("change", () => {
  const nextDay = new Date(checkInInput.value);
  nextDay.setDate(nextDay.getDate() + 1);
  const minOut = nextDay.toISOString().split("T")[0];
  checkOutInput.min = minOut;
  if (checkOutInput.value <= checkInInput.value) {
    checkOutInput.value = minOut;
  }
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  filterRooms();
});

// Sahifa yuklanganda bugungi va ertangi sanalarni avtomatik qo'yish
window.addEventListener("DOMContentLoaded", () => {
  const today = getDateString(0);
  const tomorrow = getDateString(1);

  checkInInput.min = today;
  checkInInput.value = today;

  checkOutInput.min = tomorrow;
  checkOutInput.value = tomorrow;

  filterRooms();
});
