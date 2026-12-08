(() => {
  "use strict";

  const MUSIC_DATES = Object.freeze([10, 13, 17, 20, 22, 24, 27, 29].map(day => `2026-12-${day}`));
  const SPECIAL_DATES = Object.freeze({
    "2026-12-13": Object.freeze({ key: "thirdAdvent", titleKey: "thirdAdvent", descriptionKey: "thirdAdventIntro", candles: 3, time: null }),
    "2026-12-20": Object.freeze({ key: "fourthAdvent", titleKey: "fourthAdvent", descriptionKey: "fourthAdventIntro", candles: 4, time: null }),
    "2026-12-24": Object.freeze({ key: "christmasEve", titleKey: "christmasEve", descriptionKey: "christmasEveIntro", time: null }),
    "2026-12-25": Object.freeze({ key: "christmasDay", titleKey: "christmasDay", descriptionKey: "christmasDayIntro", time: null }),
    "2026-12-26": Object.freeze({ key: "boxingDay", titleKey: "boxingDay", descriptionKey: "boxingDayIntro", time: null }),
    "2026-12-31": Object.freeze({ key: "newYearEve", titleKey: "newYearEve", descriptionKey: "newYearEveIntro", time: null })
  });

  const copy = {
    de: {
      tableToggle: "Programm als Texttabelle anzeigen",
      programmeKicker: "DEZEMBER · ABENDPROGRAMM", programmeTitle: "Unsere festlichen Abende", programmeIntro: "Zwei Wochen auf einen Blick: Frau Holle um 20:45 Uhr, Musik und Shows um 21:15 Uhr in der Lobby.",
      holleKicker: "JEDEN ABEND · 1.–24. DEZEMBER", holleTitle: "Adventskalender mit Frau Holle", holleIntro: "Jeden Abend erwartet Sie Frau Holle um 20:45 Uhr mit einer neuen kurzen Geschichte und einer kleinen Überraschung. Gemeinsam genießen wir die besondere Adventszeit.", holleDates: "1.–24. Dezember · Lobby", holleDaily: "Jeden Abend", holleShort: "Frau Holle · Geschichte & Überraschung",
      specialsKicker: "BESONDERE DEZEMBERMOMENTE", specialsTitle: "Lichter, Geschichten und Festtage", specialsIntro: "Die besonderen Tage sind auch im Programm markiert. Weitere Uhrzeiten und Einzelheiten folgen.",
      musicKicker: "ACHT MUSIKABENDE", musicTitle: "Live-Musik im Dezember", musicIntro: "An diesen Abenden genießen Sie Live-Musik um 21:15 Uhr in der Lobby.",
      overviewKicker: "DER GANZE MONAT AUF EINEN BLICK", overviewTitle: "Dezember-Programmtafel", overviewIntro: "Alle Abende vom 8. bis 31. Dezember in einer Übersicht – passend zur Auswahl oben.", posterTitle: "Ihre festliche Programmtafel", posterIntro: "Die komplette Übersicht als eine Grafik. Öffnen Sie die Tafel, um sie zu vergrößern.", downloadPoster: "Programmtafel herunterladen", dateHeader: "Datum", storyHeader: "20:45 · Frau Holle", eveningHeader: "21:15 · Abendprogramm", specialHeader: "Besonderer Tag", previewOnly: "GESTALTUNGSENTWURF · NOCH NICHT LIVE", lobby: "Lobby", timeLabel: "UHRZEIT", today: "Heute Abend",
      liveMusic: "Live-Musik", danceShow: "Tanz- oder Akrobatikshow", showTime: "SHOW TIME", liveMusicIntro: "Ein stimmungsvoller Abend mit Live-Musik in der Lobby.", danceShowIntro: "Ein Abend voller Bewegung: eine Tanz- oder Akrobatikshow erwartet Sie. Die konkrete Darbietung wird noch bekannt gegeben.", showTimeIntro: "Unser Abendprogramm in der Lobby. Weitere Details zur Show folgen.",
      thirdAdvent: "3. Advent · Die dritte Kerze", thirdAdventIntro: "Wir entzünden die dritte Kerze am Adventskranz – ein leuchtender Moment in unserer Adventszeit. Am Abend: Live-Musik.", fourthAdvent: "4. Advent · Die vierte Kerze", fourthAdventIntro: "Die vierte Kerze erstrahlt am Adventskranz. Weihnachten ist ganz nah. Am Abend: Live-Musik.", christmasEve: "Heiligabend", christmasEveIntro: "Ein festlicher Abend in weihnachtlicher Atmosphäre: Frau Holles letzte Adventsgeschichte um 20:45 Uhr und Live-Musik um 21:15 Uhr.", christmasDay: "1. Weihnachtstag", christmasDayIntro: "Frohe Weihnachten! Genießen Sie die Festtagsstimmung im Port Side. Am Abend steht SHOW TIME auf dem Programm.", boxingDay: "2. Weihnachtstag", boxingDayIntro: "Ein weiterer festlicher Dezemberabend – mit Tanz- oder Akrobatikshow um 21:15 Uhr.", newYearEve: "Silvester", newYearEveIntro: "Der Jahreswechsel im Port Side. Das besondere Silvesterprogramm und seine Uhrzeiten werden noch bekannt gegeben.",
      noStory: "—", storyShort: "Geschichte & kleine Überraschung", detailsFollow: "Details folgen", daytimeDayOff: "Donnerstags: Ruhetag der Tagesanimation. Das angegebene Abendprogramm bleibt bestehen.", posterHeading: "FESTLICHE DEZEMBERABENDE", posterRange: "8.–31. DEZEMBER 2026", dateRangeOne: "7.–20. Dezember", dateRangeTwo: "21. Dezember–3. Januar", optionalSpecial: "Besonderer Tag · Details folgen"
    },
    en: {
      tableToggle: "Show the programme as a text table",
      programmeKicker: "DECEMBER · EVENING PROGRAMME", programmeTitle: "Our festive evenings", programmeIntro: "Two weeks at a glance: Frau Holle at 20:45, music and shows at 21:15 in the Lobby.",
      holleKicker: "EVERY EVENING · 1–24 DECEMBER", holleTitle: "Advent Calendar with Frau Holle", holleIntro: "Join Frau Holle at 20:45 every evening for a new short story and a little surprise. Share a warm and magical Advent moment with us.", holleDates: "1–24 December · Lobby", holleDaily: "Every evening", holleShort: "Frau Holle · Story & surprise",
      specialsKicker: "SPECIAL DECEMBER MOMENTS", specialsTitle: "Lights, stories and festive days", specialsIntro: "Special days are also marked in the programme. Further times and details will follow.",
      musicKicker: "EIGHT MUSICAL EVENINGS", musicTitle: "Live music in December", musicIntro: "Enjoy live music at 21:15 in the Lobby on these dates.",
      overviewKicker: "THE WHOLE MONTH AT A GLANCE", overviewTitle: "December programme board", overviewIntro: "Every evening from 8 to 31 December in one overview, matching the programme above.", posterTitle: "Your festive programme board", posterIntro: "The complete programme as one graphic. Open the board to enlarge it.", downloadPoster: "Download programme board", dateHeader: "Date", storyHeader: "20:45 · Frau Holle", eveningHeader: "21:15 · Evening programme", specialHeader: "Special day", previewOnly: "DESIGN PREVIEW · NOT LIVE", lobby: "Lobby", timeLabel: "TIME", today: "Tonight",
      liveMusic: "Live Music", danceShow: "Dance or Acrobatics Show", showTime: "SHOW TIME", liveMusicIntro: "Enjoy an atmospheric evening of live music in the Lobby.", danceShowIntro: "An evening of movement and performance: a dance or acrobatics show awaits. The exact performance will be announced later.", showTimeIntro: "Our evening programme in the Lobby. More show details will follow.",
      thirdAdvent: "Third Advent · The third candle", thirdAdventIntro: "We light the third candle on the Advent wreath, a glowing moment in the season. In the evening: live music.", fourthAdvent: "Fourth Advent · The fourth candle", fourthAdventIntro: "The fourth candle glows on the Advent wreath. Christmas is almost here. In the evening: live music.", christmasEve: "Christmas Eve", christmasEveIntro: "A festive Christmas evening: Frau Holle’s final Advent story at 20:45 and live music at 21:15.", christmasDay: "Christmas Day", christmasDayIntro: "Merry Christmas! Enjoy the festive atmosphere at Port Side. SHOW TIME is on the evening programme.", boxingDay: "Second Christmas Day", boxingDayIntro: "Another festive December evening, with a dance or acrobatics show at 21:15.", newYearEve: "New Year’s Eve", newYearEveIntro: "Welcoming the new year at Port Side. The special New Year’s Eve programme and its times will be announced later.",
      noStory: "—", storyShort: "Story & little surprise", detailsFollow: "Details to follow", daytimeDayOff: "Thursday is the daytime animation team’s day off. The listed evening programme still takes place.", posterHeading: "FESTIVE DECEMBER EVENINGS", posterRange: "8–31 DECEMBER 2026", dateRangeOne: "7–20 December", dateRangeTwo: "21 December–3 January", optionalSpecial: "Special day · Details to follow"
    },
    tr: {
      tableToggle: "Programı okunabilir tablo olarak göster",
      programmeKicker: "ARALIK · AKŞAM PROGRAMI", programmeTitle: "Aralık akşamlarımız", programmeIntro: "İki haftaya bir bakış: 20:45’te Frau Holle, 21:15’te Lobby’de canlı müzik ve gösteriler.",
      holleKicker: "HER AKŞAM · 1–24 ARALIK", holleTitle: "Frau Holle ile Advent Takvimi", holleIntro: "Frau Holle her akşam 20:45’te yeni bir kısa hikâye ve küçük bir sürprizle sizlerle. Advent’in sıcak atmosferini birlikte yaşayalım.", holleDates: "1–24 Aralık · Lobby", holleDaily: "Her akşam", holleShort: "Frau Holle · Hikâye ve sürpriz",
      specialsKicker: "ARALIĞIN ÖZEL ANLARI", specialsTitle: "Işıklar, hikâyeler ve özel günler", specialsIntro: "Özel günler programda da işaretli. İlave saatler ve ayrıntılar netleştikçe paylaşılacak.",
      musicKicker: "SEKİZ CANLI MÜZİK AKŞAMI", musicTitle: "Aralıkta canlı müzik", musicIntro: "Bu tarihlerde 21:15’te Lobby’de canlı müzikle buluşuyoruz.",
      overviewKicker: "TÜM AY TEK BAKIŞTA", overviewTitle: "Aralık program tablosu", overviewIntro: "8–31 Aralık arasındaki tüm akşamlar, yukarıdaki programla aynı bilgilerle tek tabloda.", posterTitle: "Görsel program panonuz", posterIntro: "Tüm akşam programı tek görselde. Büyütmek için tabloyu açın.", downloadPoster: "Program görselini indir", dateHeader: "Tarih", storyHeader: "20:45 · Frau Holle", eveningHeader: "21:15 · Akşam programı", specialHeader: "Özel gün", previewOnly: "TASARIM ÖNİZLEMESİ · HENÜZ CANLIDA DEĞİL", lobby: "Lobby", timeLabel: "SAAT", today: "Bu akşam",
      liveMusic: "Canlı Müzik", danceShow: "Dans veya Akrobasi Gösterisi", showTime: "SHOW TIME", liveMusicIntro: "Lobby’de canlı müzik eşliğinde keyifli bir akşam.", danceShowIntro: "Dans veya akrobasi gösterisiyle hareketli bir akşam sizleri bekliyor. Gösterinin ayrıntıları daha sonra duyurulacak.", showTimeIntro: "Lobby’de akşam programı. Gösterinin ayrıntıları daha sonra paylaşılacak.",
      thirdAdvent: "3. Advent · Üçüncü mum", thirdAdventIntro: "Advent çelenginin üçüncü mumunu yakıyoruz; Aralık akşamına sıcak bir ışık katıyoruz. Akşam programında canlı müzik var.", fourthAdvent: "4. Advent · Dördüncü mum", fourthAdventIntro: "Advent çelenginin dördüncü mumu yanıyor; Noel’e sayılı günler kaldı. Akşam programında canlı müzik var.", christmasEve: "Noel arifesi", christmasEveIntro: "Noel atmosferinde özel bir akşam: 20:45’te Frau Holle’nin son Advent hikâyesi, 21:15’te canlı müzik.", christmasDay: "Noel’in birinci günü", christmasDayIntro: "Mutlu Noeller! Port Side’da Noel’in sıcak atmosferini yaşayın. Akşam programında SHOW TIME var.", boxingDay: "Noel’in ikinci günü", boxingDayIntro: "Aralık ayının bir başka özel akşamı; 21:15’te dans veya akrobasi gösterisi.", newYearEve: "Yılbaşı gecesi", newYearEveIntro: "Port Side’da yeni yıla merhaba. Yılbaşı gecesine özel program ve saatleri daha sonra açıklanacak.",
      noStory: "—", storyShort: "Hikâye ve küçük sürpriz", detailsFollow: "Ayrıntılar paylaşılacak", daytimeDayOff: "Perşembe gündüz animasyonu izinlidir. Listelenen akşam programı devam eder.", posterHeading: "ARALIK AKŞAM PROGRAMI", posterRange: "8–31 ARALIK 2026", dateRangeOne: "7–20 Aralık", dateRangeTwo: "21 Aralık–3 Ocak", optionalSpecial: "Özel gün · Ayrıntılar paylaşılacak"
    },
    ru: {
      tableToggle: "Показать программу в виде таблицы",
      programmeKicker: "ДЕКАБРЬ · ВЕЧЕРНЯЯ ПРОГРАММА", programmeTitle: "Наши праздничные вечера", programmeIntro: "Две недели одним взглядом: госпожа Метелица в 20:45, музыка и шоу в 21:15 в лобби.",
      holleKicker: "КАЖДЫЙ ВЕЧЕР · 1–24 ДЕКАБРЯ", holleTitle: "Адвент-календарь с госпожой Метелицей", holleIntro: "Каждый вечер в 20:45 госпожа Метелица ждёт вас с новой короткой историей и маленьким сюрпризом. Проведём волшебные моменты Адвента вместе.", holleDates: "1–24 декабря · Лобби", holleDaily: "Каждый вечер", holleShort: "Госпожа Метелица · История и сюрприз",
      specialsKicker: "ОСОБЫЕ МОМЕНТЫ ДЕКАБРЯ", specialsTitle: "Огни, истории и праздники", specialsIntro: "Особые дни также отмечены в программе. Дополнительное время и подробности будут объявлены позже.",
      musicKicker: "ВОСЕМЬ МУЗЫКАЛЬНЫХ ВЕЧЕРОВ", musicTitle: "Живая музыка в декабре", musicIntro: "В эти даты ждём вас на живую музыку в 21:15 в лобби.",
      overviewKicker: "ВЕСЬ МЕСЯЦ ОДНИМ ВЗГЛЯДОМ", overviewTitle: "Декабрьская афиша", overviewIntro: "Все вечера с 8 по 31 декабря в одной таблице, совпадающей с программой выше.", posterTitle: "Ваша праздничная афиша", posterIntro: "Полная вечерняя программа одним изображением. Откройте афишу для увеличения.", downloadPoster: "Скачать афишу", dateHeader: "Дата", storyHeader: "20:45 · Госпожа Метелица", eveningHeader: "21:15 · Вечерняя программа", specialHeader: "Особый день", previewOnly: "МАКЕТ · ЕЩЁ НЕ ОПУБЛИКОВАН", lobby: "Лобби", timeLabel: "ВРЕМЯ", today: "Сегодня вечером",
      liveMusic: "Живая музыка", danceShow: "Танцевальное или акробатическое шоу", showTime: "SHOW TIME", liveMusicIntro: "Приятный вечер живой музыки в лобби.", danceShowIntro: "Вас ждёт танцевальное или акробатическое шоу. Конкретная программа выступления будет объявлена позже.", showTimeIntro: "Вечерняя программа в лобби. Подробности шоу будут объявлены позже.",
      thirdAdvent: "3-й Адвент · Третья свеча", thirdAdventIntro: "Зажигаем третью свечу на адвентском венке — тёплый момент декабря. Вечером: живая музыка.", fourthAdvent: "4-й Адвент · Четвёртая свеча", fourthAdventIntro: "На адвентском венке загорается четвёртая свеча. Рождество уже близко. Вечером: живая музыка.", christmasEve: "Сочельник", christmasEveIntro: "Праздничный рождественский вечер: последняя адвентская история госпожи Метелицы в 20:45 и живая музыка в 21:15.", christmasDay: "Первый день Рождества", christmasDayIntro: "С Рождеством! Насладитесь праздничной атмосферой Port Side. Вечером в программе SHOW TIME.", boxingDay: "Второй день Рождества", boxingDayIntro: "Ещё один праздничный декабрьский вечер с танцевальным или акробатическим шоу в 21:15.", newYearEve: "Новогодний вечер", newYearEveIntro: "Встреча нового года в Port Side. Особая новогодняя программа и её время будут объявлены позже.",
      noStory: "—", storyShort: "История и маленький сюрприз", detailsFollow: "Подробности позже", daytimeDayOff: "Четверг — выходной дневной команды анимации. Указанная вечерняя программа состоится.", posterHeading: "ПРАЗДНИЧНЫЕ ВЕЧЕРА ДЕКАБРЯ", posterRange: "8–31 ДЕКАБРЯ 2026", dateRangeOne: "7–20 декабря", dateRangeTwo: "21 декабря–3 января", optionalSpecial: "Особый день · Подробности позже"
    }
  };

  function parseDate(iso) {
    if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new TypeError("Use a date in YYYY-MM-DD format.");
    const date = new Date(iso + "T00:00:00Z");
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== iso) throw new RangeError("Invalid calendar date.");
    return date;
  }

  function dateKey(date) { return date.toISOString().slice(0, 10); }
  function eventForDate(iso) {
    const date = parseDate(iso);
    const music = MUSIC_DATES.includes(iso);
    const performance = !music && [2, 6].includes(date.getUTCDay());
    return Object.freeze({
      dateKey: iso,
      type: music ? "music" : performance ? "performance" : "show",
      titleKey: music ? "liveMusic" : performance ? "danceShow" : "showTime",
      descriptionKey: music ? "liveMusicIntro" : performance ? "danceShowIntro" : "showTimeIntro",
      time: "21:15", location: "Lobby",
      poster: music ? "show-sunday-live-music.jpg" : performance ? "december-dance-acrobatics.jpg" : "show-christmas-show-time-v2.jpg",
      holle: iso >= "2026-12-01" && iso <= "2026-12-24",
      special: SPECIAL_DATES[iso] || null
    });
  }

  function periodDates(index) {
    if (index !== 0 && index !== 1) throw new RangeError("Unknown programme period.");
    return Array.from({ length: 14 }, (_, day) => dateKey(new Date(Date.UTC(2026, 11, 7 + index * 14 + day))));
  }

  function currentDateKey() {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
    const get = type => parts.find(part => part.type === type).value;
    return `${get("year")}-${get("month")}-${get("day")}`;
  }
  const xml = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[char]));
  const language = () => Object.hasOwn(copy, document.documentElement.lang) ? document.documentElement.lang : "de";
  const text = key => copy[language()][key] || key;
  const shortDate = (iso, lang = language(), weekday = true) => new Intl.DateTimeFormat(lang, { timeZone: "UTC", ...(weekday ? { weekday: "short" } : {}), day: "numeric", month: "short" }).format(parseDate(iso));
  const longDate = (iso, lang = language()) => new Intl.DateTimeFormat(lang, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(parseDate(iso));

  function generatePosterSVG(lang = "de") {
    const t = copy[lang] || copy.de;
    const dates = Array.from({ length: 24 }, (_, index) => `2026-12-${String(index + 8).padStart(2, "0")}`);
    const wrap = (words, max = 33) => {
      const lines = [""];
      for (const word of words.split(" ")) {
        if ((lines.at(-1) + " " + word).trim().length > max && lines.at(-1)) lines.push(word);
        else lines[lines.length - 1] = (lines.at(-1) + " " + word).trim();
      }
      return lines;
    };
    const rows = dates.map((iso, index) => {
      const event = eventForDate(iso);
      const x = index < 12 ? 46 : 812;
      const y = 264 + (index % 12) * 85;
      const accent = event.type === "music" ? "#d9b967" : event.type === "performance" ? "#b8d4cc" : "#b7c3ba";
      const title = wrap(t[event.titleKey], lang === "ru" ? 29 : 34);
      const special = event.special ? t[event.special.titleKey] : "";
      const story = event.holle ? `20:45 · ${lang === "ru" ? "Госпожа Метелица" : "Frau Holle"}` : "";
      return `<g><rect x="${x}" y="${y}" width="742" height="77" rx="9" fill="${index % 2 ? "#173d32" : "#1d4539"}" stroke="${event.special ? "#a68a4b" : "#315b4a"}"/><rect x="${x}" y="${y + 12}" width="4" height="53" rx="2" fill="${accent}"/><text x="${x + 19}" y="${y + 29}" class="date">${xml(shortDate(iso, lang, true))}</text><text x="${x + 19}" y="${y + 55}" class="story">${xml(story)}</text><text x="${x + 230}" y="${y + 26}" class="event" fill="${accent}">${xml("21:15 · " + title[0])}${title[1] ? `<tspan x="${x + 230}" dy="21">${xml(title.slice(1).join(" "))}</tspan>` : ""}</text>${special ? `<text x="${x + 230}" y="${y + 65}" class="special">${xml(special)}</text>` : ""}</g>`;
    }).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1420" viewBox="0 0 1600 1420"><defs><radialGradient id="bg"><stop stop-color="#2c5745"/><stop offset="1" stop-color="#0d241c"/></radialGradient><style>text{font-family:Arial,sans-serif}.brand{font-size:22px;letter-spacing:6px;fill:#dac28b}.title{font-family:Georgia,serif;font-size:${lang === "ru" ? "49" : "58"}px;fill:#fff2d6}.sub{font-size:22px;fill:#d9e5da}.date{font-size:19px;font-weight:700;fill:#f3ebd5}.story{font-size:16px;fill:#ccd8ce}.event{font-size:20px;font-weight:700}.special{font-size:16px;fill:#e8cb87}.note{font-size:18px;fill:#c2d4c6}</style></defs><rect width="1600" height="1420" fill="url(#bg)"/><rect x="20" y="20" width="1560" height="1380" rx="22" fill="none" stroke="#b29658"/><text x="800" y="70" text-anchor="middle" class="brand">PORT SIDE RESORT HOTEL</text><text x="800" y="137" text-anchor="middle" class="title">${xml(t.posterHeading)}</text><text x="800" y="178" text-anchor="middle" class="brand">${xml(t.posterRange)}</text><text x="800" y="222" text-anchor="middle" class="sub">20:45 · ${xml(lang === "ru" ? "Госпожа Метелица" : "Frau Holle")} (1–24.12.)    |    21:15 · ${xml(t.eveningHeader.split("·").at(-1).trim())}    |    ${xml(t.lobby)}</text>${rows}<line x1="60" x2="1540" y1="1323" y2="1323" stroke="#9c874c"/><text x="800" y="1354" text-anchor="middle" class="note">${xml(t.daytimeDayOff)}</text><text x="800" y="1383" text-anchor="middle" class="note">31.12. · ${xml(t.newYearEve)} · ${xml(t.detailsFollow)}</text></svg>`;
  }

  let selectedDate = null;
  let posterObjectURL = null;
  function renderTonight() {
    const event = eventForDate(currentDateKey());
    const title = document.getElementById("tonightShowTitle");
    if (title) title.textContent = text(event.titleKey);
    const time = document.getElementById("tonightShowTime");
    if (time) time.textContent = event.time;
    const place = document.getElementById("tonightShowLocation");
    if (place) place.textContent = text("lobby");
    if (typeof setPoster === "function") setPoster(document.getElementById("tonightPoster"), event.poster);
  }

  function renderSchedule(period = 0) {
    const index = period === 1 ? 1 : 0;
    const grid = document.getElementById("showProgrammeGrid");
    if (!grid) return;
    const today = currentDateKey();
    grid.innerHTML = periodDates(index).map((iso, day) => {
      const event = eventForDate(iso);
      return `<button class="show-programme-card december-kind-${event.type}${event.type === "music" ? " december-card-live" : event.type === "performance" ? " december-card-dance" : ""}${iso === today ? " is-tonight" : ""}" type="button" data-december-date="${iso}" data-show-index="${day}" aria-label="${xml(longDate(iso) + ", " + event.time + " " + text(event.titleKey))}"><span class="programme-poster has-image" style="background-image:url('${event.poster}')"></span><span class="programme-card-body"><span class="programme-day-row"><span class="december-date">${xml(shortDate(iso))}</span>${iso === today ? `<span class="programme-tonight">${xml(text("today"))}</span>` : ""}</span><strong>${xml(text(event.titleKey))}</strong><span class="programme-time">${event.time}</span><span class="programme-location">${xml(text("lobby"))}</span>${event.holle ? `<span class="december-card-holle">20:45 · ${xml(text("holleShort"))}</span>` : ""}${event.special ? `<span class="december-card-special">${xml(text(event.special.titleKey))}</span>` : ""}</span></button>`;
    }).join("");
    ["week1Tab", "week2Tab"].forEach((id, tabIndex) => {
      const tab = document.getElementById(id);
      if (!tab) return;
      tab.textContent = text(tabIndex ? "dateRangeTwo" : "dateRangeOne");
      tab.classList.toggle("active", tabIndex === index);
      tab.setAttribute("aria-selected", String(tabIndex === index));
    });
    grid.querySelectorAll("[data-december-date]").forEach(card => card.addEventListener("click", () => openModal(index, Number(card.dataset.showIndex))));
  }

  function openModal(period, index) {
    const date = periodDates(period)[index];
    if (!date) return;
    const event = eventForDate(date);
    const modal = document.getElementById("showModal");
    if (!modal) return;
    selectedDate = date;
    document.getElementById("showModalDay").textContent = longDate(date);
    document.getElementById("showModalTitle").textContent = text(event.titleKey);
    const details = [text(event.descriptionKey)];
    if (event.holle) details.push(`20:45 · ${text("holleShort")}.`);
    if (event.special) details.push(text(event.special.descriptionKey));
    document.getElementById("showModalDescription").textContent = details.join(" ");
    document.getElementById("showModalDescription").hidden = false;
    document.getElementById("showModalTime").textContent = event.time;
    document.getElementById("showModalLocation").textContent = text("lobby");
    if (typeof setPoster === "function") setPoster(document.getElementById("showModalPoster"), event.poster);
    if (!modal.open) modal.showModal();
  }

  function renderSpecials() {
    const container = document.getElementById("decemberSpecials");
    if (container) container.innerHTML = Object.entries(SPECIAL_DATES).map(([date, special]) => {
      const image = special.candles === 3 ? "december-advent-third.jpg" : special.candles === 4 ? "december-advent-fourth.jpg" : "christmas-background-v2.jpg";
      return `<article class="december-special-card" data-special-date="${date}"><img src="${image}" alt="" loading="lazy"/><div class="december-special-copy"><span class="december-special-date">${xml(shortDate(date))}</span>${special.candles ? `<span class="december-candles" aria-label="${special.candles}">${"<i aria-hidden=\"true\"></i>".repeat(special.candles)}</span>` : ""}<h3>${xml(text(special.titleKey))}</h3><p>${xml(text(special.descriptionKey))}</p></div></article>`;
    }).join("");
    const chips = document.getElementById("decemberMusicDates");
    if (chips) chips.innerHTML = MUSIC_DATES.map(date => `<span class="december-music-date" data-music-date="${date}">${xml(shortDate(date))}</span>`).join("");
  }

  function renderOverview() {
    const container = document.getElementById("decemberFullTable");
    if (container) {
      const rows = Array.from({ length: 24 }, (_, index) => eventForDate(`2026-12-${String(index + 8).padStart(2, "0")}`));
      container.innerHTML = `<table class="december-overview-table"><thead><tr><th scope="col">${xml(text("dateHeader"))}</th><th scope="col">${xml(text("storyHeader"))}</th><th scope="col">${xml(text("eveningHeader"))}</th><th scope="col">${xml(text("specialHeader"))}</th></tr></thead><tbody>${rows.map(event => `<tr class="${event.type === "music" ? "is-live-music " : ""}${event.special ? "is-special-date" : ""}"><th scope="row">${xml(shortDate(event.dateKey))}</th><td>${xml(event.holle ? text("storyShort") : text("noStory"))}</td><td>${xml(text(event.titleKey))}</td><td>${xml(event.special ? text(event.special.titleKey) : "—")}</td></tr>`).join("")}</tbody></table>`;
    }
    const image = document.getElementById("decemberPosterImage");
    const download = document.getElementById("decemberPosterDownload");
    if (image || download) {
      const previousURL = posterObjectURL;
      posterObjectURL = URL.createObjectURL(new Blob([generatePosterSVG(language())], { type: "image/svg+xml;charset=utf-8" }));
      if (image) { image.src = posterObjectURL; image.alt = text("overviewTitle"); }
      if (download) { download.href = `december-programme-${language()}.png`; download.download = `Port-Side-Dezember-2026-${language()}.png`; }
      const open = document.getElementById("decemberPosterOpen");
      if (open) open.href = posterObjectURL;
      if (previousURL) URL.revokeObjectURL(previousURL);
    }
  }

  function renderAll() {
    document.querySelectorAll("[data-december-i18n]").forEach(element => { element.textContent = text(element.dataset.decemberI18n); });
    renderTonight();
    renderSchedule(typeof activeProgrammeWeek === "number" ? activeProgrammeWeek : 0);
    renderSpecials();
    renderOverview();
    const modal = document.getElementById("showModal");
    if (selectedDate && modal?.open) {
      const period = selectedDate >= "2026-12-21" ? 1 : 0;
      openModal(period, periodDates(period).indexOf(selectedDate));
    }
  }

  window.PortsideDecember = Object.freeze({ MUSIC_DATES, SPECIAL_DATES, eventForDate, periodDates, generatePosterSVG, renderTonight, renderSchedule, openModal, renderAll, translations: copy });
  if (!document.getElementById("showProgrammeGrid")) return;
  if (typeof activeProgrammeWeek !== "undefined") activeProgrammeWeek = currentDateKey() >= "2026-12-21" ? 1 : 0;
  window.addEventListener("portside:languagechange", renderAll);
  renderAll();
})();
