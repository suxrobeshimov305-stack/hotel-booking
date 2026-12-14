// 1. Parol va ma'lumotlarni yuklash
const ADMIN_PASS = "admin123";

let rooms = JSON.parse(localStorage.getItem("hotel_rooms")) || [];
let bookings = JSON.parse(localStorage.getItem("hotel_bookings")) || [];

const loginSection = document.getElementById("login-section");
const adminDashboard = document.getElementById("admin-dashboard");
const loginForm = document.getElementById("login-form");
const logoutBtn = document.getElementById("logout-btn");

function formatPrice(amount) {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

// 2. Kirish va chiqish nazorati
function showDashboard() {
  loginSection.classList.add("hidden");
  adminDashboard.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");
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

// 3. Statistikani hisoblash
function renderStats() {
  const activeBookings = bookings.filter((b) => b.status !== "cancelled");
  const checkedInCount = bookings.filter((b) => b.status === "checked_in").length;
  const totalRevenue = activeBookings.reduce((sum, b) => sum + Number(b.totalPrice), 0);

  document.getElementById("stat-rooms").textContent = rooms.length;
  document.getElementById("stat-bookings").textContent = activeBookings.length;
  document.getElementById("stat-guests").textContent = checkedInCount;
  document.getElementById("stat-revenue").textContent = formatPrice(totalRevenue);
}

// 4. Bronlar jadvalini chizish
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
          ${bk.note ? `<div><small><em>Izoh: ${bk.note}</em></small></div>` : ""}
        </td>
        <td>${bk.checkIn} → ${bk.checkOut} <br><small>(${bk.nights} kecha)</small></td>
        <td><strong>${formatPrice(bk.totalPrice)}</strong></td>
        <td><span class="badge badge-${bk.status}">${statusLabels[bk.status] || bk.status}</span></td>
        <td>
          <div class="action-group">
            ${
              bk.status === "confirmed"
                ? `<button class="btn-sm btn-success" onclick="updateBookingStatus('${bk.id}', 'checked_in')">Joylashdi</button>`
                : ""
            }
            ${
              bk.status !== "cancelled"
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

// Bron holatini yangilash
window.updateBookingStatus = function (id, newStatus) {
  const target = bookings.find((b) => b.id === id);
  if (!target) return;
  target.status = newStatus;
  localStorage.setItem("hotel_bookings", JSON.stringify(bookings));
  renderAll();
};

// Bronni bazadan o'chirish
window.deleteBooking = function (id) {
  if (!confirm("Ushbu bronni ro‘yxatdan butunlay o‘chirasizmi?")) return;
  bookings = bookings.filter((b) => b.id !== id);
  localStorage.setItem("hotel_bookings", JSON.stringify(bookings));
  renderAll();
};

// 5. Xonalar jadvalini chizish va boshqarish
function renderRoomsTable() {
  const tbody = document.getElementById("rooms-tbody");
  tbody.innerHTML = "";

  rooms.forEach((room) => {
    const isActive = room.status === "active";
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${room.number}</strong></td>
      <td>${room.title}</td>
      <td>${room.type}</td>
      <td>${room.capacity} kishi • ${room.floor}-qavat</td>
      <td>${formatPrice(room.price)}</td>
      <td>
        <span class="badge ${isActive ? "badge-active" : "badge-maintenance"}">
          ${isActive ? "Faol (Bo‘sh)" : "Ta’mirda"}
        </span>
      </td>
      <td>
        <div class="action-group">
          <button class="btn-sm btn-warning" onclick="toggleRoomStatus('${room.id}')">
            ${isActive ? "Ta’mirga yopish" : "Faollashtirish"}
          </button>
          <button class="btn-sm btn-danger" onclick="deleteRoom('${room.id}')">O‘chirish</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Yangi xona qo'shish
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
    amenities: document
      .getElementById("room-amenities")
      .value.split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  };

  rooms.push(newRoom);
  localStorage.setItem("hotel_rooms", JSON.stringify(rooms));
  e.target.reset();
  renderAll();
});

// Xona holatini o'zgartirish (Faol <-> Ta'mirda)
window.toggleRoomStatus = function (roomId) {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return;
  room.status = room.status === "active" ? "maintenance" : "active";
  localStorage.setItem("hotel_rooms", JSON.stringify(rooms));
  renderAll();
};

// Xonani o'chirish
window.deleteRoom = function (roomId) {
  if (!confirm("Bu xonani ro‘yxatdan o‘chirasizmi?")) return;
  rooms = rooms.filter((r) => r.id !== roomId);
  localStorage.setItem("hotel_rooms", JSON.stringify(rooms));
  renderAll();
};

function renderAll() {
  renderStats();
  renderBookings();
  renderRoomsTable();
}
