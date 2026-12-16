// Silk Road Hotel — To'liq 3 tilli (UZ/RU/EN) tarjima, Tasdiqlangan Sharhlar va Admin Analitika
(function initSilkRoadEnhancements() {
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

  if (typeof isFirebaseEnabled !== "undefined" && isFirebaseEnabled && typeof db !== "undefined" && db) {
    db.ref("reviews").on("value", (snap) => {
      const val = snap.val();
      if (val) {
        reviews = Object.values(val);
        localStorage.setItem("hotel_reviews", JSON.stringify(reviews));
        renderReviewsSection();
        translateDynamicUI();
      } else {
        SEED_REVIEWS.forEach((rv) => db.ref("reviews/" + rv.id).set(rv));
      }
    });
  }

  // =========================================================
  // A. TO'LIQ 3 TILLI LUG'AT (UZ / RU / EN)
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
      bookedLong: "Band qilingan",
      cleaning: "Tozalanmoqda",
      maintenance: "Ta’mirda",
      cleanLegend: "Tozalanmoqda / Ta’mirda",
      availRooms: "Mavjud xonalar",
      chipAll: "Barchasi",
      chipBreakfast: "Nonushtali",
      chipBalcony: "Balkonli",
      chipJacuzzi: "Jakuzili",
      bookNow: "Bron qilish",
      perNight: "/ kecha",
      topChoice: "Top tanlov",
      reviewWord: "sharh",
      reviewsTitle: "Tasdiqlangan mehmonlar sharhlari",
      leaveReview: "✍️ Sharh qoldirish",
      verifiedBadge: "✓ Tasdiqlangan mehmon",
      verifiedRule: "Faqat haqiqiy Bron ID raqamiga ega mehmonlar baho qoldira oladi",
      locationTitle: "Joylashuv va diqqatga sazovor joylargacha masofa",
      locationSub: "Samarqand shahri markazida — asosiy tarixiy obidalarga bir necha daqiqalik yo‘l",
      openMaps: "Google Maps'da ochish ↗",
      aiBtn: "AI Yordamchi",
      roomPrefix: (num) => `${num}-xona`,
      floorLabel: (fl) => `${fl}-qavat`,
      roomMeta: (cap, fl) => `Sig‘imi: ${cap} kishi • ${fl}-qavat`,
      filterSummary: (d1, d2, nights, cnt) => `${d1} → ${d2} (${nights} kecha) • ${cnt} ta bo‘sh xona`,
      reviewsCount: (cnt) => `${cnt} ta tasdiqlangan sharh asosida`,
      roomTitles: {
        "Shinam Standart": "Shinam Standart",
        "Ikki kishilik Standart": "Ikki kishilik Standart",
        "Komfort Standart Plus": "Komfort Standart Plus",
        "Panorama Luxe": "Panorama Luxe",
        "Biznes Luxe": "Biznes Luxe",
        "Yorug‘ Studio Standart": "Yorug‘ Studio Standart",
        "Royal Jakuzi Luxe": "Royal Jakuzi Luxe",
        "Registon View Luxe": "Registon View Luxe",
        "Gold Executive Luxe": "Gold Executive Luxe",
        "Oilaviy Suite": "Oilaviy Suite",
        "Katta Oilaviy Apartament": "Katta Oilaviy Apartament",
        "Silk Road Prezident Suite": "Silk Road Prezident Suite"
      },
      amenities: {
        "Wi-Fi": "Wi-Fi",
        "Konditsioner": "Konditsioner",
        "Smart TV": "Smart TV",
        "Nonushta": "Nonushta",
        "Ish stoli": "Ish stoli",
        "Balkon": "Balkon",
        "Mini-bar": "Mini-bar",
        "Jakuzi": "Jakuzi",
        "2 ta yotoqxona": "2 ta yotoqxona"
      },
      landmarks: [
        ["🕌 Registon maydoni", "Taksida ~4 daqiqa • Piyoda ~18 daqiqa"],
        ["🏛️ Go‘ri Amir maqbarasi", "Taksida ~3 daqiqa • Piyoda ~14 daqiqa"],
        ["🛍️ Bibixonim va Siyob bozori", "Taksida ~6 daqiqa"],
        ["✈️ Samarqand xalqaro aeroporti (SKD)", "Taksida ~12 daqiqa (Transfer mavjud)"],
        ["🚆 Samarqand temir yo‘l vokzali", "Taksida ~10 daqiqa"]
      ]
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
      bookedLong: "Забронировано",
      cleaning: "Уборка",
      maintenance: "На ремонте",
      cleanLegend: "Уборка / Ремонт",
      availRooms: "Доступные номера",
      chipAll: "Все",
      chipBreakfast: "С завтраком",
      chipBalcony: "С балконом",
      chipJacuzzi: "С джакузи",
      bookNow: "Забронировать",
      perNight: "/ ночь",
      topChoice: "Топ выбор",
      reviewWord: "отзыв",
      reviewsTitle: "Отзывы проверенных гостей",
      leaveReview: "✍️ Оставить отзыв",
      verifiedBadge: "✓ Проверенный гость",
      verifiedRule: "Оставить отзыв могут только гости с реальным номером брони (Bron ID)",
      locationTitle: "Расположение и расстояние до достопримечательностей",
      locationSub: "В центре Самарканда — всего несколько минут до главных исторических памятников",
      openMaps: "Открыть в Google Maps ↗",
      aiBtn: "AI Помощник",
      roomPrefix: (num) => `Номер ${num}`,
      floorLabel: (fl) => `${fl}-й этаж`,
      roomMeta: (cap, fl) => `Вместимость: ${cap} чел. • ${fl}-й этаж`,
      filterSummary: (d1, d2, nights, cnt) => `${d1} → ${d2} (${nights} ноч.) • ${cnt} своб. номеров`,
      reviewsCount: (cnt) => `На основе ${cnt} проверенных отзывов`,
      roomTitles: {
        "Shinam Standart": "Уютный Стандарт",
        "Ikki kishilik Standart": "Двухместный Стандарт",
        "Komfort Standart Plus": "Комфорт Стандарт Плюс",
        "Panorama Luxe": "Панорама Люкс",
        "Biznes Luxe": "Бизнес Люкс",
        "Yorug‘ Studio Standart": "Светлая Студия Стандарт",
        "Royal Jakuzi Luxe": "Роял Джакузи Люкс",
        "Registon View Luxe": "Люкс с видом на Регистан",
        "Gold Executive Luxe": "Голд Экзекьютив Люкс",
        "Oilaviy Suite": "Семейный Сьют",
        "Katta Oilaviy Apartament": "Большие Семейные Апартаменты",
        "Silk Road Prezident Suite": "Президентский Сьют Silk Road"
      },
      amenities: {
        "Wi-Fi": "Wi-Fi",
        "Konditsioner": "Кондиционер",
        "Smart TV": "Smart TV",
        "Nonushta": "Завтрак",
        "Ish stoli": "Рабочий стол",
        "Balkon": "Балкон",
        "Mini-bar": "Мини-бар",
        "Jakuzi": "Джакузи",
        "2 ta yotoqxona": "2 спальни"
      },
      landmarks: [
        ["🕌 Площадь Регистан", "На такси ~4 мин • Пешком ~18 мин"],
        ["🏛️ Мавзолей Гур-Эмир", "На такси ~3 мин • Пешком ~14 мин"],
        ["🛍️ Мечеть Биби-Ханым и Сиабский базар", "На такси ~6 мин"],
        ["✈️ Международный аэропорт Самарканда (SKD)", "На такси ~12 мин (Есть трансфер)"],
        ["🚆 Железнодорожный вокзал Самарканда", "На такси ~10 мин"]
      ]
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
      bookedLong: "Booked",
      cleaning: "Cleaning",
      maintenance: "Maintenance",
      cleanLegend: "Cleaning / Maint.",
      availRooms: "Available Rooms",
      chipAll: "All",
      chipBreakfast: "Breakfast",
      chipBalcony: "Balcony",
      chipJacuzzi: "Jacuzzi",
      bookNow: "Book Now",
      perNight: "/ night",
      topChoice: "Top Choice",
      reviewWord: "review",
      reviewsTitle: "Verified Guest Reviews",
      leaveReview: "✍️ Write a Review",
      verifiedBadge: "✓ Verified Guest",
      verifiedRule: "Only guests with a verified Booking ID can leave a review",
      locationTitle: "Location & Distance to Landmarks",
      locationSub: "Located in the heart of Samarkand — minutes away from major historical sites",
      openMaps: "Open in Google Maps ↗",
      aiBtn: "AI Assistant",
      roomPrefix: (num) => `Room ${num}`,
      floorLabel: (fl) => `Floor ${fl}`,
      roomMeta: (cap, fl) => `Capacity: ${cap} guests • Floor ${fl}`,
      filterSummary: (d1, d2, nights, cnt) => `${d1} → ${d2} (${nights} night(s)) • ${cnt} available rooms`,
      reviewsCount: (cnt) => `Based on ${cnt} verified reviews`,
      roomTitles: {
        "Shinam Standart": "Cozy Standard",
        "Ikki kishilik Standart": "Twin / Double Standard",
        "Komfort Standart Plus": "Comfort Standard Plus",
        "Panorama Luxe": "Panorama Luxe",
        "Biznes Luxe": "Business Luxe",
        "Yorug‘ Studio Standart": "Bright Studio Standard",
        "Royal Jakuzi Luxe": "Royal Jacuzzi Luxe",
        "Registon View Luxe": "Registan View Luxe",
        "Gold Executive Luxe": "Gold Executive Luxe",
        "Oilaviy Suite": "Family Suite",
        "Katta Oilaviy Apartament": "Grand Family Apartment",
        "Silk Road Prezident Suite": "Silk Road Presidential Suite"
      },
      amenities: {
        "Wi-Fi": "Wi-Fi",
        "Konditsioner": "Air Conditioning",
        "Smart TV": "Smart TV",
        "Nonushta": "Breakfast",
        "Ish stoli": "Work Desk",
        "Balkon": "Balcony",
        "Mini-bar": "Mini-bar",
        "Jakuzi": "Jacuzzi",
        "2 ta yotoqxona": "2 Bedrooms"
      },
      landmarks: [
        ["🕌 Registan Square", "~4 min by taxi • ~18 min walk"],
        ["🏛️ Gur-e-Amir Mausoleum", "~3 min by taxi • ~14 min walk"],
        ["🛍️ Bibi-Khanym & Siab Bazaar", "~6 min by taxi"],
        ["✈️ Samarkand International Airport (SKD)", "~12 min by taxi (Transfer available)"],
        ["🚆 Samarkand Railway Station", "~10 min by taxi"]
      ]
    }
  };

  let currentLang = localStorage.getItem("hotel_lang") || "uz";
  let isTranslatingDOM = false;

  function getRoomRatingStats(roomId) {
    const matched = reviews.filter((r) => r.roomId === roomId);
    if (matched.length === 0) return { avg: "4.9", count: 0 };
    const sum = matched.reduce((acc, r) => acc + Number(r.rating || 5), 0);
    return { avg: (sum / matched.length).toFixed(1), count: matched.length };
  }

  // Barcha dinamik xona kartochkalari, qulayliklar va qavatlar xaritasini tarjima qilish
  function translateDynamicUI() {
    if (isTranslatingDOM) return;
    isTranslatingDOM = true;

    try {
      const t = TRANSLATIONS[currentLang] || TRANSLATIONS.uz;

      // 1. Filter status yozuvi
      const filterStatusEl = document.getElementById("filter-status");
      if (filterStatusEl) {
        if (!filterStatusEl.dataset.origText && filterStatusEl.textContent.includes("→")) {
          filterStatusEl.dataset.origText = filterStatusEl.textContent;
        }
        const origStatus = filterStatusEl.dataset.origText || filterStatusEl.textContent;
        const m = origStatus.match(/(\d{4}-\d{2}-\d{2})\s*→\s*(\d{4}-\d{2}-\d{2})\s*\((\d+)\s*kecha\)\s*•\s*(\d+)/);
        if (m) {
          filterStatusEl.textContent = t.filterSummary(m[1], m[2], m[3], m[4]);
        }
      }

      // 2. Xona kartochkalari
      const roomsContainer = document.getElementById("rooms-container");
      if (roomsContainer) {
        roomsContainer.querySelectorAll(".room-card").forEach((card) => {
          const bookBtn = card.querySelector(".open-book-btn");
          if (!bookBtn) return;
          const roomId = bookBtn.dataset.roomId;
          bookBtn.textContent = t.bookNow;

          const priceSpan = card.querySelector(".price span");
          if (priceSpan) priceSpan.textContent = t.perNight;

          // Xona sarlavhasi: "101-xona — Shinam Standart"
          const h3 = card.querySelector("h3");
          if (h3) {
            if (!h3.dataset.origText) h3.dataset.origText = h3.textContent.trim();
            const titleMatch = h3.dataset.origText.match(/^(\d+)-xona\s*[—-]\s*(.+)$/);
            if (titleMatch) {
              const num = titleMatch[1];
              const uzTitle = titleMatch[2].trim();
              const trTitle = t.roomTitles[uzTitle] || uzTitle;
              h3.textContent = `${t.roomPrefix(num)} — ${trTitle}`;
            }
          }

          // Sig'im va qavat: "Sig‘imi: 2 kishi • 1-qavat"
          const metaEl = card.querySelector(".room-meta");
          if (metaEl) {
            if (!metaEl.dataset.origText) metaEl.dataset.origText = metaEl.textContent.trim();
            const metaMatch = metaEl.dataset.origText.match(/(\d+)\s*kishi\s*•\s*(\d+)-qavat/);
            if (metaMatch) {
              metaEl.textContent = t.roomMeta(metaMatch[1], metaMatch[2]);
            }
          }

          // Reyting nishoni
          const stats = getRoomRatingStats(roomId);
          let pill = card.querySelector(".room-rating-pill");
          if (!pill) {
            pill = document.createElement("div");
            pill.className = "room-rating-pill";
            if (metaEl) metaEl.insertAdjacentElement("afterend", pill);
          }
          if (stats.count > 0) {
            const rwWord =
              currentLang === "ru"
                ? stats.count === 1
                  ? "отзыв"
                  : "отзыва"
                : currentLang === "en"
                ? stats.count === 1
                  ? "review"
                  : "reviews"
                : "sharh";
            pill.textContent = `★ ${stats.avg} (${stats.count} ${rwWord})`;
          } else {
            pill.textContent = `★ ${stats.avg} • ${t.topChoice}`;
          }

          // Qulayliklar (Konditsioner, Nonushta, Ish stoli...)
          card.querySelectorAll(".amenities li").forEach((li) => {
            if (!li.dataset.origText) li.dataset.origText = li.textContent.trim();
            const origAm = li.dataset.origText;
            li.textContent = t.amenities[origAm] || origAm;
          });
        });
      }

      // 3. Interaktiv qavatlar xaritasi (Shaxmatka)
      const floorContainer = document.getElementById("floor-map-container");
      if (floorContainer) {
        floorContainer.querySelectorAll(".floor-label").forEach((lbl) => {
          if (!lbl.dataset.origText) lbl.dataset.origText = lbl.textContent.trim();
          const fm = lbl.dataset.origText.match(/^(\d+)-qavat$/);
          if (fm) lbl.textContent = t.floorLabel(fm[1]);
        });

        floorContainer.querySelectorAll(".room-tile").forEach((tile) => {
          const strongEl = tile.querySelector("strong");
          if (strongEl) {
            if (!strongEl.dataset.origText) strongEl.dataset.origText = strongEl.textContent.trim();
            const sm = strongEl.dataset.origText.match(/^(\d+)-xona\s*\((.+)\)$/);
            if (sm) strongEl.textContent = `${t.roomPrefix(sm[1])} (${sm[2]})`;
          }

          const spanEl = tile.querySelector("span");
          if (spanEl) {
            if (!spanEl.dataset.origText) spanEl.dataset.origText = spanEl.textContent.trim();
            const origState = spanEl.dataset.origText;
            if (origState.startsWith("Bo‘sh • ")) {
              spanEl.textContent = origState.replace("Bo‘sh", t.free);
            } else if (origState === "Band qilingan") {
              spanEl.textContent = t.bookedLong;
            } else if (origState === "Tozalanmoqda") {
              spanEl.textContent = t.cleaning;
            } else if (origState === "Ta’mirda") {
              spanEl.textContent = t.maintenance;
            }
          }
        });
      }
    } finally {
      isTranslatingDOM = false;
    }
  }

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
      legendSpans[2].innerHTML = `<i class="dot dot-clean"></i> ${t.cleanLegend}`;
    }

    setText('#amenity-chips .chip[data-amenity="all"]', t.chipAll);
    setText('#amenity-chips .chip[data-amenity="Nonushta"]', t.chipBreakfast);
    setText('#amenity-chips .chip[data-amenity="Balkon"]', t.chipBalcony);
    setText('#amenity-chips .chip[data-amenity="Jakuzi"]', t.chipJacuzzi);

    setText("#reviews-heading", t.reviewsTitle);
    setText("#open-review-modal-btn", t.leaveReview);
    const ruleEl = document.querySelector(".reviews-summary-bar > p");
    if (ruleEl) ruleEl.textContent = t.verifiedRule;

    setText("#location-heading", t.locationTitle);
    setText("#location-sub", t.locationSub);
    setText("#open-gmaps-link", t.openMaps);

    // Diqqatga sazovor joylar tarjimasi
    const landmarkItems = document.querySelectorAll(".landmarks-list .landmark-item");
    landmarkItems.forEach((item, idx) => {
      if (t.landmarks[idx]) {
        const st = item.querySelector("strong");
        const sp = item.querySelector("span");
        if (st) st.textContent = t.landmarks[idx][0];
        if (sp) sp.textContent = t.landmarks[idx][1];
      }
    });

    const aiLauncherSpan = document.querySelector("#ai-chat-launcher span:last-child");
    if (aiLauncherSpan) aiLauncherSpan.textContent = t.aiBtn;

    // Filtr statusi qayta yozilishi uchun asl matnni yangilash
    if (typeof filterRooms === "function") {
      const fStatus = document.getElementById("filter-status");
      if (fStatus) delete fStatus.dataset.origText;
      filterRooms();
    }

    translateDynamicUI();
    renderReviewsSection();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Xonalar yoki qavatlar qayta chizilganda avtomatik tarjima qilish
  ["rooms-container", "floor-map-container"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      const obs = new MutationObserver(() => translateDynamicUI());
      obs.observe(el, { childList: true });
    }
  });

  // =========================================================
  // B. TASDIQLANGAN MEHMONLAR SHARHLARI VA MODAL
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
    if (countEl) countEl.textContent = t.reviewsCount(totalCount);

    grid.innerHTML = reviews
      .slice()
      .reverse()
      .map((rv) => {
        const stars = "★".repeat(Number(rv.rating || 5)) + "☆".repeat(5 - Number(rv.rating || 5));
        const trRoomTitle = t.roomTitles[rv.roomTitle] || rv.roomTitle || "";
        return `
          <article class="review-card">
            <div>
              <div class="review-top">
                <div>
                  <strong>${rv.guestName}</strong><br>
                  <span class="verified-guest-badge">${t.verifiedBadge}</span>
                </div>
                <span class="review-room-tag">${t.roomPrefix(rv.roomNumber)}</span>
              </div>
              <div class="stars-gold" style="margin: 8px 0;">${stars}</div>
              <p class="review-comment">«${rv.comment}»</p>
            </div>
            <div class="review-date">${trRoomTitle} • ${rv.createdAt || ""}</div>
          </article>
        `;
      })
      .join("");
  }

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
      translateDynamicUI();
      alert("Rahmat! Sizning tasdiqlangan sharhingiz muvaffaqiyatli qo‘shildi.");
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      applyLanguage(currentLang);
    }, 50);
  });
})();
