// Silk Road Hotel — Zamonaviy ☰ Menyu, To'liq 3 tilli Modallar & Xona Batafsil Oynasi
(function initSilkRoadProUpgrade() {
  const FIXED_203_IMG =
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80";

  // 1. 12 ta xonaning batafsil tavsifi (UZ / RU / EN)
  const ROOM_DETAILS_I18N = {
    room_101: {
      area: "24 m²",
      bed: { uz: "1 ta keng ikki kishilik", ru: "1 двуспальная (Queen)", en: "1 Queen Bed" },
      view: { uz: "Shahar ko‘chasi", ru: "Вид на город", en: "City View" },
      desc: {
        uz: "Tinch va yorug‘ standart xona — yakka sayohatchilar yoki juftliklar uchun qulay. Zamonaviy konditsioner, tez Wi-Fi va Smart TV bilan jihozlangan.",
        ru: "Тихий и светлый стандартный номер для индивидуальных путешественников и пар. Оснащён кондиционером, быстрым Wi-Fi и Smart TV.",
        en: "A quiet and bright standard room ideal for solo travelers or couples. Equipped with modern AC, high-speed Wi-Fi, and Smart TV."
      }
    },
    room_102: {
      area: "26 m²",
      bed: { uz: "2 ta alohida karavot", ru: "2 раздельные кровати", en: "2 Twin Beds" },
      view: { uz: "Ichki hovli", ru: "Внутренний дворик", en: "Courtyard View" },
      desc: {
        uz: "Hamkasblar yoki do‘stlar uchun ideal ikki kishilik xona. Ertalabki nonushta va qulay ish stoli narx ichiga kiritilgan.",
        ru: "Удобный двухместный номер для коллег или друзей. В стоимость включены завтрак и рабочее место.",
        en: "Comfortable twin room perfect for friends or colleagues. Complimentary breakfast and a dedicated work desk included."
      }
    },
    room_103: {
      area: "30 m²",
      bed: { uz: "1 ta King-size karavot", ru: "1 кровать King-size", en: "1 King Bed" },
      view: { uz: "Bog‘ tomon", ru: "Вид на сад", en: "Garden View" },
      desc: {
        uz: "Kengaytirilgan Komfort Standart Plus xonasi. Nonushta, Smart TV va kuchaytirilgan shovqin izolyatsiyasi bilan uzoq dam olishga mos.",
        ru: "Просторный номер Комфорт Стандарт Плюс с завтраком, Smart TV и улучшенной шумоизоляцией для полноценного отдыха.",
        en: "Spacious Comfort Standard Plus room featuring breakfast, Smart TV, and enhanced soundproofing for restful sleep."
      }
    },
    room_201: {
      area: "44 m²",
      bed: { uz: "King-size + divan", ru: "King-size + диван", en: "King Bed + Sofa" },
      view: { uz: "Panoramali shahar", ru: "Панорама города", en: "Panoramic City View" },
      desc: {
        uz: "Keng derazali va shaxsiy balkonli Panorama Luxe. Mini-bar, bepul nonushta va kechki shahar chiroqlarini tomosha qilish imkoniyati mavjud.",
        ru: "Панорамный Люкс с большими окнами и личным балконом. Включает мини-бар, завтрак и прекрасный вид на вечерний Самарканд.",
        en: "Panorama Luxe with floor-to-ceiling windows and a private balcony. Includes mini-bar, breakfast, and sparkling evening city views."
      }
    },
    room_202: {
      area: "40 m²",
      bed: { uz: "1 ta King-size karavot", ru: "1 кровать King-size", en: "1 King Bed" },
      view: { uz: "Markaziy xiyobon", ru: "Центральный сквер", en: "Central Avenue" },
      desc: {
        uz: "Ishbilarmon mehmonlar uchun mo‘ljallangan Biznes Luxe. Xonada dam olish uchun xususiy jakuzi, Smart TV va mazali nonushta mavjud.",
        ru: "Бизнес Люкс для деловых поездок. В номере есть собственное джакузи, Smart TV и включённый завтрак.",
        en: "Designed for business travelers, featuring a private jacuzzi to unwind, Smart TV, and complimentary daily breakfast."
      }
    },
    room_203: {
      area: "29 m²",
      bed: { uz: "1 ta Queen karavot", ru: "1 кровать Queen", en: "1 Queen Bed" },
      view: { uz: "Balkon va ko‘cha", ru: "Балкон и улица", en: "Balcony & Street" },
      desc: {
        uz: "Zamonaviy studio uslubidagi yorug‘ xona. Noutbukda ishlash uchun alohida stol, toza havoli balkon va yuqori tezlikdagi Wi-Fi bor.",
        ru: "Светлый номер в современном стиле студио с балконом, рабочим столом для ноутбука и быстрым Wi-Fi.",
        en: "Bright modern studio-style room with a breezy balcony, laptop-friendly desk, and fast Wi-Fi."
      }
    },
    room_301: {
      area: "52 m²",
      bed: { uz: "1 ta Royal King karavot", ru: "1 кровать Royal King", en: "1 Royal King Bed" },
      view: { uz: "Yuqori qavat panoramasi", ru: "Панорама верхнего этажа", en: "Upper Floor Panorama" },
      desc: {
        uz: "Katta jakuzi va balkonga ega Royal Luxe xonasi. Romantik dam olish va alohida qulaylik izlaydigan mehmonlar uchun ajoyib tanlov.",
        ru: "Роял Люкс с просторным джакузи и балконом. Отличный выбор для романтического отдыха и повышенного комфорта.",
        en: "Royal Luxe boasting a generous jacuzzi and private balcony. Perfect for romantic stays and elevated comfort."
      }
    },
    room_302: {
      area: "56 m²",
      bed: { uz: "King-size + qo‘shimcha o‘rin", ru: "King-size + доп. место", en: "King Bed + Lounge Bed" },
      view: { uz: "Registon tomon", ru: "Вид в сторону Регистана", en: "Registan Direction" },
      desc: {
        uz: "3 kishiga mo‘ljallangan muhtasham Registon View Luxe. Keng balkon, mini-bar va sharqona uslubdagi nafis interyer uyg‘unlashgan.",
        ru: "Элегантный номер на 3 гостей с видом в сторону Регистана, просторным балконом и мини-баром.",
        en: "Elegant 3-guest suite overlooking the Registan direction, pairing Eastern-inspired décor with a spacious balcony and mini-bar."
      }
    },
    room_303: {
      area: "50 m²",
      bed: { uz: "1 ta Premium King karavot", ru: "1 кровать Premium King", en: "1 Premium King Bed" },
      view: { uz: "Tinch sharqiy qism", ru: "Тихая восточная сторона", en: "Quiet East Wing" },
      desc: {
        uz: "Oltin rang aksentlarga ega Gold Executive Luxe. Jakuzi, nonushta va Smart TV bilan rahbarlar hamda VIP mehmonlar uchun tayyorlangan.",
        ru: "Эксклюзивный Голд Экзекьютив Люкс с джакузи, завтраком и Smart TV для VIP-гостей.",
        en: "Gold Executive Luxe crafted with subtle golden accents, jacuzzi, Smart TV, and breakfast for VIP guests."
      }
    },
    room_401: {
      area: "68 m²",
      bed: { uz: "2 ta yotoqxona", ru: "2 отдельные спальни", en: "2 Separate Bedrooms" },
      view: { uz: "Samarqand manzarasi", ru: "Вид на Самарканд", en: "Samarkand View" },
      desc: {
        uz: "4 kishilik oilalar uchun 2 ta alohida yotoqxonali shinam Oilaviy Suite. Balkon, nonushta va keng dam olish hududiga ega.",
        ru: "Уютный Семейный Сьют на 4 гостей с 2 отдельными спальнями, балконом и включённым завтраком.",
        en: "Spacious Family Suite for 4 guests offering 2 separate bedrooms, a balcony, and complimentary breakfast."
      }
    },
    room_402: {
      area: "80 m²",
      bed: { uz: "2 ta yotoqxona + mehmonxona", ru: "2 спальни + гостиная", en: "2 Bedrooms + Living Area" },
      view: { uz: "Keng shahar panoramasi", ru: "Широкая панорама", en: "Wide City Panorama" },
      desc: {
        uz: "Katta oilaviy apartamentda jakuzi, ikkita yotoqxona va bolalar bilan qulay joylashish uchun keng maydon mavjud.",
        ru: "Просторные семейные апартаменты с джакузи, двумя спальнями и удобной планировкой для отдыха с детьми.",
        en: "Grand family apartment featuring a jacuzzi, two bedrooms, and generous living space ideal for families with children."
      }
    },
    room_403: {
      area: "110 m²",
      bed: { uz: "2 ta VIP yotoqxona + zal", ru: "2 VIP-спальни + зал", en: "2 VIP Bedrooms + Lounge" },
      view: { uz: "360° VIP panorama", ru: "360° VIP-панорама", en: "360° VIP Panorama" },
      desc: {
        uz: "Mehmonxonaning eng nufuzli Silk Road Prezident Suite xonasi. Alohida jakuzi, keng terassa-balkon va barcha premium qulayliklar mujassam.",
        ru: "Флагманский Президентский Сьют Silk Road: джакузи, широкая терраса-балкон и премиальное оснащение для особых гостей.",
        en: "Our flagship Silk Road Presidential Suite combining a private jacuzzi, expansive terrace balcony, and top-tier amenities."
      }
    }
  };

  // 2. Drawer, Modallar va Xona Batafsil uchun 3 tilli lug'at
  const PRO_I18N = {
    uz: {
      menuBtn: "Menyu",
      drawerSubtitle: "Boshqaruv va sozlamalar",
      secLang: "Tilni tanlash",
      secPrefs: "Ko‘rinish va valyuta",
      themeTitle: "Ekran rejimi",
      themeDark: "Tungi rejim yoqilgan",
      themeLight: "Kunduzgi rejim yoqilgan",
      currTitle: "Narx valyutasi",
      currSub: "UZS ↔ USD konvertatsiya",
      secNav: "Bo‘limlar",
      navFloors: "Qavatlar",
      navRooms: "Mavjud xonalar",
      navReviews: "Sharhlar",
      navLocation: "Joylashuv",
      navMyBooking: "Mening bronim",
      adminDesc: "Bronlar, xonalar, diagrammalar va Telegram sozlamalari",
      adminBtn: "Admin panel",
      detailsBtn: "Batafsil ma’lumot",
      bookNow: "Bron qilish",
      perNight: "/ kecha",
      currencyUnit: "so‘m",
      specFloor: "Qavat",
      specCapacity: "Sig‘im",
      specArea: "Maydon",
      specBed: "Karavot",
      specView: "Manzara",
      amenitiesHeading: "Xonadagi qulayliklar",
      roomReviewsHeading: "Ushbu xona bo‘yicha sharhlar",
      noRoomReviews: "Hali alohida sharh qoldirilmagan — birinchi bo‘lib baho bering!",
      floorVal: (f) => `${f}-qavat`,
      capVal: (c) => `${c} kishi`,
      roomPrefix: (n) => `${n}-xona`,
      // Booking modal
      bkDates: "Sanalar:",
      bkNightWord: "kecha",
      bkBase: "Asosiy xona narxi:",
      bkDiscount: "Chegirma:",
      bkTotal: "Jami to‘lov:",
      bkNameLbl: "Ism va familiyangiz *",
      bkNamePh: "Masalan: Sardor Alimov",
      bkPhoneLbl: "Telefon raqamingiz * ",
      bkPhoneHint: "(faqat raqam kiriting)",
      bkExtrasLbl: "Qo‘shimcha xizmatlar (ixtiyoriy)",
      exAirport: "Aeroportdan kutib olish (+120 000 so‘m)",
      exBed: "Qo‘shimcha karavot (+100 000 so‘m)",
      exDinner: "Kechki ovqat to‘plami (+85 000 so‘m)",
      bkPromoLbl: "Promokod (namuna: <code>SILK10</code> yoki <code>STUDENT15</code>)",
      bkPromoPh: "Promokodni kiriting",
      bkPromoBtn: "Qo‘llash",
      bkNoteLbl: "Qo‘shimcha izoh (ixtiyoriy)",
      bkNotePh: "Masalan: Kechki soat 22:00 da yetib boramiz",
      bkSubmit: "Bronni tasdiqlash va QR-chipta olish",
      // Voucher modal
      vBadge: "TASDIQLANGAN ELEKTRON VAUCHER",
      vId: "Bron raqami:",
      vGuest: "Mehmon:",
      vPhone: "Telefon:",
      vRoom: "Xona:",
      vDates: "Sanalar:",
      vExtras: "Qo‘shimcha xizmatlar:",
      vTotal: "Jami to‘lov:",
      vPrint: "Chop etish / PDF saqlash",
      vClose: "Yopish",
      vNoExtras: "Qo‘shimcha xizmatlarsiz",
      // Lookup modal
      lkTitle: "Mening bronimni tekshirish",
      lkSub: "Bron raqami yoki telefon raqamingizni kiriting",
      lkIdLbl: "Bron ID (masalan: BK-48291)",
      lkPhoneLbl: "Telefon raqamingiz",
      lkSubmit: "Bronni topish",
      // Review modal
      rvTitle: "Mehmonxona haqida sharh qoldirish",
      rvSub: "Soxta sharhlarni oldini olish uchun haqiqiy <strong>Bron ID</strong> raqamingizni kiriting",
      rvIdLbl: "Bron ID raqamingiz *",
      rvIdPh: "Masalan: BK-48291",
      rvRateLbl: "Xizmat sifatini baholang *",
      rvCommentLbl: "Taassurotlaringiz *",
      rvCommentPh: "Xona tozaligi, nonushta va xizmat haqida fikringiz...",
      rvSubmit: "Sharhni e’lon qilish",
      // Lookup dynamic
      lkNotFound: "Ushbu ma’lumotlar bo‘yicha bron topilmadi.",
      lkCancelledDone: "Bron muvaffaqiyatli bekor qilindi va xona bo‘shatildi.",
      lkStatusActive: "Faol / Tasdiqlangan",
      lkStatusCancelled: "Bekor qilingan",
      lkViewQr: "QR-vaucherni ko‘rish",
      lkCancelBtn: "Bekor qilish",
      syncOnline: "● Tizim onlayn",
      syncCloud: "● Firebase Cloud bilan real-vaqtda ulangan",
      emptyTitle: "Tanlangan parametrlar bo‘yicha mos bo‘sh xona topilmadi",
      emptySub: "Sanalarni yoki qulaylik filtrini o‘zgartirib qayta urinib ko‘ring.",
      titles: {
        "Shinam Standart": "Shinam Standart",
        "Ikki kishilik Standart": "Ikki kishilik Standart",
        "Komfort Standart Plus": "Komfort Standart Plus",
        "Panorama Luxe": "Panorama Luxe",
        "Biznes Luxe": "Biznes Luxe",
        "Yorug' Studio Standart": "Yorug‘ Studio Standart",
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
      }
    },
    ru: {
      menuBtn: "Меню",
      drawerSubtitle: "Управление и настройки",
      secLang: "Выбор языка",
      secPrefs: "Тема и валюта",
      themeTitle: "Режим экрана",
      themeDark: "Тёмная тема включена",
      themeLight: "Светлая тема включена",
      currTitle: "Валюта цен",
      currSub: "Конвертация UZS ↔ USD",
      secNav: "Разделы",
      navFloors: "Этажи",
      navRooms: "Доступные номера",
      navReviews: "Отзывы",
      navLocation: "Расположение",
      navMyBooking: "Моя бронь",
      adminDesc: "Брони, номера, графики и настройки Telegram",
      adminBtn: "Админ панель",
      detailsBtn: "Подробнее о номере",
      bookNow: "Забронировать",
      perNight: "/ ночь",
      currencyUnit: "сум",
      specFloor: "Этаж",
      specCapacity: "Гости",
      specArea: "Площадь",
      specBed: "Кровать",
      specView: "Вид",
      amenitiesHeading: "Удобства в номере",
      roomReviewsHeading: "Отзывы об этом номере",
      noRoomReviews: "Отзывов пока нет — станьте первым гостем!",
      floorVal: (f) => `${f}-й этаж`,
      capVal: (c) => `${c} чел.`,
      roomPrefix: (n) => `Номер ${n}`,
      bkDates: "Даты:",
      bkNightWord: "ноч.",
      bkBase: "Базовая стоимость:",
      bkDiscount: "Скидка:",
      bkTotal: "Итого к оплате:",
      bkNameLbl: "Имя и фамилия *",
      bkNamePh: "Например: Сардор Алимов",
      bkPhoneLbl: "Номер телефона * ",
      bkPhoneHint: "(только цифры)",
      bkExtrasLbl: "Дополнительные услуги (по желанию)",
      exAirport: "Встреча в аэропорту (+120 000 сум)",
      exBed: "Дополнительная кровать (+100 000 сум)",
      exDinner: "Набор ужина (+85 000 сум)",
      bkPromoLbl: "Промокод (пример: <code>SILK10</code> или <code>STUDENT15</code>)",
      bkPromoPh: "Введите промокод",
      bkPromoBtn: "Применить",
      bkNoteLbl: "Комментарий (по желанию)",
      bkNotePh: "Например: Приедем около 22:00",
      bkSubmit: "Подтвердить бронь и получить QR-билет",
      vBadge: "ПОДТВЕРЖДЁННЫЙ ЭЛЕКТРОННЫЙ ВАУЧЕР",
      vId: "Номер брони:",
      vGuest: "Гость:",
      vPhone: "Телефон:",
      vRoom: "Номер:",
      vDates: "Даты:",
      vExtras: "Доп. услуги:",
      vTotal: "Итого:",
      vPrint: "Печать / Сохранить PDF",
      vClose: "Закрыть",
      vNoExtras: "Без доп. услуг",
      lkTitle: "Проверить мою бронь",
      lkSub: "Введите номер брони или ваш телефон",
      lkIdLbl: "ID брони (например: BK-48291)",
      lkPhoneLbl: "Номер телефона",
      lkSubmit: "Найти бронь",
      rvTitle: "Оставить отзыв об отеле",
      rvSub: "Для защиты от фейков введите реальный <strong>ID брони</strong>",
      rvIdLbl: "Ваш ID брони *",
      rvIdPh: "Например: BK-48291",
      rvRateLbl: "Оцените качество сервиса *",
      rvCommentLbl: "Ваши впечатления *",
      rvCommentPh: "Напишите о чистоте номера, завтраке и обслуживании...",
      rvSubmit: "Опубликовать отзыв",
      lkNotFound: "По указанным данным бронь не найдена.",
      lkCancelledDone: "Бронь успешно отменена, номер освобождён.",
      lkStatusActive: "Активна / Подтверждена",
      lkStatusCancelled: "Отменена",
      lkViewQr: "Показать QR-ваучер",
      lkCancelBtn: "Отменить",
      syncOnline: "● Система онлайн",
      syncCloud: "● Синхронизация Firebase Cloud активна",
      emptyTitle: "По выбранным параметрам свободные номера не найдены",
      emptySub: "Измените даты или фильтр удобств и попробуйте снова.",
      titles: {
        "Shinam Standart": "Уютный Стандарт",
        "Ikki kishilik Standart": "Двухместный Стандарт",
        "Komfort Standart Plus": "Комфорт Стандарт Плюс",
        "Panorama Luxe": "Панорама Люкс",
        "Biznes Luxe": "Бизнес Люкс",
        "Yorug' Studio Standart": "Светлая Студия Стандарт",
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
      }
    },
    en: {
      menuBtn: "Menu",
      drawerSubtitle: "Controls & Preferences",
      secLang: "Language",
      secPrefs: "Theme & Currency",
      themeTitle: "Appearance",
      themeDark: "Dark mode active",
      themeLight: "Light mode active",
      currTitle: "Currency",
      currSub: "Convert UZS ↔ USD",
      secNav: "Sections",
      navFloors: "Floors",
      navRooms: "Available Rooms",
      navReviews: "Reviews",
      navLocation: "Location",
      navMyBooking: "My Booking",
      adminDesc: "Bookings, rooms, analytics & Telegram settings",
      adminBtn: "Admin Panel",
      detailsBtn: "View Details",
      bookNow: "Book Now",
      perNight: "/ night",
      currencyUnit: "UZS",
      specFloor: "Floor",
      specCapacity: "Guests",
      specArea: "Size",
      specBed: "Bed",
      specView: "View",
      amenitiesHeading: "Room Amenities",
      roomReviewsHeading: "Reviews for this room",
      noRoomReviews: "No reviews yet — be the first guest to rate it!",
      floorVal: (f) => `Floor ${f}`,
      capVal: (c) => `${c} guests`,
      roomPrefix: (n) => `Room ${n}`,
      bkDates: "Dates:",
      bkNightWord: "night(s)",
      bkBase: "Base room price:",
      bkDiscount: "Discount:",
      bkTotal: "Total amount:",
      bkNameLbl: "Full name *",
      bkNamePh: "e.g., Sardor Alimov",
      bkPhoneLbl: "Phone number * ",
      bkPhoneHint: "(digits only)",
      bkExtrasLbl: "Optional add-ons",
      exAirport: "Airport pickup (+120 000 UZS)",
      exBed: "Extra bed (+100 000 UZS)",
      exDinner: "Dinner set (+85 000 UZS)",
      bkPromoLbl: "Promo code (try: <code>SILK10</code> or <code>STUDENT15</code>)",
      bkPromoPh: "Enter promo code",
      bkPromoBtn: "Apply",
      bkNoteLbl: "Special requests (optional)",
      bkNotePh: "e.g., Arriving around 22:00",
      bkSubmit: "Confirm Booking & Get QR Voucher",
      vBadge: "VERIFIED ELECTRONIC VOUCHER",
      vId: "Booking ID:",
      vGuest: "Guest:",
      vPhone: "Phone:",
      vRoom: "Room:",
      vDates: "Dates:",
      vExtras: "Add-ons:",
      vTotal: "Total paid:",
      vPrint: "Print / Save PDF",
      vClose: "Close",
      vNoExtras: "No add-ons",
      lkTitle: "Check My Booking",
      lkSub: "Enter your Booking ID or phone number",
      lkIdLbl: "Booking ID (e.g., BK-48291)",
      lkPhoneLbl: "Phone number",
      lkSubmit: "Find Booking",
      rvTitle: "Write a Hotel Review",
      rvSub: "To prevent fake reviews, please enter a valid <strong>Booking ID</strong>",
      rvIdLbl: "Your Booking ID *",
      rvIdPh: "e.g., BK-48291",
      rvRateLbl: "Rate your stay *",
      rvCommentLbl: "Your experience *",
      rvCommentPh: "Share feedback on cleanliness, breakfast, and service...",
      rvSubmit: "Publish Review",
      lkNotFound: "No booking found with these details.",
      lkCancelledDone: "Booking cancelled successfully and room released.",
      lkStatusActive: "Active / Confirmed",
      lkStatusCancelled: "Cancelled",
      lkViewQr: "View QR Voucher",
      lkCancelBtn: "Cancel",
      syncOnline: "● System Online",
      syncCloud: "● Real-time Firebase Cloud connected",
      emptyTitle: "No available rooms match your selected criteria",
      emptySub: "Try changing your dates or amenity filters.",
      titles: {
        "Shinam Standart": "Cozy Standard",
        "Ikki kishilik Standart": "Twin / Double Standard",
        "Komfort Standart Plus": "Comfort Standard Plus",
        "Panorama Luxe": "Panorama Luxe",
        "Biznes Luxe": "Business Luxe",
        "Yorug' Studio Standart": "Bright Studio Standard",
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
      }
    }
  };

  function getLang() {
    const l = localStorage.getItem("hotel_lang") || "uz";
    return PRO_I18N[l] ? l : "uz";
  }

  function normKey(str) {
    return String(str || "").replace(/[‘’`]/g, "'").trim();
  }

  function getRoomsSafe() {
    if (typeof rooms !== "undefined" && Array.isArray(rooms)) return rooms;
    return JSON.parse(localStorage.getItem("hotel_rooms") || "[]");
  }

  function formatMoneySafe(uzs) {
    if (typeof formatMoney === "function") return formatMoney(uzs);
    const t = PRO_I18N[getLang()];
    return Math.round(uzs || 0).toLocaleString("ru-RU") + " " + t.currencyUnit;
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // =========================================================
  // A. ZAMONAVIY ☰ MENYU (DRAWER) BOSHQARUVI
  // =========================================================
  const menuToggle = document.getElementById("silk-menu-toggle");
  const drawer = document.getElementById("silk-menu-drawer");
  const backdrop = document.getElementById("silk-drawer-backdrop");
  const drawerClose = document.getElementById("silk-drawer-close");

  function openDrawer() {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.classList.add("open");
    backdrop.classList.add("open");
    menuToggle.classList.add("is-active");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
  }

  function closeDrawer() {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    menuToggle.classList.remove("is-active");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      if (drawer && drawer.classList.contains("open")) closeDrawer();
      else openDrawer();
    });
  }
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);

  if (drawer) {
    drawer.querySelectorAll('a[href^="#"], #open-lookup-btn').forEach((el) => {
      el.addEventListener("click", () => closeDrawer());
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      const rdModal = document.getElementById("room-details-modal");
      if (rdModal) rdModal.classList.add("hidden");
    }
  });

  // Tungi rejim holati matnini sinxronlash
  function updateThemeLabel() {
    const t = PRO_I18N[getLang()];
    const sub = document.getElementById("drawer-theme-sub");
    if (!sub) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    sub.textContent = isDark ? t.themeDark : t.themeLight;
  }

  const themeToggleEl = document.getElementById("theme-toggle");
  if (themeToggleEl) {
    themeToggleEl.addEventListener("click", () => setTimeout(updateThemeLabel, 20));
  }

  // =========================================================
  // B. BARCHA MODALLAR, DRAWER VA HOLATLARNI 3 TILGA TARJIMA QILISH
  // =========================================================
  function setText(selector, text) {
    const el = document.querySelector(selector);
    if (el) el.textContent = text;
  }

  function setHTML(selector, html) {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = html;
  }

  function translateModalsAndDrawer(lang) {
    const t = PRO_I18N[lang] || PRO_I18N.uz;

    // Header 3-chiziqli tugma
    setText("#silk-active-lang-badge", lang.toUpperCase());
    setText(".silk-menu-label", t.menuBtn);

    // Drawer bo'limlari
    setText("#drawer-subtitle", t.drawerSubtitle);
    setText("#drawer-sec-lang", t.secLang);
    setText("#drawer-sec-prefs", t.secPrefs);
    setText("#drawer-theme-title", t.themeTitle);
    setText("#drawer-curr-title", t.currTitle);
    setText("#drawer-curr-sub", t.currSub);
    setText("#drawer-sec-nav", t.secNav);
    setText("#drawer-rooms-link", t.navRooms);
    setText("#drawer-reviews-link", t.navReviews);
    setText("#drawer-location-link", t.navLocation);
    setText("#drawer-admin-desc", t.adminDesc);
    setText('a[href="#floor-map-section"]', t.navFloors);
    setText("#open-lookup-btn", t.navMyBooking);
    setText('a[href="admin.html"]', t.adminBtn);
    updateThemeLabel();

    // Sync status
    const syncEl = document.getElementById("sync-status");
    if (syncEl) {
      syncEl.textContent =
        typeof isFirebaseEnabled !== "undefined" && isFirebaseEnabled
          ? t.syncCloud
          : t.syncOnline;
    }

    // 1. Booking modal
    setText("#summary-lbl-dates", t.bkDates);
    setText("#summary-nights-unit", t.bkNightWord);
    setText("#summary-lbl-base", t.bkBase);
    setText("#summary-lbl-discount", t.bkDiscount);
    setText("#summary-lbl-total", t.bkTotal);
    setText('label[for="guest-name"]', t.bkNameLbl);
    const gName = document.getElementById("guest-name");
    if (gName) gName.placeholder = t.bkNamePh;
    const gPhoneLbl = document.querySelector('label[for="guest-phone"]');
    if (gPhoneLbl) gPhoneLbl.innerHTML = `${t.bkPhoneLbl}<small class="hint">${t.bkPhoneHint}</small>`;
    setText("#bk-extras-label", t.bkExtrasLbl);

    const extraTexts = [t.exAirport, t.exBed, t.exDinner];
    document.querySelectorAll(".extras-list .checkbox-item span").forEach((sp, i) => {
      if (extraTexts[i]) sp.textContent = extraTexts[i];
    });

    setHTML('label[for="promo-code"]', t.bkPromoLbl);
    const promoIn = document.getElementById("promo-code");
    if (promoIn) promoIn.placeholder = t.bkPromoPh;
    setText("#apply-promo-btn", t.bkPromoBtn);
    setText('label[for="guest-note"]', t.bkNoteLbl);
    const gNote = document.getElementById("guest-note");
    if (gNote) gNote.placeholder = t.bkNotePh;
    setText('#booking-form button[type="submit"]', t.bkSubmit);

    // 2. Voucher modal
    setText(".voucher-badge", t.vBadge);
    setText("#v-lbl-id", t.vId);
    setText("#v-lbl-guest", t.vGuest);
    setText("#v-lbl-phone", t.vPhone);
    setText("#v-lbl-room", t.vRoom);
    setText("#v-lbl-dates", t.vDates);
    setText("#v-lbl-extras", t.vExtras);
    setText("#v-lbl-total", t.vTotal);
    setText(".voucher-actions .btn-primary", t.vPrint);
    setText(".voucher-actions .btn-outline", t.vClose);

    const vExtras = document.getElementById("v-extras");
    if (vExtras && /yo‘q|yo'q|qo‘shimcha xizmatlarsiz|без доп|no add-ons/i.test(vExtras.textContent)) {
      vExtras.textContent = t.vNoExtras;
    }

    // 3. Lookup modal
    setText("#lookup-modal h2", t.lkTitle);
    setText("#lookup-modal .sub-text", t.lkSub);
    setText('label[for="lookup-id"]', t.lkIdLbl);
    setText('label[for="lookup-phone"]', t.lkPhoneLbl);
    setText('#lookup-form button[type="submit"]', t.lkSubmit);

    // 4. Review modal
    setText("#review-modal h2", t.rvTitle);
    setHTML("#review-modal .sub-text", t.rvSub);
    setText('label[for="review-booking-id"]', t.rvIdLbl);
    const rvIdIn = document.getElementById("review-booking-id");
    if (rvIdIn) rvIdIn.placeholder = t.rvIdPh;
    setText("#rv-rate-label", t.rvRateLbl);
    setText('label[for="review-comment-input"]', t.rvCommentLbl);
    const rvComIn = document.getElementById("review-comment-input");
    if (rvComIn) rvComIn.placeholder = t.rvCommentPh;
    setText('#review-form button[type="submit"]', t.rvSubmit);

    // Bo'sh natija matni
    const emptyH3 = document.querySelector("#rooms-container .empty-state h3");
    const emptyP = document.querySelector("#rooms-container .empty-state p");
    if (emptyH3) emptyH3.textContent = t.emptyTitle;
    if (emptyP) emptyP.textContent = t.emptySub;

    // Mavjud "Batafsil" tugmalari
    document.querySelectorAll(".room-details-btn").forEach((btn) => {
      btn.textContent = `🔍 ${t.detailsBtn}`;
    });
  }

  // Lookup natija tugmalari va yozuvlarini buzmasdan tarjima qilish
  function translateLookupResult() {
    const box = document.getElementById("lookup-result");
    if (!box) return;
    const t = PRO_I18N[getLang()];
    const qrBtn = box.querySelector("#view-found-voucher");
    if (qrBtn) qrBtn.textContent = t.lkViewQr;
    const cancelBtn = box.querySelector("#cancel-found-bk");
    if (cancelBtn) cancelBtn.textContent = t.lkCancelBtn;

    box.querySelectorAll("p").forEach((p) => {
      const strong = p.querySelector("strong");
      if (!strong) {
        if (p.textContent.includes("topilmadi")) p.textContent = t.lkNotFound;
        if (p.textContent.includes("bekor qilindi")) p.textContent = t.lkCancelledDone;
        return;
      }
      const key = strong.textContent.trim();
      if (key.startsWith("Xona") || key.startsWith("Номер") || key.startsWith("Room")) strong.textContent = t.vRoom;
      if (key.startsWith("Sanalar") || key.startsWith("Даты") || key.startsWith("Dates")) strong.textContent = t.vDates;
      if (key.startsWith("Summa") || key.startsWith("Итого") || key.startsWith("Total")) strong.textContent = t.vTotal;
      if (key.startsWith("Holati") || key.startsWith("Статус") || key.startsWith("Status")) {
        strong.textContent = getLang() === "ru" ? "Статус:" : getLang() === "en" ? "Status:" : "Holati:";
        const val = p.childNodes[p.childNodes.length - 1];
        if (val && val.nodeType === 3) {
          val.textContent =
            val.textContent.includes("Bekor") || val.textContent.includes("Отмен") || val.textContent.includes("Cancel")
              ? " " + t.lkStatusCancelled
              : " " + t.lkStatusActive;
        }
      }
    });
  }

  const lookupResultEl = document.getElementById("lookup-result");
  if (lookupResultEl) {
    new MutationObserver(translateLookupResult).observe(lookupResultEl, { childList: true });
  }

  // =========================================================
  // C. XONA TAFSILOTLARI ("BATAFSIL") MODALI
  // =========================================================
  let currentDetailRoomId = null;

  function openRoomDetailsModal(roomId) {
    const allRooms = getRoomsSafe();
    const room = allRooms.find((r) => r.id === roomId);
    const modal = document.getElementById("room-details-modal");
    if (!room || !modal) return;

    currentDetailRoomId = room.id;
    const lang = getLang();
    const t = PRO_I18N[lang];
    const info = ROOM_DETAILS_I18N[room.id] || {
      area: room.type === "Family" ? "65 m²" : room.type === "Luxe" ? "42 m²" : "26 m²",
      bed: { uz: "Qulay karavot", ru: "Комфортная кровать", en: "Comfortable Bed" },
      view: { uz: "Shahar manzarasi", ru: "Вид на город", en: "City View" },
      desc: {
        uz: `${room.title} — ${room.capacity} mehmon uchun mo‘ljallangan zamonaviy va shinam xona.`,
        ru: `${room.title} — современный и уютный номер для ${room.capacity} гостей.`,
        en: `${room.title} — a modern, comfortable room designed for ${room.capacity} guests.`
      }
    };

    const imgSrc =
      room.number === "203" && (!room.image || room.image.includes("1505693416388"))
        ? FIXED_203_IMG
        : room.image || FIXED_203_IMG;

    const rdImg = document.getElementById("rd-image");
    if (rdImg) {
      rdImg.src = imgSrc;
      rdImg.alt = room.title;
    }

    const badge = document.getElementById("rd-badge");
    if (badge) {
      badge.textContent = room.type;
      badge.className = `room-badge ${
        room.type === "Luxe" ? "badge-lux" : room.type === "Family" ? "badge-family" : ""
      }`;
    }

    const trTitle = t.titles[normKey(room.title)] || room.title;
    setText("#rd-title", `${t.roomPrefix(room.number)} — ${trTitle}`);

    // Sharhlarni ushbu xona bo'yicha olish
    const allReviews = JSON.parse(localStorage.getItem("hotel_reviews") || "[]");
    const roomReviews = allReviews.filter((r) => r.roomId === room.id);
    const avg =
      roomReviews.length > 0
        ? (roomReviews.reduce((s, r) => s + Number(r.rating || 5), 0) / roomReviews.length).toFixed(1)
        : "4.9";
    setText("#rd-rating", `★ ${avg}${roomReviews.length ? ` (${roomReviews.length})` : ""}`);

    const specsGrid = document.getElementById("rd-specs-grid");
    if (specsGrid) {
      specsGrid.innerHTML = `
        <div class="rd-spec-item"><span>${t.specArea}</span><strong>${info.area}</strong></div>
        <div class="rd-spec-item"><span>${t.specCapacity}</span><strong>${t.capVal(room.capacity)}</strong></div>
        <div class="rd-spec-item"><span>${t.specFloor}</span><strong>${t.floorVal(room.floor)}</strong></div>
        <div class="rd-spec-item"><span>${t.specView}</span><strong>${info.view[lang] || info.view.uz}</strong></div>
      `;
    }

    setText("#rd-description", `${info.desc[lang] || info.desc.uz} (${t.specBed}: ${info.bed[lang] || info.bed.uz}).`);
    setText("#rd-amenities-heading", t.amenitiesHeading);

    const amList = document.getElementById("rd-amenities-list");
    if (amList) {
      amList.innerHTML = (room.amenities || [])
        .map((a) => `<li>✓ ${escapeHTML(t.amenities[normKey(a)] || a)}</li>`)
        .join("");
    }

    setText("#rd-reviews-heading", t.roomReviewsHeading);
    const rvBox = document.getElementById("rd-reviews-list");
    if (rvBox) {
      if (roomReviews.length === 0) {
        rvBox.innerHTML = `<p class="sub-text" style="font-size:0.85rem;">${t.noRoomReviews}</p>`;
      } else {
        rvBox.innerHTML = roomReviews
          .slice()
          .reverse()
          .map(
            (rv) => `
              <div class="rd-review-mini">
                <div class="rd-review-mini-top">
                  <strong>${escapeHTML(rv.guestName)}</strong>
                  <span style="color:#f59e0b;">${"★".repeat(Number(rv.rating || 5))}</span>
                </div>
                <div>«${escapeHTML(rv.comment)}»</div>
              </div>
            `
          )
          .join("");
      }
    }

    const priceFormatted = formatMoneySafe(room.price).replace("so‘m", t.currencyUnit);
    setHTML("#rd-price-block", `${priceFormatted} <span>${t.perNight}</span>`);
    setText("#rd-book-btn", t.bookNow);

    modal.classList.remove("hidden");
  }

  // Har bir xona kartochkasiga "Batafsil" tugmasi va rasm/nom click event qo'shish
  function enhanceRoomCards() {
    const container = document.getElementById("rooms-container");
    if (!container) return;
    const t = PRO_I18N[getLang()];

    container.querySelectorAll(".room-card").forEach((card) => {
      const bookBtn = card.querySelector(".open-book-btn");
      if (!bookBtn) return;
      const roomId = bookBtn.dataset.roomId;

      // 203-xona rasmini himoya qilish
      const imgEl = card.querySelector(".room-img-wrap img");
      if (imgEl && imgEl.src.includes("1505693416388")) {
        imgEl.src = FIXED_203_IMG;
      }

      if (!card.querySelector(".room-details-btn")) {
        const detailsBtn = document.createElement("button");
        detailsBtn.type = "button";
        detailsBtn.className = "room-details-btn";
        detailsBtn.textContent = `🔍 ${t.detailsBtn}`;
        detailsBtn.addEventListener("click", () => openRoomDetailsModal(roomId));

        const footer = card.querySelector(".room-footer");
        if (footer) footer.insertAdjacentElement("beforebegin", detailsBtn);
      }

      const imgWrap = card.querySelector(".room-img-wrap");
      if (imgWrap && !imgWrap.dataset.rdBound) {
        imgWrap.dataset.rdBound = "1";
        imgWrap.addEventListener("click", () => openRoomDetailsModal(roomId));
      }

      const titleEl = card.querySelector("h3");
      if (titleEl && !titleEl.dataset.rdBound) {
        titleEl.dataset.rdBound = "1";
        titleEl.addEventListener("click", () => openRoomDetailsModal(roomId));
      }
    });
  }

  const roomsContainerEl = document.getElementById("rooms-container");
  if (roomsContainerEl) {
    new MutationObserver(() => {
      enhanceRoomCards();
      const t = PRO_I18N[getLang()];
      const emptyH3 = roomsContainerEl.querySelector(".empty-state h3");
      const emptyP = roomsContainerEl.querySelector(".empty-state p");
      if (emptyH3) emptyH3.textContent = t.emptyTitle;
      if (emptyP) emptyP.textContent = t.emptySub;
    }).observe(roomsContainerEl, { childList: true });
  }

  // Details modal tugmalari
  const rdModal = document.getElementById("room-details-modal");
  const rdBookBtn = document.getElementById("rd-book-btn");
  if (rdBookBtn) {
    rdBookBtn.addEventListener("click", () => {
      if (rdModal) rdModal.classList.add("hidden");
      if (currentDetailRoomId && typeof openBookingModal === "function") {
        openBookingModal(currentDetailRoomId);
      }
    });
  }

  if (rdModal) {
    const rdClose = document.getElementById("rd-close-btn");
    if (rdClose) rdClose.addEventListener("click", () => rdModal.classList.add("hidden"));
    rdModal.addEventListener("click", (e) => {
      if (e.target === rdModal) rdModal.classList.add("hidden");
    });
  }

  // Barcha modallarning fonini bosganda yopilishi (qulay UX)
  document.querySelectorAll(".modal").forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m) m.classList.add("hidden");
    });
  });

  // Til almashtirish tugmalari hodisasi
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      localStorage.setItem("hotel_lang", nextLang);
      translateModalsAndDrawer(nextLang);
      translateLookupResult();
      window.dispatchEvent(new CustomEvent("silk:langchange", { detail: { lang: nextLang } }));
      if (rdModal && !rdModal.classList.contains("hidden") && currentDetailRoomId) {
        openRoomDetailsModal(currentDetailRoomId);
      }
    });
  });

  // Valyuta almashganda ochiq details modalini yangilash
  const currBtn = document.getElementById("currency-toggle");
  if (currBtn) {
    currBtn.addEventListener("click", () => {
      setTimeout(() => {
        if (rdModal && !rdModal.classList.contains("hidden") && currentDetailRoomId) {
          openRoomDetailsModal(currentDetailRoomId);
        }
      }, 20);
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      translateModalsAndDrawer(getLang());
      enhanceRoomCards();
    }, 60);
  });
})();
