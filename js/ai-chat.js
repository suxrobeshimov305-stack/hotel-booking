// Silk Road Hotel — AI Konsyerj Yordamchi
(function initHotelAIChat() {
  // Chat interfeysini sahifaga avtomatik joylashtirish
  const widgetHTML = `
    <button type="button" id="ai-chat-launcher" class="ai-chat-launcher" title="AI Yordamchi bilan suhbat">
      <span class="ai-online-dot"></span>
      <span>AI Yordamchi</span>
    </button>

    <div id="ai-chat-window" class="ai-chat-window hidden">
      <div class="ai-chat-header">
        <div class="ai-header-info">
          <h3>Silk Road AI Konsyerj</h3>
          <span id="ai-mode-label">● Onlayn • Mehmonxona yordamchisi</span>
        </div>
        <div class="ai-header-actions">
          <button type="button" id="ai-settings-toggle" class="ai-icon-btn" title="Gemini API kalitini ulash">⚙️</button>
          <button type="button" id="ai-chat-close" class="ai-icon-btn" title="Yopish">&times;</button>
        </div>
      </div>

      <div id="ai-settings-bar" class="ai-settings-bar hidden">
        <div><strong>Google Gemini API kaliti (ixtiyoriy):</strong></div>
        <div class="ai-settings-row">
          <input type="password" id="ai-api-key-input" placeholder="AIzaSy... (bo'sh qolsa ichki AI ishlaydi)">
          <button type="button" id="ai-save-key-btn" class="btn-primary" style="padding:5px 10px; font-size:0.78rem;">Saqlash</button>
        </div>
      </div>

      <div id="ai-chat-messages" class="ai-chat-messages">
        <div class="ai-msg ai-msg-bot">
          Assalomu alaykum! Men <strong>Silk Road Hotel</strong> AI yordamchisiman.<br><br>
          Mendan <strong>bo‘sh xonalar, narxlar, promokodlar, qo‘shimcha xizmatlar</strong> yoki o‘z <strong>Bron ID</strong> raqamingiz holati haqida so‘rashingiz mumkin.
        </div>
      </div>

      <div class="ai-quick-prompts">
        <button type="button" class="ai-prompt-chip" data-q="Hozir qaysi xonalar bo‘sh?">Bo‘sh xonalar</button>
        <button type="button" class="ai-prompt-chip" data-q="Eng arzon xona narxi qancha?">Eng arzon narx</button>
        <button type="button" class="ai-prompt-chip" data-q="Qanday promokodlar bor?">Promokodlar</button>
        <button type="button" class="ai-prompt-chip" data-q="Luxe xonalar haqida ma'lumot">Luxe xonalar</button>
        <button type="button" class="ai-prompt-chip" data-q="Kirish va chiqish soatlari nechida?">Check-in vaqti</button>
      </div>

      <form id="ai-chat-form" class="ai-chat-form">
        <input type="text" id="ai-chat-input" placeholder="Savolingizni yozing..." autocomplete="off" required>
        <button type="submit" class="ai-send-btn" title="Yuborish">➤</button>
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
  const messagesBox = document.getElementById("ai-chat-messages");
  const chatForm = document.getElementById("ai-chat-form");
  const chatInput = document.getElementById("ai-chat-input");

  const savedKey = localStorage.getItem("hotel_gemini_api_key") || "";
  if (savedKey) apiKeyInput.value = savedKey;

  launcher.addEventListener("click", () => {
    chatWindow.classList.toggle("hidden");
    if (!chatWindow.classList.contains("hidden")) {
      chatInput.focus();
    }
  });

  closeBtn.addEventListener("click", () => chatWindow.classList.add("hidden"));
  settingsToggle.addEventListener("click", () => settingsBar.classList.toggle("hidden"));

  saveKeyBtn.addEventListener("click", () => {
    const val = apiKeyInput.value.trim();
    localStorage.setItem("hotel_gemini_api_key", val);
    settingsBar.classList.add("hidden");
    appendMessage(
      val
        ? "Gemini AI API kaliti saqlandi! Endi sun’iy intellekt rejimi faol."
        : "API kalit o‘chirildi. Ichki mehmonxona AI yordamchisi faol.",
      "bot"
    );
  });

  function escapeHTML(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function appendMessage(htmlContent, sender = "bot", actionRooms = []) {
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
        btn.textContent = `${r.number}-xonani bron qilish`;
        btn.addEventListener("click", () => openBookingModal(r.id));
        chipsWrap.appendChild(btn);
      });
      msgDiv.appendChild(chipsWrap);
    }

    messagesBox.appendChild(msgDiv);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return msgDiv;
  }

  // Jonli mehmonxona ma'lumotlariga asoslangan aqlli javob generatori
  function generateLocalHotelReply(question) {
    const q = question.toLowerCase().trim();
    const checkIn = checkInInput ? checkInInput.value : "";
    const checkOut = checkOutInput ? checkOutInput.value : "";
    const allRooms = typeof rooms !== "undefined" ? rooms : [];
    const allBookings = typeof bookings !== "undefined" ? bookings : [];
    const priceFn = typeof formatMoney === "function" ? formatMoney : (v) => v + " so‘m";

    const freeRooms = allRooms.filter(
      (r) =>
        r.status === "active" &&
        (typeof isRoomAvailable === "function" ? isRoomAvailable(r.id, checkIn, checkOut) : true)
    );

    // 1. Bron ID bo'yicha tekshirish (masalan: BK-11064)
    const idMatch = q.match(/bk-\d+/i);
    if (idMatch) {
      const searchId = idMatch[0].toUpperCase();
      const bk = allBookings.find((b) => b.id.toUpperCase() === searchId);
      if (bk) {
        const st =
          bk.status === "cancelled"
            ? "Bekor qilingan ❌"
            : bk.status === "checked_in"
            ? "Mehmon joylashgan 🟢"
            : "Tasdiqlangan ✅";
        return {
          text:
            `<strong>${bk.id}</strong> bron ma’lumotlari:<br>` +
            `• <strong>Mehmon:</strong> ${escapeHTML(bk.guestName)}<br>` +
            `• <strong>Xona:</strong> ${bk.roomNumber}-xona (${bk.roomTitle || ""})<br>` +
            `• <strong>Sanalar:</strong> ${bk.checkIn} → ${bk.checkOut}<br>` +
            `• <strong>Summa:</strong> ${priceFn(bk.totalPrice)}<br>` +
            `• <strong>Holati:</strong> ${st}`
        };
      }
      return {
        text: `<strong>${searchId}</strong> raqamli bron topilmadi. Raqam to‘g‘ri kiritilganini tekshiring.`
      };
    }

    // 2. Salomlashish
    if (/^(salom|assalom|hello|hi|привет|qalay|yordam)/.test(q)) {
      return {
        text:
          `Va alaykum assalom! Sizga qanday yordam bera olaman?<br>` +
          `Hozirda <strong>${checkIn} → ${checkOut}</strong> sanalari uchun <strong>${freeRooms.length} ta bo‘sh xona</strong> mavjud.`
      };
    }

    // 3. Promokod va chegirmalar
    if (q.includes("promo") || q.includes("chegirma") || q.includes("skidka") || q.includes("aksiya")) {
      return {
        text:
          `Hozirda amal qilayotgan promokodlar:<br>` +
          `• <code>SILK10</code> — <strong>10% chegirma</strong> (barcha mehmonlar uchun)<br>` +
          `• <code>STUDENT15</code> — <strong>15% chegirma</strong> (talabalar uchun)<br>` +
          `• <code>VIP20</code> — <strong>20% chegirma</strong><br><br>` +
          `Bron qilish oynasida promokodni kiritib «Qo‘llash» tugmasini bosing.`
      };
    }

    // 4. Eng arzon / eng qimmat / umumiy narxlar
    if (q.includes("arzon") || q.includes("qimmat") || q.includes("narx") || q.includes("qancha")) {
      if (freeRooms.length === 0) {
        return { text: "Tanlangan sanalarda bo‘sh xonalar qolmagan, boshqa sanalarni tanlab ko‘ring." };
      }
      const sorted = [...freeRooms].sort((a, b) => a.price - b.price);
      const cheapest = sorted[0];
      const expensive = sorted[sorted.length - 1];
      return {
        text:
          `Tanlangan sanalardagi narxlar (1 kecha uchun):<br>` +
          `• <strong>Eng hamyonbop:</strong> ${cheapest.number}-xona (${cheapest.title}) — <strong>${priceFn(cheapest.price)}</strong><br>` +
          `• <strong>Eng hashamatli:</strong> ${expensive.number}-xona (${expensive.title}) — <strong>${priceFn(expensive.price)}</strong><br><br>` +
          `Tepadagi tugma orqali narxlarni <strong>UZS / USD</strong> da ko‘rishingiz mumkin.`,
        rooms: [cheapest]
      };
    }

    // 5. Toifalar bo'yicha (Standart, Luxe, Family)
    if (q.includes("luxe") || q.includes("lyuks") || q.includes("standart") || q.includes("family") || q.includes("oilaviy")) {
      let targetType = "Standart";
      if (q.includes("luxe") || q.includes("lyuks")) targetType = "Luxe";
      if (q.includes("family") || q.includes("oilaviy")) targetType = "Family";

      const matched = freeRooms.filter((r) => r.type === targetType);
      if (matched.length === 0) {
        return { text: `Hozircha tanlangan sanalarda bo‘sh <strong>${targetType}</strong> xona mavjud emas.` };
      }
      const list = matched
        .map((r) => `• <strong>${r.number}-xona</strong> (${r.title}) — ${priceFn(r.price)}/kecha`)
        .join("<br>");
      return {
        text: `Bo‘sh <strong>${targetType}</strong> toifadagi xonalar:<br>${list}`,
        rooms: matched.slice(0, 2)
      };
    }

    // 6. Bo'sh xonalar ro'yxati
    if (q.includes("bo'sh") || q.includes("bosh") || q.includes("mavjud") || q.includes("xona")) {
      if (freeRooms.length === 0) {
        return { text: "Afsuski, tanlangan sanalarda barcha xonalar band qilingan." };
      }
      const list = freeRooms
        .map((r) => `• <strong>${r.number}-xona</strong> (${r.type}) — ${priceFn(r.price)}`)
        .join("<br>");
      return {
        text: `<strong>${checkIn} → ${checkOut}</strong> sanalari uchun bo‘sh xonalar (${freeRooms.length} ta):<br>${list}`,
        rooms: freeRooms.slice(0, 3)
      };
    }

    // 7. Qulayliklar va qo'shimcha xizmatlar
    if (
      q.includes("nonushta") ||
      q.includes("jakuzi") ||
      q.includes("balkon") ||
      q.includes("xizmat") ||
      q.includes("aeroport") ||
      q.includes("wifi") ||
      q.includes("wi-fi")
    ) {
      const breakfastRooms = freeRooms.filter((r) =>
        (r.amenities || []).some((a) => a.toLowerCase().includes("nonushta"))
      );
      return {
        text:
          `Mehmonxonamizda barcha xonalarda bepul <strong>Wi-Fi</strong> mavjud. Nonushtali bo‘sh xonalar: <strong>${breakfastRooms.length} ta</strong>.<br><br>` +
          `Bron paytida quyidagi <strong>qo‘shimcha xizmatlarni</strong> tanlashingiz mumkin:<br>` +
          `• Aeroportdan kutib olish (+120 000 so‘m)<br>` +
          `• Qo‘shimcha karavot (+100 000 so‘m)<br>` +
          `• Kechki ovqat to‘plami (+85 000 so‘m)`,
        rooms: breakfastRooms.slice(0, 2)
      };
    }

    // 8. Check-in / Check-out vaqtlari va aloqa
    if (q.includes("soat") || q.includes("vaqt") || q.includes("check") || q.includes("kirish") || q.includes("chiqish") || q.includes("manzil")) {
      return {
        text:
          `<strong>Silk Road Hotel</strong> tartibi:<br>` +
          `• <strong>Kirish (Check-in):</strong> soat 14:00 dan boshlab<br>` +
          `• <strong>Chiqish (Check-out):</strong> soat 12:00 gacha<br>` +
          `• <strong>Resepshn:</strong> 24/7 tunu-kun ishlaydi<br>` +
          `• Bron tasdiqlangach sizga <strong>QR-kodli elektron vaucher</strong> taqdim etiladi.`
      };
    }

    // Standart universal javob
    return {
      text:
        `Savolingiz uchun rahmat! Hozirda <strong>${freeRooms.length} ta bo‘sh xonamiz</strong> bor.<br>` +
        `Aniqroq yordam olish uchun quyidagilardan birini so‘rang:<br>` +
        `• <em>«Qaysi xonalar bo‘sh?»</em><br>` +
        `• <em>«Eng arzon narx qancha?»</em><br>` +
        `• <em>«Promokod bormi?»</em><br>` +
        `• Yoki bron raqamingizni yozing (masalan: <code>BK-11064</code>).`
    };
  }

  // Ixtiyoriy Google Gemini API so'rovi
  async function askGeminiAPI(userPrompt, apiKey) {
    const allRooms = typeof rooms !== "undefined" ? rooms : [];
    const systemContext =
      `Sen "Silk Road Hotel" mehmonxonasining o'zbek tilidagi muloyim AI konsyerjisan. ` +
      `Qisqa, aniq va foydali javob ber. Mehmonxona xonalari ro'yxati: ${JSON.stringify(
        allRooms.map((r) => ({
          xona: r.number,
          nomi: r.title,
          toifa: r.type,
          qavat: r.floor,
          sigimi: r.capacity,
          narxi_uzs: r.price,
          holati: r.status,
          qulayliklar: r.amenities
        }))
      )}. Promokodlar: SILK10 (10%), STUDENT15 (15%), VIP20 (20%). ` +
      `Check-in 14:00, Check-out 12:00. Mijoz savoli: ${userPrompt}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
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

    if (!res.ok) throw new Error("API xatosi");
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error("Bo'sh javob");
    return escapeHTML(rawText).replace(/\n/g, "<br>");
  }

  async function handleUserMessage(text) {
    if (!text.trim()) return;
    appendMessage(escapeHTML(text), "user");

    const typingBubble = appendMessage("<em>Yozmoqda...</em>", "bot");
    const apiKey = localStorage.getItem("hotel_gemini_api_key") || "";

    try {
      if (apiKey) {
        const aiText = await askGeminiAPI(text, apiKey);
        typingBubble.innerHTML = aiText;
      } else {
        await new Promise((r) => setTimeout(r, 350));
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

  document.querySelectorAll(".ai-prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => handleUserMessage(chip.dataset.q));
  });
})();
