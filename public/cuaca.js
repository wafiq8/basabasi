/* ============================================================
   Basa Basi Trip — cuaca & gelombang real time (Open-Meteo)
   Dipakai kartu pop-up di hero beranda + halaman /cuaca/
   (/en/weather/). Data diambil langsung dari browser pengunjung
   tiap halaman dibuka — situs statis, tanpa server.
   Halaman cuaca menampilkan kalender prakiraan 14 hari per
   destinasi; tiap hari ada indikator kondisi laut gabungan
   gelombang + angin + hujan (lihat seaStatus).
   Halaman cuaca juga punya blok "Prakiraan resmi BMKG" 3 hari
   (initBmkgBlock): data dari /data/bmkg-cuaca.json hasil
   scripts/ambil-bmkg.mjs, cadangan langsung dari API BMKG.
   Kalau fetch gagal: kartu hero disembunyikan, halaman cuaca
   menampilkan pesan "data tidak tersedia". Tidak mengganggu JS lain.
   ============================================================ */
(function () {
  "use strict";

  var LANG = (document.documentElement.lang || "id").indexOf("en") === 0 ? "en" : "id";
  var EN = LANG === "en";

  var DESTS = {
    bajo: { lat: -8.496, lon: 119.887, tz: "Asia/Makassar" },
    kari: { lat: -5.873, lon: 110.425, tz: "Asia/Jakarta" },
  };

  /* Ikon SVG kecil (stroke currentColor), gaya sama dengan ikon situs. */
  function svg(inner) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
  }
  var SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  var CLOUD = '<path d="M17.5 19a4.5 4.5 0 0 0 .4-8.97A6 6 0 0 0 6.2 11.6 4 4 0 0 0 7 19h10.5z"/>';
  var ICONS = {
    sun: svg(SUN),
    partly: svg('<circle cx="8" cy="8" r="3"/><path d="M8 2v1.5M2 8h1.5M3.8 3.8l1 1M12.2 3.8l-1 1"/><path d="M19.5 20a3.8 3.8 0 0 0 .3-7.57A5 5 0 0 0 10 13.8 3.4 3.4 0 0 0 10.6 20h8.9z"/>'),
    cloud: svg(CLOUD),
    fog: svg('<path d="M17.5 15a4.5 4.5 0 0 0 .4-8.97A6 6 0 0 0 6.2 7.6 4 4 0 0 0 7 15h10.5z"/><path d="M5 18.5h14M7.5 21.5h9"/>'),
    drizzle: svg(CLOUD + '<path d="M8.5 21h.01M12.5 21h.01M16.5 21h.01"/>'),
    rain: svg(CLOUD + '<path d="M8 19.5l-1 2M12.5 19.5l-1 2M17 19.5l-1 2"/>'),
    snow: svg(CLOUD + '<path d="M8.5 20.5h.01M12.5 21.5h.01M16.5 20.5h.01"/>'),
    thunder: svg(CLOUD + '<path d="M12.5 16.5 10 20h3l-1.5 3"/>'),
  };

  /* Kode cuaca WMO -> ikon + label. */
  function weatherInfo(code) {
    var L = EN
      ? { clear: "Clear", partly: "Partly cloudy", cloud: "Cloudy", fog: "Fog", drizzle: "Drizzle", rain: "Rain", snow: "Snow", showers: "Heavy showers", thunder: "Thunderstorm" }
      : { clear: "Cerah", partly: "Berawan sebagian", cloud: "Berawan", fog: "Kabut", drizzle: "Gerimis", rain: "Hujan", snow: "Salju", showers: "Hujan deras", thunder: "Badai petir" };
    if (code === 0) return { icon: ICONS.sun, label: L.clear };
    if (code === 1 || code === 2) return { icon: ICONS.partly, label: L.partly };
    if (code === 3) return { icon: ICONS.cloud, label: L.cloud };
    if (code === 45 || code === 48) return { icon: ICONS.fog, label: L.fog };
    if (code >= 51 && code <= 57) return { icon: ICONS.drizzle, label: L.drizzle };
    if (code >= 61 && code <= 67) return { icon: ICONS.rain, label: L.rain };
    if (code >= 71 && code <= 77) return { icon: ICONS.snow, label: L.snow };
    if (code >= 80 && code <= 82) return { icon: ICONS.rain, label: L.showers };
    if (code >= 95 && code <= 99) return { icon: ICONS.thunder, label: L.thunder };
    return { icon: ICONS.cloud, label: L.cloud };
  }

  /* Indikator kondisi laut per hari — gabungan gelombang + angin + hujan.
     Bahasa deskriptif, bukan janji aman berlayar. Aturan (keputusan pemilik):
     - Gelombang tinggi (merah): gelombang maks > 1,25 m ATAU angin maks
       > 40 km/jam ATAU kode cuaca 95–99 (badai petir).
     - Laut tenang (hijau): gelombang maks < 0,5 m DAN angin maks < 20 km/jam
       DAN peluang hujan < 50% DAN kode cuaca bukan 65/67/82 (hujan lebat).
     - Berombak (kuning): selain itu.
     Nilai null tidak memicu merah dan tidak memenuhi syarat hijau. */
  function seaStatus(waveMax, windMax, rainProb, code) {
    if (waveMax == null && windMax == null && code == null) return null;
    var labels = EN
      ? { tenang: "Calm sea", berombak: "Choppy", tinggi: "High waves" }
      : { tenang: "Laut tenang", berombak: "Berombak", tinggi: "Gelombang tinggi" };
    if (
      (waveMax != null && waveMax > 1.25) ||
      (windMax != null && windMax > 40) ||
      (code != null && code >= 95 && code <= 99)
    ) {
      return { key: "tinggi", label: labels.tinggi };
    }
    if (
      waveMax != null && waveMax < 0.5 &&
      windMax != null && windMax < 20 &&
      rainProb != null && rainProb < 50 &&
      code !== 65 && code !== 67 && code !== 82
    ) {
      return { key: "tenang", label: labels.tenang };
    }
    return { key: "berombak", label: labels.berombak };
  }

  /* Status hari ini dari nilai harian indeks 0 (dipakai hero + "Status laut"). */
  function todayStatus(data) {
    var daily = data.forecast.daily || {};
    var mDaily = data.marine.daily || {};
    return seaStatus(
      mDaily.wave_height_max ? mDaily.wave_height_max[0] : null,
      daily.wind_speed_10m_max ? daily.wind_speed_10m_max[0] : null,
      daily.precipitation_probability_max ? daily.precipitation_probability_max[0] : null,
      daily.weather_code ? daily.weather_code[0] : null
    );
  }

  function fmtWave(m) {
    if (m == null || isNaN(m)) return "–";
    var s = m.toFixed(1);
    return EN ? s : s.replace(".", ",");
  }
  function fmtTemp(t) {
    return t == null || isNaN(t) ? "–" : Math.round(t) + "°";
  }

  function fetchJson(url) {
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 9000) : null;
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (d) {
        if (timer) clearTimeout(timer);
        if (d && d.error) throw new Error(d.reason || "API error");
        return d;
      })
      .catch(function (e) {
        if (timer) clearTimeout(timer);
        throw e;
      });
  }

  function loadDest(key) {
    var d = DESTS[key];
    var q = "latitude=" + d.lat + "&longitude=" + d.lon + "&forecast_days=14&timezone=" + encodeURIComponent(d.tz);
    var fc = fetchJson(
      "https://api.open-meteo.com/v1/forecast?" + q +
        "&current=temperature_2m,weather_code,wind_speed_10m" +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max"
    );
    var marine = fetchJson(
      "https://marine-api.open-meteo.com/v1/marine?" + q + "&current=wave_height&daily=wave_height_max"
    );
    return Promise.all([fc, marine]).then(function (res) {
      return { forecast: res[0], marine: res[1] };
    });
  }

  function setText(root, sel, text) {
    var el = root.querySelector(sel);
    if (el) el.textContent = text;
  }
  function setHtml(root, sel, html) {
    var el = root.querySelector(sel);
    if (el) el.innerHTML = html;
  }

  /* ── Kartu pop-up di hero beranda ── */
  function initHeroCard() {
    var card = document.getElementById("cuaca-hero");
    if (!card) return;
    var rows = card.querySelectorAll("[data-cuaca-dest]");
    var pending = rows.length;
    var shown = 0;
    rows.forEach(function (row) {
      var key = row.getAttribute("data-cuaca-dest");
      loadDest(key)
        .then(function (data) {
          var cur = data.forecast.current || {};
          var wave = data.marine.current ? data.marine.current.wave_height : null;
          var info = weatherInfo(cur.weather_code);
          var st = todayStatus(data);
          setHtml(row, ".cw-icon", info.icon);
          setText(row, ".cw-temp", fmtTemp(cur.temperature_2m));
          setText(row, ".cw-wave", wave == null ? "\u2013" : fmtWave(wave) + " m");
          var stEl = row.querySelector(".cw-status");
          if (stEl && st) {
            stEl.textContent = st.label;
            stEl.className = "cw-status cw-" + st.key;
          }
          shown++;
        })
        .catch(function () {
          row.remove();
        })
        .then(function () {
          if (--pending === 0 && shown > 0) {
            card.hidden = false;
            requestAnimationFrame(function () {
              card.classList.add("cw-show");
            });
          }
        });
    });
  }

  /* ── Halaman /cuaca/ ── */
  function calDayParts(iso) {
    var parts = iso.split("-");
    var date = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    var loc = EN ? "en-GB" : "id-ID";
    return {
      weekday: new Intl.DateTimeFormat(loc, { weekday: "short", timeZone: "UTC" }).format(date),
      day: +parts[2],
      month: new Intl.DateTimeFormat(loc, { month: "short", timeZone: "UTC" }).format(date),
      full: new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(date),
    };
  }

  function initPageSection(section) {
    var key = section.getAttribute("data-cuaca-dest");
    loadDest(key)
      .then(function (data) {
        var cur = data.forecast.current || {};
        var daily = data.forecast.daily || {};
        var mDaily = data.marine.daily || {};
        var wave = data.marine.current ? data.marine.current.wave_height : null;
        var waveMaxToday = mDaily.wave_height_max ? mDaily.wave_height_max[0] : null;
        var info = weatherInfo(cur.weather_code);
        var st = todayStatus(data);

        setHtml(section, ".cw-now-icon", info.icon);
        setText(section, ".cw-now-label", info.label);
        setText(section, ".cw-now-temp", fmtTemp(cur.temperature_2m) + "C");
        setText(
          section,
          ".cw-now-wind",
          cur.wind_speed_10m == null ? "–" : Math.round(cur.wind_speed_10m) + (EN ? " km/h" : " km/jam")
        );
        setText(section, ".cw-now-wave", wave == null ? "\u2013" : fmtWave(wave) + " m");
        setText(section, ".cw-today-wavemax", waveMaxToday == null ? "\u2013" : fmtWave(waveMaxToday) + " m");
        var stEl = section.querySelector(".cw-now-status");
        if (stEl && st) {
          stEl.textContent = st.label;
          stEl.className = "cw-now-status cw-status cw-" + st.key;
        }

        var cal = section.querySelector(".cw-calendar");
        if (cal && daily.time) {
          var html = "";
          for (var i = 0; i < daily.time.length; i++) {
            var di = weatherInfo(daily.weather_code[i]);
            var wmax = mDaily.wave_height_max ? mDaily.wave_height_max[i] : null;
            var dst = seaStatus(
              wmax,
              daily.wind_speed_10m_max ? daily.wind_speed_10m_max[i] : null,
              daily.precipitation_probability_max ? daily.precipitation_probability_max[i] : null,
              daily.weather_code[i]
            );
            var dp = calDayParts(daily.time[i]);
            var todayTag = i === 0 ? '<span class="cw-cal-today-tag">' + (EN ? "Today" : "Hari ini") + "</span>" : "";
            html +=
              '<div class="cw-cal-day' + (dst ? " cw-cal-" + dst.key : "") + (i === 0 ? " cw-cal-today" : "") +
              '" role="listitem" title="' + dp.full + (dst ? " — " + dst.label : "") + '">' +
              todayTag +
              '<span class="cw-cal-weekday">' + dp.weekday + "</span>" +
              '<span class="cw-cal-date">' + dp.day + " " + dp.month + "</span>" +
              '<span class="cw-icon">' + di.icon + "</span>" +
              '<span class="cw-cal-temp">' + fmtTemp(daily.temperature_2m_min[i]) + "–" + fmtTemp(daily.temperature_2m_max[i]) + "</span>" +
              '<span class="cw-cal-wave">' + (wmax == null ? "\u2013" : fmtWave(wmax) + " m") + "</span>" +
              (dst ? '<span class="cw-status cw-' + dst.key + '">' + dst.label + "</span>" : "") +
              "</div>";
          }
          cal.innerHTML = html;
        }
        var loading = section.querySelector(".cuaca-loading");
        if (loading) loading.remove();
        var body = section.querySelector(".cw-body");
        if (body) body.hidden = false;
      })
      .catch(function () {
        var loading = section.querySelector(".cuaca-loading");
        if (loading) loading.remove();
        var err = section.querySelector(".cuaca-error");
        if (err) err.hidden = false;
      });
  }

  /* ── Blok "Prakiraan resmi BMKG" (3 hari, per 3 jam) di halaman /cuaca/ ──
     Sumber utama: /data/bmkg-cuaca.json, ditulis scripts/ambil-bmkg.mjs saat deploy
     (terjadwal 2x sehari). Kalau file itu tidak ada / destinasinya kosong / datanya
     basi (> 36 jam), coba ambil langsung dari API BMKG di browser. Kalau dua-duanya
     gagal, blok tetap tersembunyi — bagian Open-Meteo tidak terpengaruh. */
  var BMKG_API = "https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=";
  var DESTS_BMKG = { bajo: "53.15.05.1025", kari: "33.20.10.2001" }; // sama dengan scripts/ambil-bmkg.mjs
  var BMKG_BASI_MS = 36 * 3600 * 1000;
  var bmkgFilePromise = null;

  /* Sama dengan ringkas() di scripts/ambil-bmkg.mjs. */
  function normalizeBmkg(json) {
    var blok = json && json.data && json.data[0];
    if (!blok || !blok.cuaca) throw new Error("format BMKG");
    var lok = blok.lokasi || json.lokasi || {};
    var slots = [];
    var analysis = null;
    blok.cuaca.forEach(function (hari) {
      (hari || []).forEach(function (s) {
        if (!s || !s.utc_datetime || !s.local_datetime) return;
        if (!analysis && s.analysis_date) analysis = s.analysis_date;
        slots.push({
          utc: s.utc_datetime, local: s.local_datetime,
          t: s.t == null ? null : s.t, hu: s.hu == null ? null : s.hu,
          code: s.weather == null ? null : s.weather,
          desc: s.weather_desc || "", desc_en: s.weather_desc_en || "",
          ws: s.ws == null ? null : s.ws, wd: s.wd || "",
        });
      });
    });
    if (!slots.length) throw new Error("BMKG kosong");
    return { adm4: lok.adm4 || null, desa: lok.desa || null, kotkab: lok.kotkab || null, analysis_date: analysis, slots: slots };
  }

  /* "2026-12-09 06:00:00" (UTC) -> milidetik. */
  function utcMs(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(s || "");
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : NaN;
  }

  function bmkgFresh(d) {
    if (!d || !d.slots || !d.slots.length) return false;
    var a = utcMs(d.analysis_date);
    if (!isNaN(a)) return Date.now() - a < BMKG_BASI_MS;
    /* Tanpa analysis_date: anggap segar kalau masih ada slot ke depan. */
    return utcMs(d.slots[d.slots.length - 1].utc) > Date.now();
  }

  function loadBmkg(key) {
    if (!bmkgFilePromise) {
      bmkgFilePromise = fetchJson("/data/bmkg-cuaca.json").catch(function () { return null; });
    }
    return bmkgFilePromise.then(function (file) {
      var d = file && file.dest ? file.dest[key] : null;
      if (bmkgFresh(d)) return d;
      return fetchJson(BMKG_API + DESTS_BMKG[key]).then(normalizeBmkg);
    });
  }

  /* Ikon BMKG ditentukan dari DESKRIPSI cuaca (weather_desc), bukan kode angka:
     di data live, kode BMKG tidak cocok dengan tabel kode yang umum dipakai
     (mis. "Cerah" dan "Hujan Ringan" dapat ikon salah). Kode cuma cadangan. */
  function bmkgIcon(code, desc) {
    var t = (desc || "").toLowerCase();
    if (t.indexOf("petir") >= 0 || t.indexOf("thunder") >= 0) return ICONS.thunder;
    if (t.indexOf("ringan") >= 0 || t.indexOf("light rain") >= 0 || t.indexOf("drizzle") >= 0) return ICONS.drizzle;
    if (t.indexOf("hujan") >= 0 || t.indexOf("rain") >= 0) return ICONS.rain;
    if (t.indexOf("kabut") >= 0 || t.indexOf("kabur") >= 0 || t.indexOf("asap") >= 0 || t.indexOf("fog") >= 0 || t.indexOf("haze") >= 0 || t.indexOf("smoke") >= 0) return ICONS.fog;
    if (t.indexOf("cerah berawan") >= 0 || t.indexOf("partly") >= 0 || t.indexOf("mostly clear") >= 0) return ICONS.partly;
    if (t.indexOf("berawan") >= 0 || t.indexOf("cloud") >= 0 || t.indexOf("overcast") >= 0) return ICONS.cloud;
    if (t.indexOf("cerah") >= 0 || t.indexOf("sunny") >= 0 || t.indexOf("clear") >= 0) return ICONS.sun;
    var c = code == null ? null : +code;
    if (c === 95 || c === 97) return ICONS.thunder;
    if (c >= 60 && c <= 80) return ICONS.rain;
    if (c === 0 || c === 100) return ICONS.sun;
    return ICONS.cloud;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }

  function renderBmkg(block, d, tz) {
    var now = Date.now();
    /* Buang slot yang sudah lewat (beri toleransi 90 menit untuk slot yang sedang berjalan). */
    var slots = d.slots.filter(function (s) { return utcMs(s.utc) > now - 90 * 60 * 1000; });
    if (!slots.length) throw new Error("BMKG basi");

    var days = [];
    var byDate = {};
    slots.forEach(function (s) {
      var date = s.local.slice(0, 10);
      if (!byDate[date]) { byDate[date] = []; days.push(date); }
      byDate[date].push(s);
    });

    var tzLabel = tz === "Asia/Makassar" ? "WITA" : "WIB";
    var html = "";
    days.slice(0, 3).forEach(function (date) {
      var dp = calDayParts(date);
      html += '<div class="bmkg-day"><div class="bmkg-day-name">' + esc(dp.full) + '</div><div class="bmkg-slots" role="list">';
      byDate[date].forEach(function (s) {
        var desc = EN ? (s.desc_en || s.desc) : (s.desc || s.desc_en);
        var hour = s.local.slice(11, 16).replace(":", EN ? ":" : ".");
        var wind = s.ws == null ? "" : Math.round(s.ws) + (EN ? " km/h" : " km/jam") + (s.wd ? " " + esc(s.wd) : "");
        html +=
          '<div class="bmkg-slot" role="listitem" title="' + esc(dp.full + " " + hour + " " + tzLabel + " — " + desc) + '">' +
          '<span class="bmkg-hour">' + hour + "</span>" +
          '<span class="cw-icon">' + bmkgIcon(s.code, s.desc || s.desc_en) + "</span>" +
          '<span class="bmkg-temp">' + fmtTemp(s.t) + "</span>" +
          '<span class="bmkg-desc">' + esc(desc) + "</span>" +
          (wind ? '<span class="bmkg-wind">' + wind + "</span>" : "") +
          "</div>";
      });
      html += "</div></div>";
    });
    block.querySelector(".bmkg-days").innerHTML = html;

    var meta = block.querySelector(".bmkg-meta");
    if (meta) {
      var place = d.desa ? (EN ? "Village/ward: " : "Desa/kel. ") + d.desa : "";
      var upd = "";
      var a = utcMs(d.analysis_date);
      if (!isNaN(a)) {
        upd = (EN ? "issued " : "dirilis ") + new Intl.DateTimeFormat(EN ? "en-GB" : "id-ID", {
          day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: tz,
        }).format(new Date(a)) + " " + tzLabel;
      }
      meta.textContent = [place, (EN ? "times in " : "jam ") + tzLabel, upd].filter(Boolean).join(" · ");
    }
    block.hidden = false;
  }

  function initBmkgBlock(section) {
    var block = section.querySelector("[data-bmkg]");
    if (!block) return;
    var key = section.getAttribute("data-cuaca-dest");
    if (!DESTS_BMKG[key]) return;
    loadBmkg(key)
      .then(function (d) { renderBmkg(block, d, DESTS[key].tz); })
      .catch(function () { block.hidden = true; });
  }

  function init() {
    initHeroCard();
    document.querySelectorAll("[data-cuaca-page]").forEach(function (section) {
      initPageSection(section);
      initBmkgBlock(section);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
