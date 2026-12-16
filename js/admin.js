const ADMIN_PASS = "admin123";

let rooms = JSON.parse(localStorage.getItem("hotel_rooms")) || DEFAULT_ROOMS;
let bookings = JSON.parse(localStorage.getItem("hotel_bookings")) || [];

let roomsChartInstance = null;
let revenueChartInstance = null;

const loginSection = document.getElementById("login-section");
const adminDashboard = document.getElementById("admin-dashboard");
const loginForm = document.getElementById("login-form");
const logoutBtn = document.getElementById("logout-btn");

function formatPrice(amount) {
  return Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

function saveRooms() {
  localStorage.setItem("hotel_rooms", JSON.stringify(rooms));
  if (isFirebaseEnabled && db) {
    const obj = {};
    rooms.forEach((r) => (obj[r.id] = r));
    db.ref("rooms").set(obj);
  }
}

function saveBookings() {
  localStorage.setItem("hotel_bookings", JSON.stringify(bookings));
  if (isFirebaseEnabled && db) {
    const obj = {};
    bookings.forEach((b) => (obj[b.id] = b));
    db.ref("bookings").set(obj);
  }
}

// 1. Kirish va chiqish
function showDashboard() {
  loginSection.classList.add("hidden");
  adminDashboard.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");

  const savedTg = JSON.parse(localStorage.getItem("hotel_telegram_config") || "null");
  if (savedTg) {
    document.getElementById("tg-token").value = savedTg.botToken || "";
    document.getElementById("tg-chat-id").value = savedTg.chatId || "";
  }

  renderAll();
}

if (sessionStorage.getItem("hotel_admin_auth") === "true") {
  showDashboard();
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = document.getElementById("admin-password").value;
  if (entered === ADMIN_PASS) {
    sessionStorage.setItem("hotel_admin_auth", "true");
    showDashboard();
  } else {
    alert("Parol noto‘g‘ri! (Sinov paroli: admin123)");
  }
});

logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem("hotel_admin_auth");
  location.reload();
});

// 2. KPI Statistikalar
function renderStats() {
  const activeBookings = bookings.filter(
    (b) => b.status === "confirmed" || b.status === "checked_in"
  );
  const checkedInCount = bookings.filter((b) => b.status === "checked_in").length;
  const totalRevenue = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + Number(b.totalPrice), 0);

  document.getElementById("stat-rooms").textContent = rooms.length;
  document.getElementById("stat-bookings").textContent = activeBookings.length;
  document.getElementById("stat-guests").textContent = checkedInCount;
  document.getElementById("stat-revenue").textContent = formatPrice(totalRevenue);
}

// 3. Chart.js Diagrammalari
function renderCharts() {
  if (typeof Chart === "undefined") return;

  const activeCount = rooms.filter((r) => r.status === "active").length;
  const cleaningCount = rooms.filter((r) => r.status === "cleaning").length;
  const maintCount = rooms.filter((r) => r.status === "maintenance").length;

  const ctxRooms = document.getElementById("roomsChart").getContext("2d");
  if (roomsChartInstance) roomsChartInstance.destroy();
  roomsChartInstance = new Chart(ctxRooms, {
    type: "doughnut",
    data: {
      labels: ["Faol (Bo‘sh)", "Tozalanmoqda", "Ta’mirda"],
      datasets: [
        {
          data: [activeCount, cleaningCount, maintCount],
          backgroundColor: ["#16a34a", "#d97706", "#dc2626"]
        }
      ]
    },
    options: { responsive: true, plugins: { legend: { position: "bottom" } } }
  });

  const categories = ["Standart", "Luxe", "Family"];
  const revByCat = categories.map((cat) =>
    bookings
      .filter((b) => {
        if (b.status === "cancelled") return false;
        const r = rooms.find((rm) => rm.id === b.roomId);
        return r && r.type === cat;
      })
      .reduce((sum, b) => sum + Number(b.totalPrice), 0)
  );

  const ctxRev = document.getElementById("revenueChart").getContext("2d");
  if (revenueChartInstance) revenueChartInstance.destroy();
  revenueChartInstance = new Chart(ctxRev, {
    type: "bar",
    data: {
      labels: categories,
      datasets: [
        {
          label: "Tushum (so‘m)",
          data: revByCat,
          backgroundColor: ["#2563eb", "#b45309", "#047857"],
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// 4. Bronlar jadvali va Housekeeping (Check-out -> Tozalanmoqda)
function renderBookings() {
  const tbody = document.getElementById("bookings-tbody");
  tbody.innerHTML = "";

  if (bookings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#64748b;">Hozircha bronlar mavjud emas</td></tr>`;
    return;
  }

  const statusLabels = {
    confirmed: "Tasdiqlangan",
    checked_in: "Mehmon joylashdi",
    completed: "Yakunlandi (Check-out)",
    cancelled: "Bekor qilindi"
  };

  bookings
    .slice()
    .reverse()
    .forEach((bk) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${bk.id}</strong></td>
        <td>${bk.roomNumber}-xona</td>
        <td>
          <div><strong>${bk.guestName}</strong></div>
          <small style="color:#64748b;">${bk.phone}</small>
          ${bk.extras && bk.extras.length ? `<div><small>+ ${bk.extras.join(", ")}</small></div>` : ""}
        </td>
        <td>${bk.checkIn} → ${bk.checkOut} <br><small>(${bk.nights} kecha)</small></td>
        <td><strong>${formatPrice(bk.totalPrice)}</strong></td>
        <td><span class="badge badge-${bk.status}">${statusLabels[bk.status] || bk.status}</span></td>
        <td>
          <div class="action-group">
            ${
              bk.status === "confirmed"
                ? `<button class="btn-sm btn-success" onclick="updateBookingStatus('${bk.id}', 'checked_in')">Check-in</button>`
                : ""
            }
            ${
              bk.status === "checked_in"
                ? `<button class="btn-sm btn-info" onclick="checkoutGuest('${bk.id}')">Check-out (Tozalash)</button>`
                : ""
            }
            ${
              bk.status === "confirmed"
                ? `<button class="btn-sm btn-warning" onclick="updateBookingStatus('${bk.id}', 'cancelled')">Bekor qilish</button>`
                : ""
            }
            <button class="btn-sm btn-danger" onclick="deleteBooking('${bk.id}')">O‘chirish</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
}

window.updateBookingStatus = function (id, newStatus) {
  const target = bookings.find((b) => b.id === id);
  if (!target) return;
  target.status = newStatus;
  saveBookings();
  renderAll();
};

// Mehmon chiqib ketganda xonani avtomatik "Tozalanmoqda" holatiga o'tkazish
window.checkoutGuest = function (id) {
  const bk = bookings.find((b) => b.id === id);
  if (!bk) return;
  bk.status = "completed";
  const room = rooms.find((r) => r.id === bk.roomId);
  if (room) room.status = "cleaning";
  saveBookings();
  saveRooms();
  renderAll();
};

window.deleteBooking = function (id) {
  if (!confirm("Ushbu bronni ro‘yxatdan butunlay o‘chirasizmi?")) return;
  bookings = bookings.filter((b) => b.id !== id);
  saveBookings();
  renderAll();
};

// 5. Excel (CSV) yuklab olish
document.getElementById("export-csv-btn").addEventListener("click", () => {
  if (bookings.length === 0) {
    alert("Eksport qilish uchun kamida 1 ta bron bo‘lishi kerak!");
    return;
  }
  const headers = ["Bron ID", "Xona", "Mehmon", "Telefon", "Kirish", "Chiqish", "Kecha", "Summa", "Holat"];
  const rows = bookings.map((b) => [
    b.id,
    b.roomNumber,
    `"${b.guestName}"`,
    `"${b.phone}"`,
    b.checkIn,
    b.checkOut,
    b.nights,
    b.totalPrice,
    b.status
  ]);

  const csvContent =
    "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `SilkRoad_Bronlar_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
});

// 6. Xonalar jadvali va To'liq CRUD (Qo'shish + Tahrirlash + O'chirish)
function renderRoomsTable() {
  const tbody = document.getElementById("rooms-tbody");
  tbody.innerHTML = "";

  const statusText = {
    active: "Faol (Bo‘sh)",
    cleaning: "Tozalanmoqda",
    maintenance: "Ta’mirda"
  };

  rooms.forEach((room) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${room.number}</strong></td>
      <td>${room.title}</td>
      <td>${room.type}</td>
      <td>${room.capacity} kishi • ${room.floor}-qavat</td>
      <td>${formatPrice(room.price)}</td>
      <td><span class="badge badge-${room.status}">${statusText[room.status] || room.status}</span></td>
      <td>
        <div class="action-group">
          ${
            room.status === "cleaning"
              ? `<button class="btn-sm btn-success" onclick="markRoomClean('${room.id}')">Tozalandi ✓</button>`
              : ""
          }
          <button class="btn-sm btn-info" onclick="openEditRoomModal('${room.id}')">Tahrirlash</button>
          <button class="btn-sm btn-danger" onclick="deleteRoom('${room.id}')">O‘chirish</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.markRoomClean = function (roomId) {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return;
  room.status = "active";
  saveRooms();
  renderAll();
};

document.getElementById("add-room-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const newRoom = {
    id: "room_" + Date.now().toString().slice(-4),
    number: document.getElementById("room-number").value.trim(),
    title: document.getElementById("room-title").value.trim(),
    type: document.getElementById("room-type").value,
    floor: Number(document.getElementById("room-floor").value),
    capacity: Number(document.getElementById("room-capacity").value),
    price: Number(document.getElementById("room-price").value),
    status: "active",
    image: document.getElementById("room-image").value.trim(),
    amenities: document
      .getElementById("room-amenities")
      .value.split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  };

  rooms.push(newRoom);
  saveRooms();
  e.target.reset();
  renderAll();
});

// Tahrirlash modal oynasi
const editModal = document.getElementById("edit-room-modal");
window.openEditRoomModal = function (roomId) {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return;
  document.getElementById("edit-room-id").value = room.id;
  document.getElementById("edit-room-title").value = room.title;
  document.getElementById("edit-room-price").value = room.price;
  document.getElementById("edit-room-status").value = room.status;
  editModal.classList.remove("hidden");
};

document.getElementById("close-edit-modal").addEventListener("click", () => {
  editModal.classList.add("hidden");
});

document.getElementById("edit-room-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("edit-room-id").value;
  const room = rooms.find((r) => r.id === id);
  if (!room) return;

  room.title = document.getElementById("edit-room-title").value.trim();
  room.price = Number(document.getElementById("edit-room-price").value);
  room.status = document.getElementById("edit-room-status").value;

  saveRooms();
  editModal.classList.add("hidden");
  renderAll();
});

window.deleteRoom = function (roomId) {
  if (!confirm("Bu xonani ro‘yxatdan o‘chirasizmi?")) return;
  rooms = rooms.filter((r) => r.id !== roomId);
  saveRooms();
  renderAll();
};

// 7. Telegram Bot sozlamalarini saqlash
document.getElementById("telegram-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const botToken = document.getElementById("tg-token").value.trim();
  const chatId = document.getElementById("tg-chat-id").value.trim();
  localStorage.setItem("hotel_telegram_config", JSON.stringify({ botToken, chatId }));
  alert("Telegram bot sozlamalari saqlandi!");
});

function renderAll() {
  renderStats();
  renderCharts();
  renderBookings();
  renderRoomsTable();
}

// Firebase real-vaqt yangilanishini tinglash
if (isFirebaseEnabled && db) {
  db.ref("rooms").on("value", (snap) => {
    if (snap.val()) {
      rooms = Object.values(snap.val());
      localStorage.setItem("hotel_rooms", JSON.stringify(rooms));
      if (!adminDashboard.classList.contains("hidden")) renderAll();
    }
  });
  db.ref("bookings").on("value", (snap) => {
    bookings = snap.val() ? Object.values(snap.val()) : [];
    localStorage.setItem("hotel_bookings", JSON.stringify(bookings));
    if (!adminDashboard.classList.contains("hidden")) renderAll();
  });
}
