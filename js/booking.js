// 1. Holat va ma'lumotlar
let rooms = JSON.parse(localStorage.getItem("hotel_rooms")) || DEFAULT_ROOMS;
let bookings = JSON.parse(localStorage.getItem("hotel_bookings")) || [];

if (!localStorage.getItem("hotel_rooms")) {
  localStorage.setItem("hotel_rooms", JSON.stringify(rooms));
}

const USD_RATE = 12850;
let currentCurrency = "UZS"; // "UZS" yoki "USD"
let selectedAmenityFilter = "all";
let currentModalRoom = null;
let appliedDiscountPercent = 0;

const PROMO_CODES = {
  SILK10: 10,
  STUDENT15: 15,
  VIP20: 20
};

// DOM elementlari
const checkInInput = document.getElementById("check-in");
const checkOutInput = document.getElementById("check-out");
const guestsSelect = document.getElementById("guests");
const roomTypeSelect = document.getElementById("room-type");
const searchForm = document.getElementById("search-form");
const roomsContainer = document.getElementById("rooms-container");
const floorMapContainer = document.getElementById("floor-map-container");
const filterStatus = document.getElementById("filter-status");
const currencyToggleBtn = document.getElementById("currency-toggle");

// 2. TELEFON RAQAMGA QAT'IY CHEKLOV (+998 XX XXX XX XX — faqat raqam)
function formatUzPhone(rawValue) {
  let digits = rawValue.replace(/\D/g, "");
  if (digits.startsWith("998")) {
    digits = digits.slice(3);
  }
  digits = digits.slice(0, 9);

  let formatted = "+998";
  if (digits.length > 0) formatted += " " + digits.slice(0, 2);
  if (digits.length > 2) formatted += " " + digits.slice(2, 5);
  if (digits.length > 5) formatted += " " + digits.slice(5, 7);
  if (digits.length > 7) formatted += " " + digits.slice(7, 9);
  return formatted;
}

function attachStrictPhoneMask(inputEl) {
  if (!inputEl) return;

  inputEl.addEventListener("focus", () => {
    if (!inputEl.value) {
      inputEl.value = "+998 ";
    }
  });

  // Harf va belgilarni klaviaturadan bosishni bloklash
  inputEl.addEventListener("keydown", (e) => {
    const allowedKeys = [
      "Backspace", "Delete", "Tab", "Escape", "Enter",
      "ArrowLeft", "ArrowRight", "Home", "End"
    ];
    if (allowedKeys.includes(e.key) || e.ctrlKey || e.metaKey) {
      // +998 prefiksini o'chirib yuborishni oldini olish
      if (e.key === "Backspace" && inputEl.selectionStart <= 5 && inputEl.selectionEnd <= 5) {
        e.preventDefault();
      }
      return;
    }
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
    }
  });

  // Paste yoki mobil klaviaturadan kiritilganda ham faqat raqamni qoldirish
  inputEl.addEventListener("input", () => {
    inputEl.value = formatUzPhone(inputEl.value);
  });
}

function isValidUzPhone(phoneStr) {
  const digits = phoneStr.replace(/\D/g, "");
  return digits.length === 12 && digits.startsWith("998");
}

document.querySelectorAll(".phone-only-input").forEach(attachStrictPhoneMask);

// 3. Valyuta va narx formatlash
function formatMoney(uzsAmount) {
  if (currentCurrency === "USD") {
    const usd = (uzsAmount / USD_RATE).toFixed(2);
    return `$${usd}`;
  }
  return Math.round(uzsAmount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

currencyToggleBtn.addEventListener("click", () => {
  currentCurrency = currentCurrency === "UZS" ? "USD" : "UZS";
  currencyToggleBtn.textContent = currentCurrency === "UZS" ? "UZS (so‘m)" : "USD ($)";
  filterRooms();
  if (currentModalRoom) updateModalPricing();
});

// 4. Sana va bandlik algoritmi
function getDateString(daysToAdd = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function calculateNights(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

function isRoomAvailable(roomId, checkIn, checkOut) {
  return !bookings.some((bk) => {
    if (bk.roomId !== roomId || bk.status === "cancelled" || bk.status === "completed") return false;
    return checkIn < bk.checkOut && checkOut > bk.checkIn;
  });
}

// 5. Interaktiv qavatlar xaritasini (Shaxmatka) chizish
function renderFloorMap(checkIn, checkOut) {
  floorMapContainer.innerHTML = "";
  const floors = [...new Set(rooms.map((r) => r.floor))].sort((a, b) => a - b);

  floors.forEach((floorNum) => {
    const floorRooms = rooms
      .filter((r) => r.floor === floorNum)
      .sort((a, b) => a.number.localeCompare(b.number));

    const row = document.createElement("div");
    row.className = "floor-row";

    const tilesHTML = floorRooms
      .map((room) => {
        const isMaint = room.status !== "active";
        const isFree = !isMaint && isRoomAvailable(room.id, checkIn, checkOut);

        let tileClass = "tile-free";
        let stateLabel = "Bo‘sh • " + formatMoney(room.price);
        if (isMaint) {
          tileClass = "tile-clean";
          stateLabel = room.status === "cleaning" ? "Tozalanmoqda" : "Ta’mirda";
        } else if (!isFree) {
          tileClass = "tile-booked";
          stateLabel = "Band qilingan";
        }

        return `
          <button type="button" class="room-tile ${tileClass}" ${isFree ? `data-tile-id="${room.id}"` : "disabled"}>
            <strong>${room.number}-xona (${room.type})</strong>
            <span>${stateLabel}</span>
          </button>
        `;
      })
      .join("");

    row.innerHTML = `
      <div class="floor-label">${floorNum}-qavat</div>
      <div class="floor-rooms">${tilesHTML}</div>
    `;
    floorMapContainer.appendChild(row);
  });

  document.querySelectorAll("[data-tile-id]").forEach((tile) => {
    tile.addEventListener("click", () => openBookingModal(tile.dataset.tileId));
  });
}

// 6. Xonalar ro'yxatini chizish
function renderRooms(filteredList) {
  roomsContainer.innerHTML = "";

  if (filteredList.length === 0) {
    roomsContainer.innerHTML = `
      <div class="empty-state">
        <h3>Tanlangan parametrlar bo‘yicha mos bo‘sh xona topilmadi</h3>
        <p>Sanalarni yoki qulaylik filtrini o‘zgartirib qayta urinib ko‘ring.</p>
      </div>
    `;
    return;
  }

  filteredList.forEach((room) => {
    const badgeClass =
      room.type === "Luxe" ? "badge-lux" : room.type === "Family" ? "badge-family" : "";

    const amenitiesHTML = (room.amenities || []).map((item) => `<li>${item}</li>`).join("");
    const imgSrc =
      room.image ||
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80";

    const card = document.createElement("article");
    card.className = "room-card";
    card.innerHTML = `
      <div class="room-img-wrap">
        <img src="${imgSrc}" alt="${room.title}" loading="lazy">
        <span class="room-badge ${badgeClass}">${room.type}</span>
      </div>
      <div class="room-body">
        <h3>${room.number}-xona — ${room.title}</h3>
        <p class="room-meta">Sig‘imi: ${room.capacity} kishi • ${room.floor}-qavat</p>
        <ul class="amenities">${amenitiesHTML}</ul>
        <div class="room-footer">
          <div class="price">${formatMoney(room.price)} <span>/ kecha</span></div>
          <button class="btn-primary open-book-btn" data-room-id="${room.id}">Bron qilish</button>
        </div>
      </div>
    `;
    roomsContainer.appendChild(card);
  });

  document.querySelectorAll(".open-book-btn").forEach((btn) => {
    btn.addEventListener("click", () => openBookingModal(btn.dataset.roomId));
  });
}

// 7. Filtrlash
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

  renderFloorMap(checkIn, checkOut);

  const availableRooms = rooms.filter((room) => {
    const matchesStatus = room.status === "active";
    const matchesCapacity = room.capacity >= guests;
    const matchesType = selectedType === "all" || room.type === selectedType;
    const matchesAmenity =
      selectedAmenityFilter === "all" ||
      (room.amenities || []).some((a) =>
        a.toLowerCase().includes(selectedAmenityFilter.toLowerCase())
      );
    const matchesDate = isRoomAvailable(room.id, checkIn, checkOut);
    return matchesStatus && matchesCapacity && matchesType && matchesAmenity && matchesDate;
  });

  filterStatus.textContent = `${checkIn} → ${checkOut} (${nights} kecha) • ${availableRooms.length} ta bo‘sh xona`;
  renderRooms(availableRooms);
}

// Tezkor qulaylik chiplari
document.querySelectorAll("#amenity-chips .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll("#amenity-chips .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    selectedAmenityFilter = chip.dataset.amenity;
    filterRooms();
  });
});

// 8. Bron modal oynasi va narx kalkulyatori
function getSelectedExtras() {
  const checked = [...document.querySelectorAll(".extra-service:checked")];
  const names = checked.map((el) => el.value);
  const totalExtraUzs = checked.reduce((sum, el) => sum + Number(el.dataset.price), 0);
  return { names, totalExtraUzs };
}

function updateModalPricing() {
  if (!currentModalRoom) return;
  const nights = calculateNights(checkInInput.value, checkOutInput.value);
  const baseUzs = currentModalRoom.price * nights;
  const { totalExtraUzs } = getSelectedExtras();
  const subtotalUzs = baseUzs + totalExtraUzs;
  const discountUzs = Math.round((subtotalUzs * appliedDiscountPercent) / 100);
  const finalUzs = subtotalUzs - discountUzs;

  document.getElementById("summary-base").textContent = formatMoney(subtotalUzs);
  const discountLine = document.getElementById("discount-line");
  if (discountUzs > 0) {
    discountLine.classList.remove("hidden");
    document.getElementById("summary-discount").textContent =
      `-${formatMoney(discountUzs)} (${appliedDiscountPercent}%)`;
  } else {
    discountLine.classList.add("hidden");
  }
  document.getElementById("summary-total").textContent = formatMoney(finalUzs);
  return { finalUzs, extrasNames: getSelectedExtras().names };
}

function openBookingModal(roomId) {
  const room = rooms.find((r) => r.id === roomId);
  const checkIn = checkInInput.value;
  const checkOut = checkOutInput.value;
  const nights = calculateNights(checkIn, checkOut);

  if (!room || nights <= 0) {
    alert("Avval to‘g‘ri sanalarni tanlang!");
    return;
  }

  currentModalRoom = room;
  appliedDiscountPercent = 0;
  document.getElementById("booking-form").reset();
  document.getElementById("promo-message").textContent = "";
  document.getElementById("selected-room-id").value = room.id;
  document.getElementById("modal-room-title").textContent = `${room.number}-xona — ${room.title}`;
  document.getElementById("summary-dates").textContent = `${checkIn} → ${checkOut}`;
  document.getElementById("summary-nights").textContent = nights;

  updateModalPricing();
  document.getElementById("booking-modal").classList.remove("hidden");
}

document.querySelectorAll(".extra-service").forEach((cb) => {
  cb.addEventListener("change", updateModalPricing);
});

document.getElementById("apply-promo-btn").addEventListener("click", () => {
  const code = document.getElementById("promo-code").value.trim().toUpperCase();
  const msgEl = document.getElementById("promo-message");

  if (PROMO_CODES[code]) {
    appliedDiscountPercent = PROMO_CODES[code];
    msgEl.style.color = "#16a34a";
    msgEl.textContent = `Promokod qabul qilindi: ${appliedDiscountPercent}% chegirma!`;
  } else {
    appliedDiscountPercent = 0;
    msgEl.style.color = "#dc2626";
    msgEl.textContent = "Noto‘g‘ri promokod (SILK10 yoki STUDENT15 ni sinab ko‘ring).";
  }
  updateModalPricing();
});

// 9. QR-kodli Vaucher oynasini ochish
function showVoucherModal(bk) {
  document.getElementById("v-id").textContent = bk.id;
  document.getElementById("v-guest").textContent = bk.guestName;
  document.getElementById("v-phone").textContent = bk.phone;
  document.getElementById("v-room").textContent = `${bk.roomNumber}-xona (${bk.roomTitle || ""})`;
  document.getElementById("v-dates").textContent = `${bk.checkIn} → ${bk.checkOut} (${bk.nights} kecha)`;
  document.getElementById("v-extras").textContent =
    bk.extras && bk.extras.length > 0 ? bk.extras.join(", ") : "Qo‘shimcha xizmatlarsiz";
  document.getElementById("v-total").textContent = formatMoney(bk.totalPrice);

  const qrContainer = document.getElementById("voucher-qr");
  qrContainer.innerHTML = "";
  const qrPayload = `SILK_ROAD_HOTEL | ID:${bk.id} | XONA:${bk.roomNumber} | ${bk.checkIn}..${bk.checkOut}`;

  if (typeof QRCode !== "undefined") {
    new QRCode(qrContainer, {
      text: qrPayload,
      width: 120,
      height: 120
    });
  } else {
    qrContainer.textContent = bk.id;
  }

  document.getElementById("voucher-modal").classList.remove("hidden");
}

// 10. Telegram Botga tezkor xabar yuborish (barcha telefon va qurilmalardan ishlaydi)
async function sendTelegramNotification(bk) {
  const fallbackTg =
    typeof DEFAULT_TELEGRAM_CONFIG !== "undefined"
      ? DEFAULT_TELEGRAM_CONFIG
      : {
          botToken: "9100356229:AAFLxWiYjnVRzFHidYA8MpSN4b_OuY627Zc",
          chatId: "6661796377"
        };

  const tgConfig =
    JSON.parse(localStorage.getItem("hotel_telegram_config") || "null") || fallbackTg;

  if (!tgConfig || !tgConfig.botToken || !tgConfig.chatId) return;

  const text =
    `🏨 *YANGI BRON — Silk Road Hotel*\n\n` +
    `🆔 *Bron ID:* \`${bk.id}\`\n` +
    `🚪 *Xona:* ${bk.roomNumber}-xona (${bk.roomTitle})\n` +
    `👤 *Mehmon:* ${bk.guestName}\n` +
    `📞 *Telefon:* ${bk.phone}\n` +
    `📅 *Sanalar:* ${bk.checkIn} → ${bk.checkOut} (${bk.nights} kecha)\n` +
    `💰 *Jami summa:* ${bk.totalPrice.toLocaleString("ru-RU")} so‘m`;

  try {
    await fetch(`https://api.telegram.org/bot${tgConfig.botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: tgConfig.chatId,
        text,
        parse_mode: "Markdown"
      })
    });
  } catch (e) {
    console.warn("Telegram xabarnoma yuborilmadi:", e);
  }
}

// 11. Bronni saqlash (Firebase + localStorage)
function persistBooking(newBooking) {
  bookings.push(newBooking);
  localStorage.setItem("hotel_bookings", JSON.stringify(bookings));
  if (isFirebaseEnabled && db) {
    db.ref("bookings/" + newBooking.id).set(newBooking);
  }
}

document.getElementById("booking-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const phoneVal = document.getElementById("guest-phone").value.trim();
  if (!isValidUzPhone(phoneVal)) {
    alert("Iltimos, to‘liq O‘zbekiston telefon raqamini kiriting (+998 XX XXX XX XX)!");
    document.getElementById("guest-phone").focus();
    return;
  }

  const roomId = document.getElementById("selected-room-id").value;
  const room = rooms.find((r) => r.id === roomId);
  const checkIn = checkInInput.value;
  const checkOut = checkOutInput.value;
  const nights = calculateNights(checkIn, checkOut);

  if (!isRoomAvailable(roomId, checkIn, checkOut)) {
    alert("Uzr, bu xona tanlangan sanalarda allaqachon band qilingan!");
    document.getElementById("booking-modal").classList.add("hidden");
    filterRooms();
    return;
  }

  const { finalUzs, extrasNames } = updateModalPricing();

  const newBooking = {
    id: "BK-" + Date.now().toString().slice(-5),
    roomId: room.id,
    roomNumber: room.number,
    roomTitle: room.title,
    guestName: document.getElementById("guest-name").value.trim(),
    phone: phoneVal,
    extras: extrasNames,
    note: document.getElementById("guest-note").value.trim(),
    checkIn,
    checkOut,
    nights,
    totalPrice: finalUzs,
    status: "confirmed",
    createdAt: new Date().toISOString()
  };

  persistBooking(newBooking);
  sendTelegramNotification(newBooking);

  document.getElementById("booking-modal").classList.add("hidden");
  filterRooms();
  showVoucherModal(newBooking);
});

// 12. Mening bronimni tekshirish va bekor qilish
document.getElementById("open-lookup-btn").addEventListener("click", () => {
  document.getElementById("lookup-result").classList.add("hidden");
  document.getElementById("lookup-modal").classList.remove("hidden");
});

document.getElementById("lookup-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const idQuery = document.getElementById("lookup-id").value.trim().toUpperCase();
  const phoneDigits = document.getElementById("lookup-phone").value.replace(/\D/g, "");
  const resultBox = document.getElementById("lookup-result");

  if (!idQuery && phoneDigits.length < 12) {
    alert("Bron ID yoki to‘liq telefon raqamingizni kiriting!");
    return;
  }

  const found = bookings
    .slice()
    .reverse()
    .find((b) => {
      const bDigits = (b.phone || "").replace(/\D/g, "");
      const matchId = idQuery && b.id.toUpperCase() === idQuery;
      const matchPhone = phoneDigits.length === 12 && bDigits === phoneDigits;
      return matchId || matchPhone;
    });

  resultBox.classList.remove("hidden");
  if (!found) {
    resultBox.innerHTML = `<p style="color:#dc2626;">Ushbu ma’lumotlar bo‘yicha bron topilmadi.</p>`;
    return;
  }

  resultBox.innerHTML = `
    <p><strong>Bron ID:</strong> ${found.id}</p>
    <p><strong>Xona:</strong> ${found.roomNumber}-xona (${found.roomTitle || ""})</p>
    <p><strong>Sanalar:</strong> ${found.checkIn} → ${found.checkOut}</p>
    <p><strong>Summa:</strong> ${formatMoney(found.totalPrice)}</p>
    <p><strong>Holati:</strong> ${found.status === "cancelled" ? "Bekor qilingan" : "Faol / Tasdiqlangan"}</p>
    <div style="margin-top:10px; display:flex; gap:8px;">
      <button type="button" class="btn-primary" id="view-found-voucher">QR-vaucherni ko‘rish</button>
      ${
        found.status === "confirmed"
          ? `<button type="button" class="btn-outline" style="border-color:#dc2626; color:#dc2626;" id="cancel-found-bk">Bekor qilish</button>`
          : ""
      }
    </div>
  `;

  document.getElementById("view-found-voucher").addEventListener("click", () => {
    document.getElementById("lookup-modal").classList.add("hidden");
    showVoucherModal(found);
  });

  const cancelBtn = document.getElementById("cancel-found-bk");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      if (!confirm("Rostdan ham ushbu bronni bekor qilasizmi?")) return;
      found.status = "cancelled";
      localStorage.setItem("hotel_bookings", JSON.stringify(bookings));
      if (isFirebaseEnabled && db) {
        db.ref("bookings/" + found.id + "/status").set("cancelled");
      }
      resultBox.innerHTML = `<p style="color:#16a34a;">Bron muvaffaqiyatli bekor qilindi va xona bo‘shatildi.</p>`;
      filterRooms();
    });
  }
});

// Modallarni yopish
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).classList.add("hidden");
  });
});

// Sanalar va Firebase real-vaqt tinglovchilari
checkInInput.addEventListener("change", () => {
  const nextDay = new Date(checkInInput.value);
  nextDay.setDate(nextDay.getDate() + 1);
  const minOut = nextDay.toISOString().split("T")[0];
  checkOutInput.min = minOut;
  if (checkOutInput.value <= checkInInput.value) checkOutInput.value = minOut;
});

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  filterRooms();
});

window.addEventListener("DOMContentLoaded", () => {
  const today = getDateString(0);
  const tomorrow = getDateString(1);
  checkInInput.min = today;
  checkInInput.value = today;
  checkOutInput.min = tomorrow;
  checkOutInput.value = tomorrow;

  if (isFirebaseEnabled && db) {
    document.getElementById("sync-status").textContent = "● Firebase Cloud bilan real-vaqtda ulangan";
    db.ref("rooms").on("value", (snap) => {
      const val = snap.val();
      if (val) {
        rooms = Object.values(val);
        localStorage.setItem("hotel_rooms", JSON.stringify(rooms));
      } else {
        DEFAULT_ROOMS.forEach((r) => db.ref("rooms/" + r.id).set(r));
      }
      filterRooms();
    });
    db.ref("bookings").on("value", (snap) => {
      const val = snap.val();
      bookings = val ? Object.values(val) : [];
      localStorage.setItem("hotel_bookings", JSON.stringify(bookings));
      filterRooms();
    });
  } else {
    filterRooms();
  }
});
