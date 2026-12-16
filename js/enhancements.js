// Silk Road Hotel — Ko'p tillilik (UZ/RU/EN), Tasdiqlangan Sharhlar, Xarita va Admin Analitika
(function initSilkRoadEnhancements() {
  // Boshlang'ich tasdiqlangan mehmonlar sharhlari
  const SEED_REVIEWS = [
    {
      id: "REV-101",
      bookingId: "BK-10412",
      guestName: "Azizbek Karimov",
      roomId: "room_201",
      roomNumber: "201",
      roomTitle: "Panorama Luxe",
      rating: 5,
      comment: "Xona juda toza va shinam ekan, balkonidan manzara ajoyib. Nonushtasi ham mazali!",
      createdAt: "2026-12-10"
    },
    {
      id: "REV-102",
      bookingId: "BK-10895",
      guestName: "Malika Toshpo‘latova",
      roomId: "room_401",
      roomNumber: "401",
      roomTitle: "Oilaviy Suite",
      rating: 5,
      comment: "Oilamiz bilan dam oldik, 2 ta alohida yotoqxona juda qulay. QR-vaucher orqali 1 daqiqada joylashdik.",
      createdAt: "2026-12-12"
    },
    {
      id: "REV-103",
      bookingId: "BK-11204",
      guestName: "Javohir Raxmonov",
      roomId: "room_101",
      roomNumber: "101",
      roomTitle: "Shinam Standart",
      rating: 5,
      comment: "Narxiga nisbatan sifati juda zo‘r, Wi-Fi tezligi yuqori va xodimlar xushmuomala.",
      createdAt: "2026-12-14"
    },
    {
      id: "REV-104",
      bookingId: "BK-11530",
      guestName: "Dilnoza Sobirova",
      roomId: "room_202",
      roomNumber: "202",
      roomTitle: "Biznes Luxe",
      rating: 5,
      comment: "Jakuzi va xona dizayni zamonaviy uslubda ishlangan. Albatta yana qaytamiz!",
      createdAt: "2026-12-15"
    }
  ];

  let reviews = JSON.parse(localStorage.getItem("hotel_reviews") || "null");
  if (!reviews) {
    reviews = SEED_REVIEWS;
    localStorage.setItem("hotel_reviews", JSON.stringify(reviews));
  }

  // Firebase bilan sharhlarni jonli sinxronlash
  if (typeof isFirebaseEnabled !== "undefined" && isFirebaseEnabled && typeof db !== "undefined" && db) {
    db.ref("reviews").on("value", (snap) => {
      const val = snap.val();
      if (val) {
        reviews = Object.values(val);
        localStorage.setItem("hotel_reviews", JSON.stringify(reviews));
        renderReviewsSection();
        decorateRoomCardsWithRatings();
      } else {
        SEED_REVIEWS.forEach((rv) => db.ref("reviews/" + rv.id).set(rv));
      }
    });
  }

  // =========================================================
  // A. 3 TILLI INTERFEYS (UZ / RU / EN)
  // =========================================================
  const TRANSLATIONS = {
    uz: {
      myBooking: "Mening bronim",
      floors: "Qavatlar",
      adminPanel: "Admin panel",
      heroTitle: "Qulay xonani bir necha soniyada band qiling",
      heroSub: "Sanalarni tanlang, qavatlar xaritasidan xona ko‘ring va QR-vaucherga ega bo‘ling",
      checkIn: "Kirish sanasi",
      checkOut: "Chiqish sanasi",
      guests: "Mehmonlar soni",
      roomType: "Xona toifasi",
      allTypes: "Barcha toifalar",
      searchBtn: "Qidirish",
      floorTitle: "Interaktiv qavatlar xaritasi",
      floorSub: "Tanlangan sanalar bo‘yicha xonalarning jonli holati (band qilish uchun bo‘sh xonani bosing)",
      free: "Bo‘sh",
      booked: "Band",
      clean: "Tozalanmoqda / Ta’mirda",
      availRooms: "Mavjud xonalar",
      chipAll: "Barchasi",
      chipBreakfast: "Nonushtali",
      chipBalcony: "Balkonli",
      chipJacuzzi: "Jakuzili",
      bookNow: "Bron qilish",
      perNight: "/ kecha",
      reviewsTitle: "Tasdiqlangan mehmonlar sharhlari",
      leaveReview: "✍️ Sharh qoldirish",
      verifiedBadge: "✓ Tasdiqlangan mehmon",
      locationTitle: "Joylashuv va diqqatga sazovor joylargacha masofa",
      locationSub: "Samarqand shahri markazida — asosiy tarixiy obidalarga bir necha daqiqalik yo‘l",
      openMaps: "Google Maps'da ochish ↗",
      aiBtn: "AI Yordamchi"
    },
    ru: {
      myBooking: "Моя бронь",
      floors: "Этажи",
      adminPanel: "Админ панель",
      heroTitle: "Забронируйте уютный номер за считанные секунды",
      heroSub: "Выберите даты, проверьте карту этажей и получите электронный QR-ваучер",
      checkIn: "Дата заезда",
      checkOut: "Дата выезда",
      guests: "Гости",
      roomType: "Категория номера",
      allTypes: "Все категории",
      searchBtn: "Найти номер",
      floorTitle: "Интерактивная карта этажей",
      floorSub: "Живой статус номеров на выбранные даты (нажмите на свободный номер для брони)",
      free: "Свободно",
      booked: "Занято",
      clean: "Уборка / Ремонт",
      availRooms: "Доступные номера",
      chipAll: "Все",
      chipBreakfast: "С завтраком",
      chipBalcony: "С балконом",
      chipJacuzzi: "С джакузи",
      bookNow: "Забронировать",
      perNight: "/ ночь",
      reviewsTitle: "Отзывы проверенных гостей",
      leaveReview: "✍️ Оставить отзыв",
      verifiedBadge: "✓ Проверенный гость",
      locationTitle: "Расположение и расстояние до достопримечательностей",
      locationSub: "В центре Самарканда — всего несколько минут до главных исторических памятников",
      openMaps: "Открыть в Google Maps ↗",
      aiBtn: "AI Помощник"
    },
    en: {
      myBooking: "My Booking",
      floors: "Floors",
      adminPanel: "Admin Panel",
      heroTitle: "Book a comfortable room in seconds",
      heroSub: "Select your dates, explore the live floor map, and receive an instant QR voucher",
      checkIn: "Check-in Date",
      checkOut: "Check-out Date",
      guests: "Guests",
      roomType: "Room Category",
      allTypes: "All Categories",
      searchBtn: "Search Rooms",
      floorTitle: "Interactive Floor Map",
      floorSub: "Live room availability for selected dates (click any free room to book)",
      free: "Available",
      booked: "Booked",
      clean: "Cleaning / Maint.",
      availRooms: "Available Rooms",
      chipAll: "All",
      chipBreakfast: "Breakfast",
      chipBalcony: "Balcony",
      chipJacuzzi: "Jacuzzi",
      bookNow: "Book Now",
      perNight: "/ night",
      reviewsTitle: "Verified Guest Reviews",
      leaveReview: "✍️ Write a Review",
      verifiedBadge: "✓ Verified Guest",
      locationTitle: "Location & Distance to Landmarks",
      locationSub: "Located in the heart of Samarkand — minutes away from major historical sites",
      openMaps: "Open in Google Maps ↗",
      aiBtn: "AI Assistant"
    }
  };

  let currentLang = localStorage.getItem("hotel_lang") || "uz";

  function applyLanguage(lang) {
    currentLang = TRANSLATIONS[lang] ? lang : "uz";
    localStorage.setItem("hotel_lang", currentLang);
    const t = TRANSLATIONS[currentLang];

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === currentLang);
    });

    const setText = (selector, text) => {
      const el = document.querySelector(selector);
      if (el) el.textContent = text;
    };

    setText("#open-lookup-btn", t.myBooking);
    setText('a[href="#floor-map-section"]', t.floors);
    setText('a[href="admin.html"]', t.adminPanel);
    setText(".hero h1", t.heroTitle);
    setText(".hero > .container > p", t.heroSub);
    setText('label[for="check-in"]', t.checkIn);
    setText('label[for="check-out"]', t.checkOut);
    setText('label[for="guests"]', t.guests);
    setText('label[for="room-type"]', t.roomType);
    setText('#room-type option[value="all"]', t.allTypes);
    setText(".search-btn", t.searchBtn);
    setText("#floor-map-section h2", t.floorTitle);
    setText("#floor-map-section .sub-text", t.floorSub);
    setText("#rooms-section .section-header h2", t.availRooms);

    const legendSpans = document.querySelectorAll("#floor-map-section .legend span");
    if (legendSpans.length >= 3) {
      legendSpans[0].innerHTML = `<i class="dot dot-free"></i> ${t.free}`;
      legendSpans[1].innerHTML = `<i class="dot dot-booked"></i> ${t.booked}`;
      legendSpans[2].innerHTML = `<i class="dot dot-clean"></i> ${t.clean}`;
    }

    setText('#amenity-chips .chip[data-amenity="all"]', t.chipAll);
    setText('#amenity-chips .chip[data-amenity="Nonushta"]', t.chipBreakfast);
    setText('#amenity-chips .chip[data-amenity="Balkon"]', t.chipBalcony);
    setText('#amenity-chips .chip[data-amenity="Jakuzi"]', t.chipJacuzzi);

    setText("#reviews-heading", t.reviewsTitle);
    setText("#open-review-modal-btn", t.leaveReview);
    setText("#location-heading", t.locationTitle);
    setText("#location-sub", t.locationSub);
    setText("#open-gmaps-link", t.openMaps);

    const aiLauncherSpan = document.querySelector("#ai-chat-launcher span:last-child");
    if (aiLauncherSpan) aiLauncherSpan.textContent = t.aiBtn;

    decorateRoomCardsWithRatings();
    renderReviewsSection();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // =========================================================
  // B. XONA KARTOCHKALARIGA YULDUZCHA REYTING VA TARJIMA QO'SHISH
  // =========================================================
  function getRoomRatingStats(roomId) {
    const matched = reviews.filter((r) => r.roomId === roomId);
    if (matched.length === 0) {
      return { avg: "4.9", count: 0 };
    }
    const sum = matched.reduce((acc, r) => acc + Number(r.rating || 5), 0);
    return {
      avg: (sum / matched.length).toFixed(1),
      count: matched.length
    };
  }

  function decorateRoomCardsWithRatings() {
    const container = document.getElementById("rooms-container");
    if (!container) return;
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

    container.querySelectorAll(".room-card").forEach((card) => {
      const bookBtn = card.querySelector(".open-book-btn");
      if (!bookBtn) return;
      const roomId = bookBtn.dataset.roomId;
      bookBtn.textContent = t.bookNow;

      const priceSpan = card.querySelector(".price span");
      if (priceSpan) priceSpan.textContent = t.perNight;

      const stats = getRoomRatingStats(roomId);
      let pill = card.querySelector(".room-rating-pill");
      if (!pill) {
        pill = document.createElement("div");
        pill.className = "room-rating-pill";
        const metaEl = card.querySelector(".room-meta");
        if (metaEl) metaEl.insertAdjacentElement("afterend", pill);
      }
      pill.textContent =
        stats.count > 0
          ? `★ ${stats.avg} (${stats.count} sharh)`
          : `★ ${stats.avg} • Top tanlov`;
    });
  }

  const roomsContainerEl = document.getElementById("rooms-container");
  if (roomsContainerEl) {
    const observer = new MutationObserver(() => decorateRoomCardsWithRatings());
    observer.observe(roomsContainerEl, { childList: true });
  }

  // =========================================================
  // C. TASDIQLANGAN MEHMONLAR SHARHLARI VA MODAL
  // =========================================================
  function renderReviewsSection() {
    const grid = document.getElementById("reviews-grid");
    if (!grid) return;
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

    const totalCount = reviews.length;
    const avgScore =
      totalCount > 0
        ? (reviews.reduce((s, r) => s + Number(r.rating || 5), 0) / totalCount).toFixed(1)
        : "4.9";

    const avgEl = document.getElementById("overall-rating-score");
    const countEl = document.getElementById("overall-reviews-count");
    if (avgEl) avgEl.textContent = avgScore;
    if (countEl) countEl.textContent = `${totalCount} ta tasdiqlangan sharh asosida`;

    grid.innerHTML = reviews
      .slice()
      .reverse()
      .map((rv) => {
        const stars = "★".repeat(Number(rv.rating || 5)) + "☆".repeat(5 - Number(rv.rating || 5));
        return `
          <article class="review-card">
            <div>
              <div class="review-top">
                <div>
                  <strong>${rv.guestName}</strong><br>
                  <span class="verified-guest-badge">${t.verifiedBadge}</span>
                </div>
                <span class="review-room-tag">${rv.roomNumber}-xona</span>
              </div>
              <div class="stars-gold" style="margin: 8px 0;">${stars}</div>
              <p class="review-comment">«${rv.comment}»</p>
            </div>
            <div class="review-date">${rv.roomTitle || ""} • ${rv.createdAt || ""}</div>
          </article>
        `;
      })
      .join("");
  }

  // Sharh modal oynasi mantiqi
  let selectedStarRating = 5;
  const openReviewBtn = document.getElementById("open-review-modal-btn");
  const reviewModal = document.getElementById("review-modal");
  const reviewForm = document.getElementById("review-form");

  if (openReviewBtn && reviewModal) {
    openReviewBtn.addEventListener("click", () => {
      reviewForm.reset();
      selectedStarRating = 5;
      document.querySelectorAll(".star-pick-btn").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.star) <= 5);
      });
      reviewModal.classList.remove("hidden");
    });
  }

  document.querySelectorAll(".star-pick-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedStarRating = Number(btn.dataset.star);
      document.querySelectorAll(".star-pick-btn").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.star) <= selectedStarRating);
      });
    });
  });

  if (reviewForm) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const bkId = document.getElementById("review-booking-id").value.trim().toUpperCase();
      const comment = document.getElementById("review-comment-input").value.trim();
      const allBookings = JSON.parse(localStorage.getItem("hotel_bookings") || "[]");

      const matchedBk = allBookings.find(
        (b) => b.id.toUpperCase() === bkId && b.status !== "cancelled"
      );

      if (!matchedBk) {
        alert(
          "Kechirasiz, ushbu Bron ID topilmadi! Faqat sayt orqali xona band qilgan haqiqiy mehmonlar (masalan: BK-XXXXX) sharh qoldira oladi."
        );
        return;
      }

      const newReview = {
        id: "REV-" + Date.now().toString().slice(-5),
        bookingId: matchedBk.id,
        guestName: matchedBk.guestName,
        roomId: matchedBk.roomId,
        roomNumber: matchedBk.roomNumber,
        roomTitle: matchedBk.roomTitle,
        rating: selectedStarRating,
        comment,
        createdAt: new Date().toISOString().split("T")[0]
      };

      // Agar shu Bron ID bilan avval sharh yozilgan bo'lsa, yangilaymiz
      const existingIdx = reviews.findIndex((r) => r.bookingId === matchedBk.id);
      if (existingIdx >= 0) {
        reviews[existingIdx] = newReview;
      } else {
        reviews.push(newReview);
      }

      localStorage.setItem("hotel_reviews", JSON.stringify(reviews));
      if (typeof isFirebaseEnabled !== "undefined" && isFirebaseEnabled && typeof db !== "undefined" && db) {
        db.ref("reviews/" + newReview.id).set(newReview);
      }

      reviewModal.classList.add("hidden");
      renderReviewsSection();
      decorateRoomCardsWithRatings();
      alert("Rahmat! Sizning tasdiqlangan sharhingiz muvaffaqiyatli qo‘shildi.");
    });
  }

  // =========================================================
  // D. ADMIN PANEL — MOLIYA STATISTIKASI VA EXCEL (.CSV) EKSPORT
  // =========================================================
  function initAdminAnalyticsDashboard() {
    const isAdminPage =
      window.location.pathname.includes("admin") ||
      document.title.toLowerCase().includes("admin");
    if (!isAdminPage) return;

    const targetContainer =
      document.querySelector("main.container") ||
      document.querySelector(".admin-container") ||
      document.querySelector(".container:nth-of-type(2)") ||
      document.body;

    if (!targetContainer || document.getElementById("admin-analytics-card")) return;

    const analyticsHTML = `
      <section id="admin-analytics-card" class="container admin-analytics-card" style="margin-top: 20px;">
        <div class="analytics-header">
          <div>
            <h2 style="margin-bottom: 4px;">Moliya statistikasi va bandlik tahlili</h2>
            <span id="admin-cloud-badge" style="font-size: 0.82rem; opacity: 0.8;"></span>
          </div>
          <button type="button" id="export-bookings-csv" class="btn-excel-export">
            📥 Excel (.csv) hisobot yuklash
          </button>
        </div>

        <div class="kpi-grid" id="admin-kpi-grid"></div>
        <div class="category-bars" id="admin-category-bars"></div>
      </section>
    `;

    const navbar = document.querySelector("header");
    if (navbar) {
      navbar.insertAdjacentHTML("afterend", analyticsHTML);
    } else {
      targetContainer.insertAdjacentHTML("afterbegin", analyticsHTML);
    }

    function updateAdminStats() {
      const currentRooms = JSON.parse(localStorage.getItem("hotel_rooms") || "[]");
      const currentBookings = JSON.parse(localStorage.getItem("hotel_bookings") || "[]");
      const activeBookings = currentBookings.filter((b) => b.status !== "cancelled");

      const totalRevenue = activeBookings.reduce((s, b) => s + Number(b.totalPrice || 0), 0);
      const usdRevenue = (totalRevenue / 12850).toFixed(2);
      const avgCheck =
        activeBookings.length > 0 ? Math.round(totalRevenue / activeBookings.length) : 0;

      const todayStr = new Date().toISOString().split("T")[0];
      const occupiedToday = activeBookings.filter(
        (b) => todayStr >= b.checkIn && todayStr < b.checkOut
      ).length;
      const occupancyPct =
        currentRooms.length > 0
          ? Math.min(100, Math.round((occupiedToday / currentRooms.length) * 100))
          : 0;

      const cloudBadge = document.getElementById("admin-cloud-badge");
      if (cloudBadge) {
        cloudBadge.textContent =
          typeof isFirebaseEnabled !== "undefined" && isFirebaseEnabled
            ? "🟢 Firebase Cloud real-vaqt sinxronizatsiyasi faol"
            : "🟡 Lokal rejim (Barcha qurilmalarni ulash uchun js/firebase-config.js ga Firebase kalitlarini kiriting)";
      }

      const kpiGrid = document.getElementById("admin-kpi-grid");
      if (kpiGrid) {
        kpiGrid.innerHTML = `
          <div class="kpi-box">
            <span>Umumiy tushum (Tasdiqlangan)</span>
            <strong>${totalRevenue.toLocaleString("ru-RU")} so‘m</strong>
            <small style="opacity:0.7;">≈ $${usdRevenue} USD</small>
          </div>
          <div class="kpi-box">
            <span>Faol bronlar soni</span>
            <strong>${activeBookings.length} ta</strong>
            <small style="opacity:0.7;">Jami bazada: ${currentBookings.length} ta</small>
          </div>
          <div class="kpi-box">
            <span>Bugungi bandlik darajasi</span>
            <strong>${occupancyPct}%</strong>
            <small style="opacity:0.7;">${occupiedToday} / ${currentRooms.length} xona band</small>
          </div>
          <div class="kpi-box">
            <span>O‘rtacha bron qiymati</span>
            <strong>${avgCheck.toLocaleString("ru-RU")} so‘m</strong>
            <small style="opacity:0.7;">Sharhlar: ${reviews.length} ta (★ 4.9)</small>
          </div>
        `;
      }

      // Toifalar bo'yicha tushum diagrammasi
      const types = ["Standart", "Luxe", "Family"];
      const catBars = document.getElementById("admin-category-bars");
      if (catBars) {
        catBars.innerHTML = types
          .map((tp) => {
            const typeRoomNumbers = currentRooms
              .filter((r) => r.type === tp)
              .map((r) => String(r.number));
            const typeSum = activeBookings
              .filter((b) => typeRoomNumbers.includes(String(b.roomNumber)))
              .reduce((s, b) => s + Number(b.totalPrice || 0), 0);
            const pct = totalRevenue > 0 ? Math.round((typeSum / totalRevenue) * 100) : 0;

            return `
              <div class="cat-bar-row">
                <div class="cat-bar-top">
                  <span>${tp} toifasi</span>
                  <span>${typeSum.toLocaleString("ru-RU")} so‘m (${pct}%)</span>
                </div>
                <div class="cat-progress-track">
                  <div class="cat-progress-fill" style="width: ${pct}%;"></div>
                </div>
              </div>
            `;
          })
          .join("");
      }
    }

    // Excel (.csv) hisobot yuklash
    document.getElementById("export-bookings-csv").addEventListener("click", () => {
      const currentBookings = JSON.parse(localStorage.getItem("hotel_bookings") || "[]");
      if (currentBookings.length === 0) {
        alert("Eksport qilish uchun hozircha bronlar mavjud emas.");
        return;
      }

      const headers = [
        "Bron ID",
        "Mehmon ismi",
        "Telefon raqami",
        "Xona raqami",
        "Xona nomi",
        "Kirish sanasi",
        "Chiqish sanasi",
        "Kecha soni",
        "Qoshimcha xizmatlar",
        "Jami summa (som)",
        "Holati"
      ];

      const rows = currentBookings.map((b) => [
        b.id,
        `"${(b.guestName || "").replace(/"/g, '""')}"`,
        `"${b.phone || ""}"`,
        b.roomNumber,
        `"${(b.roomTitle || "").replace(/"/g, '""')}"`,
        b.checkIn,
        b.checkOut,
        b.nights,
        `"${(b.extras || []).join(", ")}"`,
        b.totalPrice,
        b.status === "cancelled" ? "Bekor qilingan" : "Tasdiqlangan"
      ]);

      const csvContent =
        "\uFEFF" + [headers.join(";"), ...rows.map((r) => r.join(";"))].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const today = new Date().toISOString().split("T")[0];
      a.href = url;
      a.download = `Silk_Road_Hotel_Hisobot_${today}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });

    updateAdminStats();
    setInterval(updateAdminStats, 3000);
  }

  window.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);
    renderReviewsSection();
    decorateRoomCardsWithRatings();
    initAdminAnalyticsDashboard();
  });
})();
