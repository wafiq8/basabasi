/* ============================================================
   Basa Basi Trip — cuaca & gelombang real time (Open-Meteo)
   Dipakai kartu pop-up di hero beranda + halaman /cuaca/
   (/en/weather/). Data diambil langsung dari browser pengunjung
   tiap halaman dibuka — situs statis, tanpa server.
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

  /* Kategori tinggi gelombang BMKG. */
  function waveStatus(m) {
    if (m == null || isNaN(m)) return null;
    if (m < 0.5) return { key: "tenang", label: EN ? "calm" : "tenang" };
    if (m < 1.25) return { key: "rendah", label: EN ? "low" : "rendah" };
    if (m < 2.5) return { key: "sedang", label: EN ? "moderate" : "sedang" };
    return { key: "tinggi", label: EN ? "high" : "tinggi" };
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
    var q = "latitude=" + d.lat + "&longitude=" + d.lon + "&forecast_days=7&timezone=" + encodeURIComponent(d.tz);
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
          var st = waveStatus(wave);
          setHtml(row, ".cw-icon", info.icon);
          setText(row, ".cw-temp", fmtTemp(cur.temperature_2m));
          setText(row, ".cw-wave", fmtWave(wave) + " m");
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
  function dayLabel(iso) {
    var parts = iso.split("-");
    var date = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    return new Intl.DateTimeFormat(EN ? "en-GB" : "id-ID", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }).format(date);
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
        var st = waveStatus(wave);

        setHtml(section, ".cw-now-icon", info.icon);
        setText(section, ".cw-now-label", info.label);
        setText(section, ".cw-now-temp", fmtTemp(cur.temperature_2m) + "C");
        setText(
          section,
          ".cw-now-wind",
          cur.wind_speed_10m == null ? "–" : Math.round(cur.wind_speed_10m) + (EN ? " km/h" : " km/jam")
        );
        setText(section, ".cw-now-wave", fmtWave(wave) + " m");
        setText(section, ".cw-today-wavemax", fmtWave(waveMaxToday) + " m");
        var stEl = section.querySelector(".cw-now-status");
        if (stEl && st) {
          stEl.textContent = st.label;
          stEl.className = "cw-now-status cw-status cw-" + st.key;
        }

        var tbody = section.querySelector(".cw-days");
        if (tbody && daily.time) {
          var html = "";
          for (var i = 0; i < daily.time.length; i++) {
            var di = weatherInfo(daily.weather_code[i]);
            var wmax = mDaily.wave_height_max ? mDaily.wave_height_max[i] : null;
            var dst = waveStatus(wmax);
            var rain = daily.precipitation_probability_max ? daily.precipitation_probability_max[i] : null;
            html +=
              "<tr>" +
              '<td class="cw-day">' + dayLabel(daily.time[i]) + "</td>" +
              '<td><span class="cw-icon">' + di.icon + '</span> <span class="cw-day-label">' + di.label + "</span></td>" +
              "<td>" + fmtTemp(daily.temperature_2m_min[i]) + "–" + fmtTemp(daily.temperature_2m_max[i]) + "</td>" +
              "<td>" + (rain == null ? "–" : Math.round(rain) + "%") + "</td>" +
              "<td>" + fmtWave(wmax) + " m</td>" +
              '<td>' + (dst ? '<span class="cw-status cw-' + dst.key + '">' + dst.label + "</span>" : "–") + "</td>" +
              "</tr>";
          }
          tbody.innerHTML = html;
        }
        var loading = section.querySelector(".cw-loading");
        if (loading) loading.remove();
        var body = section.querySelector(".cw-body");
        if (body) body.hidden = false;
      })
      .catch(function () {
        var loading = section.querySelector(".cw-loading");
        if (loading) loading.remove();
        var err = section.querySelector(".cw-error");
        if (err) err.hidden = false;
      });
  }

  function init() {
    initHeroCard();
    document.querySelectorAll("[data-cuaca-page]").forEach(initPageSection);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
