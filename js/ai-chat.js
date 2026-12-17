// Silk Road Hotel — 3 tilli (UZ/RU/EN) AI Konsyerj (Muqobil xona tavsiyasi + Gemini API)
(function initHotelAIChat() {
  const AI_I18N = {
    uz: {
      launcher: "AI Yordamchi",
      title: "Silk Road AI Konsyerj",
      modeLocal: "● Onlayn • Mehmonxona yordamchisi",
      modeGemini: "● Gemini AI ulangan",
      settingsLabel: "Google Gemini API kaliti (ixtiyoriy):",
      settingsPh: "API kalitni kiriting...",
      saveBtn: "Saqlash",
      savedMsg: "Gemini API kaliti saqlandi! Endi erkin savollarga ham AI javob beradi.",
      clearedMsg: "API kalit o‘chirildi. Ichki mehmonxona AI yordamchisi faol.",
      welcome:
        "Assalomu alaykum! Men <strong>Silk Road Hotel</strong> AI yordamchisiman.<br><br>" +
        "Mendan <strong>bo‘sh xonalar, narxlar, promokodlar, qo‘shimcha xizmatlar</strong> yoki o‘z <strong>Bron ID</strong> raqamingiz holati haqida so‘rashingiz mumkin.",
      inputPh: "Savolingizni yozing...",
      typing: "<em>Yozmoqda...</em>",
      bookChip: (n) => `${n}-xonani bron qilish`,
      currency: "so‘m",
      chips: [
        ["Bo‘sh xonalar", "Hozir qaysi xonalar bo‘sh?"],
        ["Eng arzon narx", "Eng arzon xona narxi qancha?"],
        ["Promokodlar", "Qanday promokodlar bor?"],
        ["Luxe xonalar", "Luxe xonalar haqida ma'lumot"],
        ["Check-in vaqti", "Kirish va chiqish soatlari nechida?"]
      ],
      langPromptName: "o'zbek tilida"
    },
    ru: {
      launcher: "AI Помощник",
      title: "Silk Road AI Консьерж",
      modeLocal: "● Онлайн • Помощник отеля",
      modeGemini: "● Gemini AI подключён",
      settingsLabel: "API-ключ Google Gemini (необязательно):",
      settingsPh: "Введите API-ключ...",
      saveBtn: "Сохранить",
      savedMsg: "API-ключ Gemini сохранён! Теперь ИИ отвечает на любые вопросы.",
      clearedMsg: "Ключ удалён. Активен встроенный помощник отеля.",
      welcome:
        "Здравствуйте! Я AI-консьерж <strong>Silk Road Hotel</strong>.<br><br>" +
        "Спросите меня о <strong>свободных номерах, ценах, промокодах, доп. услугах</strong> или проверьте статус по <strong>ID брони</strong>.",
      inputPh: "Напишите ваш вопрос...",
      typing: "<em>Печатает...</em>",
      bookChip: (n) => `Забронировать №${n}`,
      currency: "сум",
      chips: [
        ["Свободные номера", "Какие номера сейчас свободны?"],
        ["Минимальная цена", "Какая самая низкая цена?"],
        ["Промокоды", "Какие промокоды есть?"],
        ["Номера Люкс", "Расскажите о номерах Люкс"],
        ["Время заезда", "Во сколько заезд и выезд?"]
      ],
      langPromptName: "на русском языке"
    },
    en: {
      launcher: "AI Assistant",
      title: "Silk Road AI Concierge",
      modeLocal: "● Online • Hotel Assistant",
      modeGemini: "● Gemini AI Connected",
      settingsLabel: "Google Gemini API Key (optional):",
      settingsPh: "Enter API key...",
      saveBtn: "Save",
      savedMsg: "Gemini API key saved! AI now answers open-ended questions too.",
      clearedMsg: "API key removed. Built-in hotel assistant is active.",
      welcome:
        "Hello! I am the <strong>Silk Road Hotel</strong> AI Concierge.<br><br>" +
        "Ask me about <strong>available rooms, prices, promo codes, extra services</strong>, or check your <strong>Booking ID</strong> status.",
      inputPh: "Type your question...",
      typing: "<em>Typing...</em>",
      bookChip: (n) => `Book Room ${n}`,
      currency: "UZS",
      chips: [
        ["Available rooms", "Which rooms are available now?"],
        ["Cheapest price", "What is the cheapest room price?"],
        ["Promo codes", "What promo codes do you have?"],
        ["Luxe rooms", "Tell me about Luxe rooms"],
        ["Check-in hours", "What are check-in and check-out times?"]
      ],
      langPromptName: "in English"
    }
  };

  function getLang() {
    const l = localStorage.getItem("hotel_lang") || "uz";
    return AI_I18N[l] ? l : "uz";
  }

  const widgetHTML = `
    <button type="button" id="ai-chat-launcher" class="ai-chat-launcher" title="AI">
      <span class="ai-online-dot"></span>
      <span id="ai-launcher-text">AI Yordamchi</span>
    </button>

    <div id="ai-chat-window" class="ai-chat-window hidden">
      <div class="ai-chat-header">
        <div class="ai-header-info">
          <h3 id="ai-header-title">Silk Road AI Konsyerj</h3>
          <span id="ai-mode-label">● Onlayn • Mehmonxona yordamchisi</span>
        </div>
        <div class="ai-header-actions">
          <button type="button" id="ai-settings-toggle" class="ai-icon-btn" title="Gemini API">⚙️</button>
          <button type="button" id="ai-chat-close" class="ai-icon-btn" title="Close">&times;</button>
        </div>
      </div>

      <div id="ai-settings-bar" class="ai-settings-bar hidden">
        <div><strong id="ai-settings-label">Google Gemini API kaliti (ixtiyoriy):</strong></div>
        <div class="ai-settings-row">
          <input type="password" id="ai-api-key-input" placeholder="API kalitni kiriting...">
          <button type="button" id="ai-save-key-btn" class="btn-primary" style="padding:5px 10px; font-size:0.78rem;">Saqlash</button>
        </div>
      </div>

      <div id="ai-chat-messages" class="ai-chat-messages">
        <div class="ai-msg ai-msg-bot" id="ai-welcome-msg"></div>
      </div>

      <div class="ai-quick-prompts" id="ai-quick-prompts"></div>

      <form id="ai-chat-form" class="ai-chat-form">
        <input type="text" id="ai-chat-input" placeholder="Savolingizni yozing..." autocomplete="off" required>
        <button type="submit" class="ai-send-btn" title="Send">➤</button>
      </form>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", widgetHTML);

  const launcher = document.getElementById("ai-chat-launcher");
  const chatWindow = document.getElementById("ai-chat-window");
  const closeBtn = document.getElementById("ai-chat-close");
  const settingsToggle = document.getElementById("ai-settings-toggle");
  const settingsBar = document.getElementById("ai-settings-bar");
  const apiKeyInput = document.getElementById("ai-api-key-input");
  const saveKeyBtn = document.getElementById("ai-save-key-btn");
  const modeLabel = document.getElementById("ai-mode-label");
  const messagesBox = document.getElementById("ai-chat-messages");
  const chatForm = document.getElementById("ai-chat-form");
  const chatInput = document.getElementById("ai-chat-input");
  const quickPromptsBox = document.getElementById("ai-quick-prompts");

  const savedKey = localStorage.getItem("hotel_gemini_api_key") || "";
  if (savedKey) apiKeyInput.value = savedKey;

  function applyAIChatLanguage() {
    const t = AI_I18N[getLang()];
    const hasKey = Boolean(localStorage.getItem("hotel_gemini_api_key"));
    document.getElementById("ai-launcher-text").textContent = t.launcher;
    document.getElementById("ai-header-title").textContent = t.title;
    modeLabel.textContent = hasKey ? t.modeGemini : t.modeLocal;
    document.getElementById("ai-settings-label").textContent = t.settingsLabel;
    apiKeyInput.placeholder = t.settingsPh;
    saveKeyBtn.textContent = t.saveBtn;
    chatInput.placeholder = t.inputPh;

    const welcomeEl = document.getElementById("ai-welcome-msg");
    if (welcomeEl) welcomeEl.innerHTML = t.welcome;

    quickPromptsBox.innerHTML = t.chips
      .map(
        ([label, question]) =>
          `<button type="button" class="ai-prompt-chip" data-q="${escapeHTML(question)}">${escapeHTML(label)}</button>`
      )
      .join("");

    quickPromptsBox.querySelectorAll(".ai-prompt-chip").forEach((chip) => {
      chip.addEventListener("click", () => handleUserMessage(chip.dataset.q));
    });
  }

  function escapeHTML(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function appendMessage(htmlContent, sender = "bot", actionRooms = []) {
    const t = AI_I18N[getLang()];
    const msgDiv = document.createElement("div");
    msgDiv.className = `ai-msg ${sender === "user" ? "ai-msg-user" : "ai-msg-bot"}`;
    msgDiv.innerHTML = htmlContent;

    if (actionRooms.length > 0 && typeof openBookingModal === "function") {
      const chipsWrap = document.createElement("div");
      chipsWrap.className = "ai-book-chips";
      actionRooms.forEach((r) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ai-inline-book-btn";
        btn.textContent = t.bookChip(r.number);
        btn.addEventListener("click", () => openBookingModal(r.id));
        chipsWrap.appendChild(btn);
      });
      msgDiv.appendChild(chipsWrap);
    }

    messagesBox.appendChild(msgDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return msgDiv;
  }

  launcher.addEventListener("click", () => {
    chatWindow.classList.toggle("hidden");
    if (!chatWindow.classList.contains("hidden")) chatInput.focus();
  });

  closeBtn.addEventListener("click", () => chatWindow.classList.add("hidden"));
  settingsToggle.addEventListener("click", () => settingsBar.classList.toggle("hidden"));

  saveKeyBtn.addEventListener("click", () => {
    const t = AI_I18N[getLang()];
    const val = apiKeyInput.value.trim();
    localStorage.setItem("hotel_gemini_api_key", val);
    settingsBar.classList.add("hidden");
    modeLabel.textContent = val ? t.modeGemini : t.modeLocal;
    appendMessage(val ? t.savedMsg : t.clearedMsg, "bot");
  });

  function generateLocalHotelReply(question) {
    const lang = getLang();
    const t = AI_I18N[lang];
    const q = question.toLowerCase().trim();
    const checkIn = typeof checkInInput !== "undefined" && checkInInput ? checkInInput.value : "";
    const checkOut = typeof checkOutInput !== "undefined" && checkOutInput ? checkOutInput.value : "";
    const allRooms = typeof rooms !== "undefined" ? rooms : [];
    const allBookings = typeof bookings !== "undefined" ? bookings : [];
    const priceFn =
      typeof formatMoney === "function"
        ? (v) => formatMoney(v).replace("so‘m", t.currency)
        : (v) => `${v} ${t.currency}`;

    const freeRooms = allRooms.filter(
      (r) =>
        r.status === "active" &&
        (typeof isRoomAvailable === "function" ? isRoomAvailable(r.id, checkIn, checkOut) : true)
    );

    // 1. Bron ID bo'yicha tekshirish
    const idMatch = q.match(/bk-\d+/i);
    if (idMatch) {
      const searchId = idMatch[0].toUpperCase();
      const bk = allBookings.find((b) => b.id.toUpperCase() === searchId);
      if (bk) {
        const statusMap = {
          uz: { c: "Bekor qilingan ❌", i: "Mehmon joylashgan 🟢", ok: "Tasdiqlangan ✅" },
          ru: { c: "Отменена ❌", i: "Гость заселён 🟢", ok: "Подтверждена ✅" },
          en: { c: "Cancelled ❌", i: "Checked In 🟢", ok: "Confirmed ✅" }
        };
        const st =
          bk.status === "cancelled"
            ? statusMap[lang].c
            : bk.status === "checked_in"
            ? statusMap[lang].i
            : statusMap[lang].ok;
        if (lang === "ru") {
          return {
            text: `Бронь <strong>${bk.id}</strong>:<br>• <strong>Гость:</strong> ${escapeHTML(bk.guestName)}<br>• <strong>Номер:</strong> №${bk.roomNumber} (${bk.roomTitle || ""})<br>• <strong>Даты:</strong> ${bk.checkIn} → ${bk.checkOut}<br>• <strong>Сумма:</strong> ${priceFn(bk.totalPrice)}<br>• <strong>Статус:</strong> ${st}`
          };
        }
        if (lang === "en") {
          return {
            text: `Booking <strong>${bk.id}</strong>:<br>• <strong>Guest:</strong> ${escapeHTML(bk.guestName)}<br>• <strong>Room:</strong> #${bk.roomNumber} (${bk.roomTitle || ""})<br>• <strong>Dates:</strong> ${bk.checkIn} → ${bk.checkOut}<br>• <strong>Total:</strong> ${priceFn(bk.totalPrice)}<br>• <strong>Status:</strong> ${st}`
          };
        }
        return {
          text: `<strong>${bk.id}</strong> bron ma’lumotlari:<br>• <strong>Mehmon:</strong> ${escapeHTML(bk.guestName)}<br>• <strong>Xona:</strong> ${bk.roomNumber}-xona (${bk.roomTitle || ""})<br>• <strong>Sanalar:</strong> ${bk.checkIn} → ${bk.checkOut}<br>• <strong>Summa:</strong> ${priceFn(bk.totalPrice)}<br>• <strong>Holati:</strong> ${st}`
        };
      }
      return {
        text:
          lang === "ru"
            ? `Бронь <strong>${searchId}</strong> не найдена.`
            : lang === "en"
            ? `Booking <strong>${searchId}</strong> was not found.`
            : `<strong>${searchId}</strong> raqamli bron topilmadi.`
      };
    }

    // 2. Salomlashish
    if (/^(salom|assalom|hello|hi|hey|привет|здравствуй|добрый|qalay|yordam)/.test(q)) {
      if (lang === "ru") {
        return { text: `Здравствуйте! Чем могу помочь?<br>На <strong>${checkIn} → ${checkOut}</strong> сейчас доступно <strong>${freeRooms.length} своб. номеров</strong>.` };
      }
      if (lang === "en") {
        return { text: `Hello! How can I assist you?<br>There are <strong>${freeRooms.length} available rooms</strong> for <strong>${checkIn} → ${checkOut}</strong>.` };
      }
      return { text: `Va alaykum assalom! Sizga qanday yordam bera olaman?<br>Hozirda <strong>${checkIn} → ${checkOut}</strong> sanalari uchun <strong>${freeRooms.length} ta bo‘sh xona</strong> mavjud.` };
    }

    // 3. Promokodlar
    if (/(promo|chegirma|skidka|aksiya|промо|скидк|акци|discount|coupon)/.test(q)) {
      if (lang === "ru") {
        return { text: `Действующие промокоды:<br>• <code>SILK10</code> — <strong>скидка 10%</strong><br>• <code>STUDENT15</code> — <strong>скидка 15%</strong> (для студентов)<br>• <code>VIP20</code> — <strong>скидка 20%</strong>` };
      }
      if (lang === "en") {
        return { text: `Active promo codes:<br>• <code>SILK10</code> — <strong>10% off</strong><br>• <code>STUDENT15</code> — <strong>15% off</strong> (students)<br>• <code>VIP20</code> — <strong>20% off</strong>` };
      }
      return { text: `Amaldagi promokodlar:<br>• <code>SILK10</code> — <strong>10% chegirma</strong><br>• <code>STUDENT15</code> — <strong>15% chegirma</strong> (talabalar uchun)<br>• <code>VIP20</code> — <strong>20% chegirma</strong>` };
    }

    // 4. Narxlar
    if (/(arzon|qimmat|narx|qancha|цен|дешев|дорог|стоим|price|cheap|cost|expens)/.test(q)) {
      if (freeRooms.length === 0) {
        return {
          text:
            lang === "ru"
              ? "На выбранные даты свободных номеров не осталось."
              : lang === "en"
              ? "No rooms are available for the selected dates."
              : "Tanlangan sanalarda bo‘sh xonalar qolmagan."
        };
      }
      const sorted = [...freeRooms].sort((a, b) => a.price - b.price);
      const cheapest = sorted[0];
      const expensive = sorted[sorted.length - 1];
      if (lang === "ru") {
        return {
          text: `Цены за 1 ночь:<br>• <strong>Самый выгодный:</strong> №${cheapest.number} (${cheapest.title}) — <strong>${priceFn(cheapest.price)}</strong><br>• <strong>Самый роскошный:</strong> №${expensive.number} (${expensive.title}) — <strong>${priceFn(expensive.price)}</strong>`,
          rooms: [cheapest]
        };
      }
      if (lang === "en") {
        return {
          text: `Rates per night:<br>• <strong>Most affordable:</strong> #${cheapest.number} (${cheapest.title}) — <strong>${priceFn(cheapest.price)}</strong><br>• <strong>Most luxurious:</strong> #${expensive.number} (${expensive.title}) — <strong>${priceFn(expensive.price)}</strong>`,
          rooms: [cheapest]
        };
      }
      return {
        text: `Tanlangan sanalardagi narxlar (1 kecha):<br>• <strong>Eng hamyonbop:</strong> ${cheapest.number}-xona (${cheapest.title}) — <strong>${priceFn(cheapest.price)}</strong><br>• <strong>Eng hashamatli:</strong> ${expensive.number}-xona (${expensive.title}) — <strong>${priceFn(expensive.price)}</strong>`,
        rooms: [cheapest]
      };
    }

    // 5. Toifalar bo'yicha (muqobil variant tavsiyasi bilan)
    if (/(luxe|lyuks|люкс|standart|стандарт|standard|family|oilaviy|семейн|семья)/.test(q)) {
      let targetType = "Standart";
      if (/(luxe|lyuks|люкс)/.test(q)) targetType = "Luxe";
      if (/(family|oilaviy|семейн|семья)/.test(q)) targetType = "Family";

      const matched = freeRooms.filter((r) => r.type === targetType);
      if (matched.length === 0) {
        const alternatives = [...freeRooms].sort((a, b) => b.capacity - a.capacity).slice(0, 2);
        if (alternatives.length > 0) {
          const altText = alternatives
            .map((r) => `• <strong>#${r.number}</strong> (${r.title}, ${r.capacity}) — ${priceFn(r.price)}`)
            .join("<br>");
          return {
            text:
              lang === "ru"
                ? `Свободных номеров категории <strong>${targetType}</strong> сейчас нет.<br><br>Могу предложить отличную альтернативу:<br>${altText}`
                : lang === "en"
                ? `No <strong>${targetType}</strong> rooms are free for these dates.<br><br>Great alternatives available:<br>${altText}`
                : `Hozircha tanlangan sanalarda bo‘sh <strong>${targetType}</strong> xona band.<br><br>Muqobil variant sifatida quyidagi bo‘sh xonalarni tavsiya qilaman:<br>${altText}`,
            rooms: alternatives
          };
        }
        return {
          text:
            lang === "ru"
              ? `Свободных номеров <strong>${targetType}</strong> сейчас нет.`
              : lang === "en"
              ? `No free <strong>${targetType}</strong> rooms are available right now.`
              : `Hozircha tanlangan sanalarda bo‘sh <strong>${targetType}</strong> xona mavjud emas.`
        };
      }

      const list = matched
        .map((r) => `• <strong>#${r.number}</strong> (${r.title}) — ${priceFn(r.price)}`)
        .join("<br>");
      return {
        text:
          lang === "ru"
            ? `Свободные номера категории <strong>${targetType}</strong>:<br>${list}`
            : lang === "en"
            ? `Available <strong>${targetType}</strong> rooms:<br>${list}`
            : `Bo‘sh <strong>${targetType}</strong> toifadagi xonalar:<br>${list}`,
        rooms: matched.slice(0, 2)
      };
    }

    // 6. Bo'sh xonalar
    if (/(bo'sh|bosh|mavjud|xona|свобод|номер|доступ|avail|free|room)/.test(q)) {
      if (freeRooms.length === 0) {
        return {
          text:
            lang === "ru"
              ? "К сожалению, на выбранные даты все номера заняты."
              : lang === "en"
              ? "Sorry, all rooms are booked for the selected dates."
              : "Afsuski, tanlangan sanalarda barcha xonalar band."
        };
      }
      const list = freeRooms
        .map((r) => `• <strong>#${r.number}</strong> (${r.type}) — ${priceFn(r.price)}`)
        .join("<br>");
      return {
        text:
          lang === "ru"
            ? `Свободные номера на <strong>${checkIn} → ${checkOut}</strong> (${freeRooms.length}):<br>${list}`
            : lang === "en"
            ? `Available rooms for <strong>${checkIn} → ${checkOut}</strong> (${freeRooms.length}):<br>${list}`
            : `<strong>${checkIn} → ${checkOut}</strong> sanalari uchun bo‘sh xonalar (${freeRooms.length} ta):<br>${list}`,
        rooms: freeRooms.slice(0, 3)
      };
    }

    // 7. Qulayliklar
    if (/(nonushta|jakuzi|balkon|xizmat|aeroport|wifi|wi-fi|завтрак|джакузи|балкон|услуг|аэропорт|breakfast|jacuzzi|balcony|service|airport)/.test(q)) {
      const breakfastRooms = freeRooms.filter((r) =>
        (r.amenities || []).some((a) => a.toLowerCase().includes("nonushta"))
      );
      if (lang === "ru") {
        return {
          text: `Во всех номерах бесплатный <strong>Wi-Fi</strong>. Свободных номеров с завтраком: <strong>${breakfastRooms.length}</strong>.<br><br>Доп. услуги: трансфер из аэропорта (+120 000 сум), доп. кровать (+100 000 сум), ужин (+85 000 сум).`,
          rooms: breakfastRooms.slice(0, 2)
        };
      }
      if (lang === "en") {
        return {
          text: `Free <strong>Wi-Fi</strong> is included in all rooms. Free rooms with breakfast: <strong>${breakfastRooms.length}</strong>.<br><br>Add-ons: airport pickup (+120 000 UZS), extra bed (+100 000 UZS), dinner set (+85 000 UZS).`,
          rooms: breakfastRooms.slice(0, 2)
        };
      }
      return {
        text: `Barcha xonalarda bepul <strong>Wi-Fi</strong> bor. Nonushtali bo‘sh xonalar: <strong>${breakfastRooms.length} ta</strong>.<br><br>Qo‘shimcha xizmatlar: aeroportdan kutib olish (+120 000 so‘m), qo‘shimcha karavot (+100 000 so‘m), kechki ovqat (+85 000 so‘m).`,
        rooms: breakfastRooms.slice(0, 2)
      };
    }

    // 8. Check-in / Check-out
    if (/(soat|vaqt|check|kirish|chiqish|заезд|выезд|время|час|hour|time)/.test(q)) {
      if (lang === "ru") {
        return { text: `Правила <strong>Silk Road Hotel</strong>:<br>• <strong>Заезд (Check-in):</strong> с 14:00<br>• <strong>Выезд (Check-out):</strong> до 12:00<br>• <strong>Ресепшн:</strong> круглосуточно 24/7` };
      }
      if (lang === "en") {
        return { text: `<strong>Silk Road Hotel</strong> schedule:<br>• <strong>Check-in:</strong> from 14:00<br>• <strong>Check-out:</strong> until 12:00<br>• <strong>Front desk:</strong> 24/7` };
      }
      return { text: `<strong>Silk Road Hotel</strong> tartibi:<br>• <strong>Kirish (Check-in):</strong> soat 14:00 dan<br>• <strong>Chiqish (Check-out):</strong> soat 12:00 gacha<br>• <strong>Resepshn:</strong> 24/7 tunu-kun ishlaydi` };
    }

    if (lang === "ru") {
      return {
        text: `Сейчас свободно <strong>${freeRooms.length} номеров</strong>. Вы можете спросить:<br>• <em>«Какие номера свободны?»</em><br>• <em>«Какая самая низкая цена?»</em><br>• <em>«Есть ли промокоды?»</em> или ID брони (<code>BK-...</code>).`
      };
    }
    if (lang === "en") {
      return {
        text: `Currently <strong>${freeRooms.length} rooms</strong> are free. Try asking:<br>• <em>"Which rooms are available?"</em><br>• <em>"What is the cheapest price?"</em><br>• <em>"Any promo codes?"</em> or your Booking ID (<code>BK-...</code>).`
      };
    }
    return {
      text: `Hozirda <strong>${freeRooms.length} ta bo‘sh xonamiz</strong> bor. Quyidagilardan birini so‘rashingiz mumkin:<br>• <em>«Qaysi xonalar bo‘sh?»</em><br>• <em>«Eng arzon narx qancha?»</em><br>• <em>«Promokod bormi?»</em> yoki bron ID raqamingiz (<code>BK-...</code>).`
    };
  }

  async function askGeminiAPI(userPrompt, apiKey) {
    const t = AI_I18N[getLang()];
    const allRooms = typeof rooms !== "undefined" ? rooms : [];
    const systemContext =
      `You are the polite AI concierge of "Silk Road Hotel" in Samarkand. Respond strictly ${t.langPromptName}. ` +
      `Be concise, helpful, and accurate. Rooms: ${JSON.stringify(
        allRooms.map((r) => ({
          xona: r.number,
          nomi: r.title,
          toifa: r.type,
          sigimi: r.capacity,
          narxi_uzs: r.price,
          holati: r.status,
          qulayliklar: r.amenities
        }))
      )}. Promo codes: SILK10 (10%), STUDENT15 (15%), VIP20 (20%). Check-in 14:00, Check-out 12:00. Guest question: ${userPrompt}`;

    const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
    for (const model of models) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: systemContext }] }]
          })
        }
      );
      if (res.ok) {
        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) return escapeHTML(rawText).replace(/\n/g, "<br>");
      }
    }
    throw new Error("Gemini API ulanmadi");
  }

  async function handleUserMessage(text) {
    if (!text.trim()) return;
    const t = AI_I18N[getLang()];
    appendMessage(escapeHTML(text), "user");

    const typingBubble = appendMessage(t.typing, "bot");
    const apiKey = localStorage.getItem("hotel_gemini_api_key") || "";

    try {
      if (apiKey) {
        const aiText = await askGeminiAPI(text, apiKey);
        typingBubble.innerHTML = aiText;
      } else {
        await new Promise((r) => setTimeout(r, 280));
        const localReply = generateLocalHotelReply(text);
        typingBubble.remove();
        appendMessage(localReply.text, "bot", localReply.rooms || []);
      }
    } catch (err) {
      const fallback = generateLocalHotelReply(text);
      typingBubble.remove();
      appendMessage(fallback.text, "bot", fallback.rooms || []);
    }
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = chatInput.value;
    chatInput.value = "";
    handleUserMessage(q);
  });

  window.addEventListener("silk:langchange", applyAIChatLanguage);
  applyAIChatLanguage();
})();
