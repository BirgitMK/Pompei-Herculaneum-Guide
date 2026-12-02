/* Pompeji & Herculaneum guide — prototype
   Content: content/stops.json. Audio: audio/<lang>/<stop-id>.mp3 (falls back to the phone's voice). */
(() => {
  "use strict";

  // ---------- UI strings ----------
  const T = {
    de: {
      refreshing: (d, n) => `Lädt neu … ${d} von ${n}`, refreshFail: "Neu laden nicht möglich. Bitte mit dem Internet verbinden und erneut versuchen.",
      introSub: "Ein Bild- und Audioführer, der Sie von Station zu Station begleitet.", choose: "Wohin geht es?",
      stopsN: n => `${n} Stationen`, youAreHere: "Sie sind hier", howTo: "So funktioniert der Führer", credits: "Bildnachweise und Quellen", home: "Startseite",
      howHtml: `<ol class="steps">
<li><b>Vor dem Besuch:</b> Öffnen Sie den Führer einmal im WLAN und wählen Sie Ihre Sprache. Texte, Fotos und Audio werden dann auf dem Telefon gespeichert, und der Führer funktioniert auch ohne Netz. Unten auf der Startseite sehen Sie, ob alles bereit ist.</li>
<li><b>Auf den Startbildschirm legen:</b> Wählen Sie im Browsermenü „Zum Home-Bildschirm“. Dann öffnet sich der Führer wie eine App.</li>
<li><b>Vor Ort:</b> Wählen Sie Pompeji oder Herculaneum und erlauben Sie den Zugriff auf Ihren Standort. Der rote Pfeil unten zeigt zur nächsten Station und nennt die Entfernung.</li>
<li><b>An einer Station:</b> Sobald Sie ankommen, öffnet sich die Station von selbst. Sie hören eine kurze Geschichte von etwa einer Minute; unter „Mehr erfahren“ folgt eine Vertiefung mit Literatur.</li>
<li><b>Frei wählen:</b> „Alle Stationen“ zeigt die Liste nach Entfernung. Ist eine Station gesperrt, schalten Sie dort „Heute geöffnet“ aus; der Pfeil überspringt sie dann.</li>
<li><b>Zu Hause ausprobieren:</b> Schalten Sie in den Einstellungen die Simulation ein und tippen Sie auf die Karte, um Ihren Standort zu setzen.</li>
</ol>
<p>Öffnungszeiten und Sperrungen ändern sich oft. Bitte prüfen Sie vor dem Besuch die Seiten der Archäologischen Parks: <a href="https://pompeiisites.org" target="_blank" rel="noopener">Pompeji</a> · <a href="https://ercolano.cultura.gov.it" target="_blank" rel="noopener">Herculaneum</a>.</p>`,
      creditsIntro: "Die Fotos stammen von den genannten Fotografinnen und Fotografen, überwiegend über Wikimedia Commons.",
      creditsOther: "Karte: © OpenStreetMap-Mitwirkende. Stimmen: KI-Sprachausgabe (OpenAI). Schrift: Atkinson Hyperlegible (Braille Institute).",
      nearest: "Nächste Station", here: "Sie sind hier", noPos: "Warte auf Ihre Position …",
      noStops: "Noch keine Stationen für diesen Ort", allStops: "Alle Stationen", hideList: "Liste schließen",
      listTitle: "Stationen nach Entfernung", openToday: "Heute geöffnet",
      settings: "Einstellungen", autoPlay: "Audio automatisch starten, wenn ich ankomme",
      wakeLock: "Bildschirm eingeschaltet lassen", sim: "Simulation: Position durch Tippen auf die Karte",
      simHint: "Zum Testen zu Hause. GPS wird ignoriert, solange die Simulation an ist.",
      compass: "Kompass aktivieren", compassOn: "Kompass aktiv", compassNone: "Kein Kompass verfügbar",
      refresh: "Inhalte neu laden", refreshed: "Inhalte werden neu geladen …",
      resetOpen: "Alle Stationen wieder als geöffnet markieren", close: "Fertig",
      offlineOk: "Offline bereit: alle Inhalte sind gespeichert", offlineNo: "Noch nicht offline verfügbar. Einmal mit WLAN öffnen.",
      offlinePartial: n => `Offline bereit, ${n} Audiodateien fehlen noch`,
      gpsOk: acc => `GPS aktiv, Genauigkeit ca. ${acc} m`, gpsWait: "GPS: warte auf Signal", gpsDenied: "GPS nicht erlaubt. Bitte Ortung für diese Seite freigeben.",
      gpsSim: "Simulation aktiv", voiceRec: "Aufnahme", voiceTts: "Vorschau mit Gerätestimme",
      noPhoto: "Noch kein Foto", far: "Sie sind nicht in der Nähe einer Ausgrabungsstätte. Simulation in den Einstellungen.",
      north: "Karte genordet", more: "Mehr erfahren", listenMore: "▶︎ Diesen Teil anhören", moreShort: "Vertiefung", route: "Weg in Google Maps anzeigen", unverified: "Koordinaten noch ungeprüft", play: "Abspielen", pause: "Pause", language: "Sprache"
    },
    en: {
      refreshing: (d, n) => `Reloading … ${d} of ${n}`, refreshFail: "Could not reload. Please connect to the internet and try again.",
      introSub: "A picture and audio guide that takes you from stop to stop.", choose: "Where are you going?",
      stopsN: n => `${n} stops`, youAreHere: "You are here", howTo: "How the guide works", credits: "Photo credits and sources", home: "Start page",
      howHtml: `<ol class="steps">
<li><b>Before your visit:</b> Open the guide once on wifi and choose your language. Texts, photos and audio are then stored on your phone, and the guide works without a connection. The bottom of the start page shows whether everything is ready.</li>
<li><b>Add it to your home screen:</b> Choose “Add to Home Screen” in your browser menu. The guide then opens like an app.</li>
<li><b>On site:</b> Choose Pompeii or Herculaneum and allow access to your location. The red arrow at the bottom points to the nearest stop and shows the distance.</li>
<li><b>At a stop:</b> As soon as you arrive, the stop opens by itself. You hear a short story of about a minute; “Read more” adds an in-depth section with literature.</li>
<li><b>Choose freely:</b> “All stops” shows the list by distance. If a stop is closed, switch off “Open today” there, and the arrow will skip it.</li>
<li><b>Try it at home:</b> Turn on simulation in the settings and tap the map to set your position.</li>
</ol>
<p>Opening hours and closures change often. Please check the archaeological parks’ websites before your visit: <a href="https://pompeiisites.org" target="_blank" rel="noopener">Pompeii</a> · <a href="https://ercolano.cultura.gov.it" target="_blank" rel="noopener">Herculaneum</a>.</p>`,
      creditsIntro: "The photos are by the photographers named, mostly via Wikimedia Commons.",
      creditsOther: "Map: © OpenStreetMap contributors. Voices: AI speech (OpenAI). Font: Atkinson Hyperlegible (Braille Institute).",
      nearest: "Nearest stop", here: "You are here", noPos: "Waiting for your position …",
      noStops: "No stops for this site yet", allStops: "All stops", hideList: "Close list",
      listTitle: "Stops by distance", openToday: "Open today",
      settings: "Settings", autoPlay: "Start audio automatically when I arrive",
      wakeLock: "Keep screen on", sim: "Simulation: set position by tapping the map",
      simHint: "For testing at home. GPS is ignored while simulation is on.",
      compass: "Turn on compass", compassOn: "Compass on", compassNone: "No compass available",
      refresh: "Reload content", refreshed: "Reloading content …",
      resetOpen: "Mark all stops as open again", close: "Done",
      offlineOk: "Offline ready: all content is saved", offlineNo: "Not yet available offline. Open once on wifi.",
      offlinePartial: n => `Offline ready, ${n} audio files still missing`,
      gpsOk: acc => `GPS on, accuracy about ${acc} m`, gpsWait: "GPS: waiting for signal", gpsDenied: "Location not allowed. Please allow location for this site.",
      gpsSim: "Simulation on", voiceRec: "Recording", voiceTts: "Preview with device voice",
      noPhoto: "No photo yet", far: "You are not near either site. Use simulation in settings.",
      north: "Map north-up", more: "Read more", listenMore: "▶︎ Listen to this part", moreShort: "In depth", route: "Show directions in Google Maps", unverified: "coordinates not yet checked", play: "Play", pause: "Pause", language: "Language"
    },
    la: {
      refreshing: (d, n) => `Denuo onerantur … ${d} ex ${n}`, refreshFail: "Denuo onerari non potest. Quaeso cum interrete coniunge et iterum tempta.",
      introSub: "Dux imaginibus et voce, qui te a statione ad stationem comitatur.", choose: "Quo tendis?",
      stopsN: n => `${n} stationes`, youAreHere: "Hic es", howTo: "Quomodo dux utendus sit", credits: "Auctores imaginum et fontes", home: "Pagina prima",
      howHtml: `<ol class="steps">
<li><b>Ante visitationem:</b> Ducem semel cum WLAN aperi et linguam elige. Tum verba, imagines, voces in telephono servantur, et dux etiam sine rete operatur. In ima pagina prima vides an omnia parata sint.</li>
<li><b>In tabulam primam pone:</b> In indice navigatri elige „Ad tabulam primam adde“. Tum dux ut applicatio aperitur.</li>
<li><b>In loco:</b> Pompeios aut Herculaneum elige et situm tuum cognosci permitte. Sagitta rubra infra ad stationem proximam monstrat et distantiam indicat.</li>
<li><b>Ad stationem:</b> Cum advenis, statio sponte aperitur. Fabulam brevem circiter unius minutae audis; sub „Plura cognosce“ sequitur pars altior cum libris.</li>
<li><b>Libere elige:</b> „Omnes stationes“ indicem ordine distantiae ostendit. Si statio clausa est, ibi „Hodie patet“ exstingue; sagitta eam tum praeterit.</li>
<li><b>Domi experire:</b> In optionibus simulationem excita et tabulam tange ut situm tuum ponas.</li>
</ol>
<p>Horae aditus et clausurae saepe mutantur. Ante visitationem paginas parcorum archaeologicorum inspice: <a href="https://pompeiisites.org" target="_blank" rel="noopener">Pompeii</a> · <a href="https://ercolano.cultura.gov.it" target="_blank" rel="noopener">Herculaneum</a>.</p>`,
      creditsIntro: "Imagines a photographis nominatis factae sunt, plerumque per Wikimedia Commons.",
      creditsOther: "Tabula: © OpenStreetMap. Voces: loquela artificiosa (OpenAI). Litterae: Atkinson Hyperlegible (Braille Institute).",
      nearest: "Statio proxima", here: "Hic es", noPos: "Situm tuum exspecto …",
      noStops: "Nullae adhuc stationes huius loci", allStops: "Omnes stationes", hideList: "Indicem claude",
      listTitle: "Stationes ordine distantiae", openToday: "Hodie patet",
      settings: "Optiones", autoPlay: "Recitationem sponte incipe cum advenio",
      wakeLock: "Lumen tabellae serva", sim: "Simulatio: situm tabulam tangendo pone",
      simHint: "Ad probandum domi. GPS neglegitur dum simulatio agitur.",
      compass: "Acum magneticam excita", compassOn: "Acus magnetica agit", compassNone: "Acus magnetica deest",
      refresh: "Res denuo onera", refreshed: "Res denuo onerantur …",
      resetOpen: "Omnes stationes rursus patentes nota", close: "Factum",
      offlineOk: "Sine rete paratum: omnia servata sunt", offlineNo: "Nondum sine rete paratum. Semel cum WLAN aperi.",
      offlinePartial: n => `Sine rete paratum, ${n} fasciculi soni adhuc desunt`,
      gpsOk: acc => `GPS agit, accuratio circiter ${acc} m`, gpsWait: "GPS: signum exspecto", gpsDenied: "Situs non permissus. Quaeso situm huic paginae permitte.",
      gpsSim: "Simulatio agit", voiceRec: "Recitatio", voiceTts: "Praegustatio voce instrumenti",
      noPhoto: "Nulla adhuc imago", far: "Neutri loco propinquus es. Simulationem in optionibus adhibe.",
      north: "Tabula ad septentriones versa", unverified: "situs nondum probatus", route: "Iter in Google Maps ostende",
      more: "Plura cognosce", listenMore: "▶︎ Hanc partem audi", moreShort: "Altius", language: "Lingua",
      play: "Incipe", pause: "Siste"
    }
  };

  // ---------- State ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("guide." + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("guide." + k, JSON.stringify(v)); } catch {} }
  };
  const S = {
    data: null,
    lang: store.get("lang", (navigator.language || "de").startsWith("de") ? "de" : "en"),
    site: store.get("site", "pompeii"),
    autoPlay: store.get("autoPlay", false),
    wakeLock: store.get("wakeLock", true),
    sim: store.get("sim", false),
    closed: new Set(store.get("closed", [])),
    played: new Set(),          // stops auto-played this session
    pos: null,                  // {lat, lon, acc}
    gpsState: "wait",
    heading: null,              // degrees from north, or null
    shown: null,                // stop id shown in card
    part: "main",               // which audio part is loaded: "main" | "more"
    candidate: null, candidateSince: 0,
    listOpen: false,
    lock: null
  };
  const DWELL_MS = 4000, DWELL_SIM_MS = 600, EXIT_FACTOR = 1.6, SITE_RADIUS_M = 2500;

  const $ = id => document.getElementById(id);
  const t = k => T[S.lang][k];

  // ---------- Geometry ----------
  const R = 6371000, rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  function dist(a, b) {
    const dLat = rad(b[0] - a[0]), dLon = rad(b[1] - a[1]);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function bearing(a, b) {
    const y = Math.sin(rad(b[1] - a[1])) * Math.cos(rad(b[0]));
    const x = Math.cos(rad(a[0])) * Math.sin(rad(b[0])) - Math.sin(rad(a[0])) * Math.cos(rad(b[0])) * Math.cos(rad(b[1] - a[1]));
    return (deg(Math.atan2(y, x)) + 360) % 360;
  }
  const fmtDist = m => m < 1000 ? `${Math.round(m / 5) * 5} m` : `${(m / 1000).toFixed(1).replace(".", S.lang === "de" ? "," : ".")} km`;

  // ---------- Map ----------
  let map, userDot, userAcc, layers = {};
  function initMap() {
    map = L.map("map", { zoomControl: false, attributionControl: true });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, maxNativeZoom: 19,
      attribution: "© OpenStreetMap"
    }).addTo(map);
    map.on("click", e => { if (S.sim) setPosition(e.latlng.lat, e.latlng.lng, 5); });
    userAcc = L.circle([0, 0], { radius: 1, color: "#1D6FD1", weight: 1, fillOpacity: .12, interactive: false });
    userDot = L.circleMarker([0, 0], { radius: 8, color: "#fff", weight: 3, fillColor: "#1D6FD1", fillOpacity: 1, interactive: false });
  }
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function drawStops() {
    Object.values(layers).forEach(l => l.remove());
    layers = {};
    const red = cssVar("--cinnabar"), grey = cssVar("--closed");
    siteStops().forEach(s => {
      const closed = S.closed.has(s.id);
      const g = L.layerGroup();
      L.circle(s.coords, { radius: s.radius, color: closed ? grey : red, weight: 1, dashArray: "4 4", fillOpacity: .06, interactive: false }).addTo(g);
      L.circleMarker(s.coords, { radius: 9, color: "#fff", weight: 2, fillColor: closed ? grey : red, fillOpacity: 1 })
        .bindTooltip(s.title[S.lang], { permanent: map.getZoom() >= 17, direction: "right", offset: [10, 0], className: "stop-label" })
        .on("click", ev => { L.DomEvent.stopPropagation(ev); showStop(s.id, false); })
        .addTo(g);
      g.addTo(map);
      layers[s.id] = g;
    });
  }

  // ---------- Data helpers ----------
  const stopById = id => S.data.stops.find(s => s.id === id);
  const siteStops = () => S.data.stops.filter(s => s.site === S.site);

  // ---------- Position ----------
  let watchId = null;
  function startGps() {
    if (!("geolocation" in navigator)) { S.gpsState = "denied"; renderStatus(); return; }
    if (watchId !== null) return;
    watchId = navigator.geolocation.watchPosition(
      p => { if (!S.sim) { S.gpsState = "ok"; setPosition(p.coords.latitude, p.coords.longitude, p.coords.accuracy); } },
      err => { S.gpsState = err.code === 1 ? "denied" : "wait"; renderStatus(); },
      { enableHighAccuracy: true, maximumAge: 2000, timeout: 20000 }
    );
  }
  let firstFix = true;
  function setPosition(lat, lon, acc) {
    S.pos = { lat, lon, acc: Math.max(1, Math.round(acc)) };
    userAcc.setLatLng([lat, lon]).setRadius(acc);
    userDot.setLatLng([lat, lon]);
    if (!map.hasLayer(userDot)) { userAcc.addTo(map); userDot.addTo(map); }
    autoSelectSite();
    if (firstFix && !S.sim && Object.values(S.data.sites).every(site => dist([lat, lon], site.center) > SITE_RADIUS_M)) showBanner(t("far"));
    if (firstFix && !S.sim) { firstFix = false; map.setView([lat, lon], 18); }
    evaluate();
    renderStatus();
  }
  function autoSelectSite() {
    const here = [S.pos.lat, S.pos.lon];
    for (const [key, site] of Object.entries(S.data.sites)) {
      if (key !== S.site && dist(here, site.center) < SITE_RADIUS_M) { setSite(key, false); return; }
    }
  }

  // ---------- Geofencing ----------
  function evaluate() {
    renderNav();
    if (!S.pos) return;
    const here = [S.pos.lat, S.pos.lon];
    const inside = siteStops()
      .filter(s => !S.closed.has(s.id))
      .map(s => ({ s, d: dist(here, s.coords) }))
      .filter(x => x.d <= x.s.radius + Math.min(S.pos.acc, 15) * 0.5)
      .sort((a, b) => a.d / a.s.radius - b.d / b.s.radius)[0];

    // Stay with the shown stop until clearly outside it (hysteresis)
    if (S.shown) {
      const cur = stopById(S.shown);
      if (cur && cur.site === S.site && dist(here, cur.coords) <= cur.radius * EXIT_FACTOR && (!inside || inside.s.id === S.shown)) {
        S.candidate = null; return;
      }
    }
    if (!inside) { S.candidate = null; return; }
    if (S.candidate !== inside.s.id) { S.candidate = inside.s.id; S.candidateSince = Date.now(); }
  }
  setInterval(() => {
    if (!S.candidate || S.candidate === S.shown) return;
    if (Date.now() - S.candidateSince >= (S.sim ? DWELL_SIM_MS : DWELL_MS)) {
      const id = S.candidate; S.candidate = null;
      showStop(id, true);
    }
  }, 500);

  // ---------- Navigation strip ----------
  function nearestStop(exclude) {
    if (!S.pos) return null;
    const here = [S.pos.lat, S.pos.lon];
    return siteStops().filter(s => !S.closed.has(s.id) && s.id !== exclude)
      .map(s => ({ s, d: dist(here, s.coords) }))
      .sort((a, b) => a.d - b.d)[0] || null;
  }
  function renderNav() {
    const wrap = document.querySelector(".arrow-wrap");
    const arrow = $("arrow");
    if (!siteStops().length) {
      $("navLabel").textContent = S.data.sites[S.site].name[S.lang];
      $("navTitle").textContent = t("noStops"); $("navDist").textContent = "";
      wrap.classList.add("no-target"); return;
    }
    if (!S.pos) {
      $("navLabel").textContent = t(S.sim ? "gpsSim" : "nearest");
      $("navTitle").textContent = t("noPos"); $("navDist").textContent = "";
      wrap.classList.add("no-target"); return;
    }
    // Target: the shown stop if not yet there, otherwise the nearest one
    const here = [S.pos.lat, S.pos.lon];
    const shown = S.shown && stopById(S.shown);
    // Point to the shown stop until you reach it; once there, point on to the nearest other stop
    let target, d;
    if (shown && shown.site === S.site && dist(here, shown.coords) > shown.radius) { target = shown; d = dist(here, shown.coords); }
    else { const n = nearestStop(shown && dist(here, shown.coords) <= shown.radius ? shown.id : null); if (!n) return; target = n.s; d = n.d; }
    const arrived = d <= target.radius;
    wrap.classList.toggle("no-target", false);
    $("navLabel").textContent = arrived ? t("here") : (target.id === S.shown ? target.address : t("nearest")) + (S.heading === null && !arrived ? ` · ${t("north")}` : "");
    $("navTitle").textContent = target.title[S.lang];
    $("navDist").textContent = arrived ? "" : fmtDist(d);
    const b = bearing(here, target.coords);
    const rot = S.heading === null ? b : b - S.heading;
    arrow.style.transform = arrived ? "scale(.6)" : `rotate(${rot}deg)`;
    $("navStrip").dataset.target = target.id;
  }

  // ---------- Compass ----------
  let compassActive = false;
  function onOrientation(e) {
    let h = null;
    if (typeof e.webkitCompassHeading === "number") h = e.webkitCompassHeading;
    else if (e.absolute && typeof e.alpha === "number") h = 360 - e.alpha;
    if (h === null) return;
    const so = (screen.orientation && screen.orientation.angle) || 0;
    S.heading = (h + so + 360) % 360;
    if (!compassActive) { compassActive = true; renderSettings(); }
    renderNav();
  }
  async function enableCompass() {
    try {
      if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
        const r = await DeviceOrientationEvent.requestPermission();
        if (r !== "granted") return;
      }
      window.addEventListener("deviceorientationabsolute", onOrientation, true);
      window.addEventListener("deviceorientation", onOrientation, true);
      setTimeout(() => { if (!compassActive) { $("compassBtn").textContent = t("compassNone"); } }, 2500);
    } catch (e) { $("compassBtn").textContent = t("compassNone"); }
  }

  // ---------- Stop card ----------
  function showStop(id, auto) {
    const s = stopById(id); if (!s) return;
    if (S.shown !== id) stopAudio();
    S.shown = id;
    S.listOpen = false;
    renderCard();
    renderList();
    if (!auto) map.panTo(s.coords, { animate: true });
    if (auto && S.autoPlay && !S.played.has(id)) { S.played.add(id); playAudio(); }
    if (auto && navigator.vibrate) navigator.vibrate(120);
    renderNav();
    layoutSheet();
  }
  function renderCard() {
    const s = S.shown && stopById(S.shown);
    $("card").hidden = !s;
    if (!s) return;
    $("cardTitle").textContent = s.title[S.lang];
    $("cardAddress").textContent = s.address + (s.coordsVerified ? "" : ` · ${t("unverified")}`);
    $("cardOrientation").textContent = s.orientation[S.lang];
    $("routeLink").href = `https://www.google.com/maps/dir/?api=1&destination=${s.coords[0]},${s.coords[1]}&travelmode=walking`;
    $("routeLink").textContent = t("route");
    const imgs = $("cardImages"); imgs.innerHTML = "";
    if (s.images && s.images.length) {
      s.images.forEach(im => {
        const obj = typeof im === "string" ? { src: im } : im;
        const caption = obj.caption ? (obj.caption[S.lang] || obj.caption.en || "") : "";
        const text = [caption, obj.credit].filter(Boolean).join(" · ");
        const fig = document.createElement("figure");
        const i = document.createElement("img"); i.src = obj.src; i.alt = caption || s.title[S.lang]; i.loading = "lazy"; fig.appendChild(i);
        if (text) { const c = document.createElement("figcaption"); c.textContent = text; fig.appendChild(c); }
        imgs.appendChild(fig);
      });
    } else {
      const p = document.createElement("div"); p.className = "placeholder"; p.textContent = t("noPhoto"); imgs.appendChild(p);
    }
    $("cardText").innerHTML = "";
    s.text[S.lang].split(/\n\n+/).forEach(par => { const p = document.createElement("p"); p.textContent = par; $("cardText").appendChild(p); });
    const more = s.more && s.more[S.lang];
    $("more").hidden = !more; $("more").open = false;
    $("moreSummary").textContent = t("more");
    $("playMore").textContent = t("listenMore");
    $("moreText").innerHTML = "";
    if (more) more.split(/\n\n+/).forEach(par => { const p = document.createElement("p"); p.textContent = par; $("moreText").appendChild(p); });
    S.part = "main";
    $("openToggle").checked = !S.closed.has(s.id);
    $("openLabel").textContent = t("openToday");
    $("sheet").scrollTop = 0;
    prepareAudio(s);
  }

  // ---------- Audio ----------
  const audio = new Audio();
  audio.preload = "auto";
  let audioMode = null; // "file" | "tts"
  let ttsUtterance = null, ttsStart = 0, ttsEstimate = 0, ttsTimer = null;
  const audioUrl = s => `audio/${S.lang}/${s.id}${S.part === "more" ? "-more" : ""}.mp3`;

  async function prepareAudio(s) {
    audioMode = null;
    $("audioSource").textContent = "…"; $("audioTime").textContent = "";
    $("progressBar").style.width = "0";
    const url = audioUrl(s);
    let ok = false;
    try {
      if ("caches" in window && await caches.match(url)) ok = true;
      else {
        // no-store: never reuse an earlier "not found" answer from the browser's cache
        const r = await fetch(url, { method: "HEAD", cache: "no-store" });
        ok = r.ok && !(r.headers.get("content-type") || "").includes("text/html");
      }
    } catch {}
    if (S.shown !== s.id) return;
    audioMode = ok ? "file" : "tts";
    if (ok) audio.src = url; else audio.removeAttribute("src");
    $("audioSource").textContent = (ok ? t("voiceRec") : t("voiceTts")) + (S.part === "more" ? ` · ${t("moreShort")}` : "");
    $("back15").hidden = !ok;
    setPlayIcon(false);
  }
  function setPlayIcon(playing) {
    $("playIcon").innerHTML = playing ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>' : '<path d="M8 5v14l11-7z" fill="currentColor"/>';
    $("playBtn").setAttribute("aria-label", playing ? t("pause") : t("play"));
  }
  function playAudio() {
    const s = stopById(S.shown); if (!s) return;
    const go = () => {
      if (audioMode === "file") { audio.play().catch(() => {}); }
      else if ("speechSynthesis" in window) {
        if (speechSynthesis.paused && ttsUtterance) { speechSynthesis.resume(); setPlayIcon(true); return; }
        speechSynthesis.cancel();
        ttsUtterance = new SpeechSynthesisUtterance(S.part === "more" ? s.more[S.lang] : `${s.title[S.lang]}. ${s.text[S.lang]}`);
        const ttsLang = { de: "de-DE", en: "en-GB", la: "it-IT" }[S.lang] || "en-GB";
        ttsUtterance.lang = ttsLang;
        const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(ttsLang.slice(0, 2)));
        if (v) ttsUtterance.voice = v;
        ttsUtterance.rate = 0.95;
        ttsEstimate = ttsUtterance.text.split(/\s+/).length / 2.4; // seconds, rough
        ttsStart = Date.now();
        ttsUtterance.onend = () => { clearInterval(ttsTimer); setPlayIcon(false); $("progressBar").style.width = "100%"; ttsUtterance = null; };
        speechSynthesis.speak(ttsUtterance);
        clearInterval(ttsTimer);
        ttsTimer = setInterval(() => {
          const p = Math.min(1, (Date.now() - ttsStart) / 1000 / ttsEstimate);
          $("progressBar").style.width = `${p * 100}%`;
        }, 500);
        setPlayIcon(true);
      }
    };
    if (audioMode === null) setTimeout(go, 400); else go();
  }
  function pauseAudio() {
    if (audioMode === "file") audio.pause();
    else if ("speechSynthesis" in window && speechSynthesis.speaking) { speechSynthesis.pause(); setPlayIcon(false); }
  }
  function stopAudio() {
    audio.pause(); audio.currentTime = 0;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    clearInterval(ttsTimer); ttsUtterance = null; setPlayIcon(false);
  }
  const isPlaying = () => audioMode === "file" ? !audio.paused : ("speechSynthesis" in window && speechSynthesis.speaking && !speechSynthesis.paused);
  audio.addEventListener("play", () => setPlayIcon(true));
  audio.addEventListener("pause", () => setPlayIcon(false));
  audio.addEventListener("ended", () => setPlayIcon(false));
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    $("progressBar").style.width = `${audio.currentTime / audio.duration * 100}%`;
    const f = x => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;
    $("audioTime").textContent = `${f(audio.currentTime)} / ${f(audio.duration)}`;
  });

  // ---------- List ----------
  function renderList() {
    $("list").hidden = !S.listOpen;
    $("listBtn").textContent = S.listOpen ? t("hideList") : t("allStops");
    if (!S.listOpen) return;
    $("listTitle").textContent = t("listTitle");
    const here = S.pos ? [S.pos.lat, S.pos.lon] : null;
    const items = siteStops().map(s => ({ s, d: here ? dist(here, s.coords) : null }));
    if (here) items.sort((a, b) => a.d - b.d);
    const ol = $("listItems"); ol.innerHTML = "";
    items.forEach(({ s, d }) => {
      const li = document.createElement("li");
      if (S.closed.has(s.id)) li.className = "closed";
      const b = document.createElement("button");
      b.innerHTML = `<span><span class="name"></span><span class="addr"></span></span><span class="d"></span>`;
      b.querySelector(".name").textContent = s.title[S.lang];
      b.querySelector(".addr").textContent = s.address;
      b.querySelector(".d").textContent = d === null ? "" : fmtDist(d);
      b.onclick = () => showStop(s.id, false);
      li.appendChild(b); ol.appendChild(li);
    });
  }

  // ---------- Settings & status ----------
  async function offlineStatus() {
    if (!("caches" in window) || !navigator.serviceWorker || !navigator.serviceWorker.controller) return { ready: false };
    const c = await caches.open("guide-media");
    let missing = 0;
    const l = S.lang;   // only the selected language is stored on the phone
    for (const s of S.data.stops) {
      if (!(await c.match(`audio/${l}/${s.id}.mp3`))) missing++;
      if (s.more && !(await c.match(`audio/${l}/${s.id}-more.mp3`))) missing++;
    }
    const shell = await caches.match("content/stops.json");
    return { ready: !!shell, missing };
  }
  async function renderStatus() {
    const g = $("gpsDot"), gt = $("gpsText");
    g.className = "dot";
    if (S.sim) { g.classList.add("warn"); gt.textContent = t("gpsSim"); }
    else if (S.gpsState === "ok" && S.pos) { g.classList.add(S.pos.acc <= 20 ? "ok" : "warn"); gt.textContent = t("gpsOk")(S.pos.acc); }
    else if (S.gpsState === "denied") { gt.textContent = t("gpsDenied"); }
    else gt.textContent = t("gpsWait");
    if ($("settings").hidden) return;
    const o = await offlineStatus();
    const od = $("offlineDot"); od.className = "dot";
    if (!o.ready) $("offlineText").textContent = t("offlineNo");
    else if (o.missing) { od.classList.add("warn"); $("offlineText").textContent = t("offlinePartial")(o.missing); }
    else { od.classList.add("ok"); $("offlineText").textContent = t("offlineOk"); }
  }
  function renderSettings() {
    $("settingsTitle").textContent = t("settings");
    $("autoPlayLabel").textContent = t("autoPlay");
    $("wakeLockLabel").textContent = t("wakeLock");
    $("simLabel").textContent = t("sim");
    $("simHint").textContent = t("simHint");
    $("compassBtn").textContent = compassActive ? t("compassOn") : t("compass");
    $("compassBtn").disabled = compassActive;
    if (!S.refreshing) $("refreshBtn").textContent = t("refresh");
    $("resetOpenBtn").textContent = t("resetOpen");
    $("closeSettings").textContent = t("close");
    $("autoPlay").checked = S.autoPlay; $("wakeLock").checked = S.wakeLock; $("simMode").checked = S.sim;
  }

  // ---------- Wake lock ----------
  async function applyWakeLock() {
    if (!("wakeLock" in navigator)) return;
    try {
      if (S.wakeLock && !S.lock && document.visibilityState === "visible") {
        S.lock = await navigator.wakeLock.request("screen");
        S.lock.addEventListener("release", () => { S.lock = null; });
      } else if (!S.wakeLock && S.lock) { await S.lock.release(); S.lock = null; }
    } catch {}
  }
  document.addEventListener("visibilitychange", applyWakeLock);

  // ---------- Site & language ----------
  function setSite(key, fly = true) {
    S.site = key; store.set("site", key);
    document.querySelectorAll("[data-site]").forEach(b => b.setAttribute("aria-pressed", b.dataset.site === key));
    const site = S.data.sites[key];
    if (fly) {
      const pts = S.data.stops.filter(s => s.site === key).map(s => s.coords);
      if (pts.length) map.fitBounds(pts, { paddingTopLeft: [20, 80], paddingBottomRight: [20, 160], maxZoom: 18 });
      else map.setView(site.center, site.zoom);
    }
    if (S.shown && stopById(S.shown).site !== key) { S.shown = null; stopAudio(); renderCard(); }
    drawStops(); renderList(); evaluate(); layoutSheet();
  }
  function setLang(l) {
    stopAudio();
    S.lang = l; store.set("lang", l);
    document.documentElement.lang = l;
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
    document.querySelectorAll("[data-site]").forEach(b => b.textContent = S.data.sites[b.dataset.site].name[l]);
    document.title = l === "de" ? "Pompeji & Herculaneum" : "Pompeii & Herculaneum";
    $("langBtn").textContent = l.toUpperCase();
    $("langLabel").textContent = t("language");
    renderCard(); renderList(); renderNav(); renderSettings(); renderStatus(); drawStops(); renderIntro(); renderPage();
    postToWorker({ type: "cache-lang", lang: l });   // store this language's audio for offline use
  }
  function postToWorker(msg) {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.ready.then(reg => reg.active && reg.active.postMessage(msg)).catch(() => {});
  }

  function layoutSheet() {
    requestAnimationFrame(() => document.documentElement.style.setProperty("--sheet-h", `${$("sheet").offsetHeight}px`));
  }

  // ---------- Start page and information pages ----------
  function showIntro() {
    $("intro").hidden = false; renderIntro();
    $("intro").scrollTop = 0;
  }
  function enterSite(key) {
    $("intro").hidden = true;
    setSite(key);
    startGps();   // asks for location only once a site has been chosen; stays on in simulation mode, fixes are ignored
    applyWakeLock(); layoutSheet();
  }
  async function renderIntro() {
    if (!S.data) return;
    const l = S.lang;
    $("introTitle").textContent = l === "de" ? "Pompeji & Herculaneum" : "Pompeii & Herculaneum";
    $("introSub").textContent = t("introSub");
    $("introChoose").textContent = t("choose");
    document.querySelectorAll("[data-go]").forEach(b => {
      const key = b.dataset.go, n = S.data.stops.filter(s => s.site === key).length;
      const near = S.pos && !S.sim && dist([S.pos.lat, S.pos.lon], S.data.sites[key].center) <= SITE_RADIUS_M;
      b.querySelector(".site-name").textContent = S.data.sites[key].name[l];
      b.querySelector(".site-meta").textContent = t("stopsN")(n) + (near ? ` · ${t("youAreHere")}` : "");
      b.classList.toggle("here", !!near);
    });
    $("howBtn").textContent = t("howTo");
    $("introSettingsBtn").textContent = t("settings");
    $("creditsBtn").textContent = t("credits");
    $("homeBtn").setAttribute("aria-label", t("home"));
    if ($("intro").hidden) return;
    const o = await offlineStatus(), d = $("introOfflineDot");
    d.className = "dot";
    if (!o.ready) $("introOfflineText").textContent = t("offlineNo");
    else if (o.missing) { d.classList.add("warn"); $("introOfflineText").textContent = t("offlinePartial")(o.missing); }
    else { d.classList.add("ok"); $("introOfflineText").textContent = t("offlineOk"); }
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let pageKind = null;
  function openPage(kind) { pageKind = kind; $("page").hidden = false; renderPage(); $("page").querySelector(".page-panel").scrollTop = 0; }
  function closePage() { pageKind = null; $("page").hidden = true; }
  function renderPage() {
    if (!pageKind || !S.data) return;
    const l = S.lang;
    if (pageKind === "how") { $("pageTitle").textContent = t("howTo"); $("pageBody").innerHTML = t("howHtml"); return; }
    $("pageTitle").textContent = t("credits");
    let h = `<p>${esc(t("creditsIntro"))}</p>`;
    for (const key of Object.keys(S.data.sites)) {
      h += `<h3>${esc(S.data.sites[key].name[l])}</h3><ul class="credits">`;
      for (const s of S.data.stops.filter(s => s.site === key)) for (const im of (s.images || [])) {
        if (typeof im === "string") continue;
        const cap = (im.caption && (im.caption[l] || im.caption.en)) || "";
        h += `<li><b>${esc(s.title[l])}</b>: ${esc(cap)}<br><span class="who">${esc(im.credit || "")}</span></li>`;
      }
      h += "</ul>";
    }
    h += `<p>${esc(t("creditsOther"))}</p>`;
    $("pageBody").innerHTML = h;
  }

  // ---------- Wire up ----------
  function bind() {
    document.querySelectorAll("[data-site]").forEach(b => b.onclick = () => setSite(b.dataset.site));
    document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => setLang(b.dataset.lang));
    $("langBtn").onclick = () => {
      const langs = S.data.languages, i = langs.indexOf(S.lang);
      setLang(langs[(i + 1) % langs.length]);
    };
    $("navStrip").onclick = () => { const id = $("navStrip").dataset.target; if (id) showStop(id, false); };
    $("closeCard").onclick = () => { stopAudio(); S.shown = null; renderCard(); renderNav(); layoutSheet(); };
    $("playBtn").onclick = () => isPlaying() ? pauseAudio() : playAudio();
    $("playMore").onclick = async () => {
      const s = stopById(S.shown); if (!s) return;
      stopAudio(); S.part = "more"; await prepareAudio(s); playAudio();
    };
    $("more").addEventListener("toggle", async () => {
      if (!$("more").open && S.part === "more") { const s = stopById(S.shown); stopAudio(); S.part = "main"; if (s) await prepareAudio(s); }
    });
    $("back15").onclick = () => { audio.currentTime = Math.max(0, audio.currentTime - 15); };
    $("openToggle").onchange = e => {
      const id = S.shown; if (!id) return;
      e.target.checked ? S.closed.delete(id) : S.closed.add(id);
      store.set("closed", [...S.closed]); drawStops(); renderList(); renderNav();
    };
    $("listBtn").onclick = () => { S.listOpen = !S.listOpen; renderList(); layoutSheet(); if (S.listOpen) $("list").scrollIntoView({ block: "start", behavior: "smooth" }); };
    $("locateBtn").onclick = () => { if (S.pos) map.setView([S.pos.lat, S.pos.lon], Math.max(map.getZoom(), 18)); else showBanner(t(S.sim ? "simHint" : "noPos")); };
    document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => enterSite(b.dataset.go));
    $("homeBtn").onclick = showIntro;
    $("howBtn").onclick = () => openPage("how");
    $("creditsBtn").onclick = () => openPage("credits");
    $("introSettingsBtn").onclick = () => $("menuBtn").onclick();
    $("closePage").onclick = closePage;
    $("page").onclick = e => { if (e.target.id === "page") closePage(); };
    $("menuBtn").onclick = () => { $("settings").hidden = false; $("menuBtn").setAttribute("aria-expanded", "true"); renderSettings(); renderStatus(); };
    const closeSettings = () => { $("settings").hidden = true; $("menuBtn").setAttribute("aria-expanded", "false"); };
    $("closeSettings").onclick = closeSettings;
    $("settings").onclick = e => { if (e.target.id === "settings") closeSettings(); };
    $("autoPlay").onchange = e => { S.autoPlay = e.target.checked; store.set("autoPlay", S.autoPlay); };
    $("wakeLock").onchange = e => { S.wakeLock = e.target.checked; store.set("wakeLock", S.wakeLock); applyWakeLock(); };
    $("simMode").onchange = e => {
      S.sim = e.target.checked; store.set("sim", S.sim);
      S.pos = null; S.candidate = null; userDot.remove(); userAcc.remove();
      if (S.sim) setSite(S.site);
      renderNav(); renderStatus();
    };
    $("compassBtn").onclick = enableCompass;
    $("refreshBtn").onclick = () => {
      if (!navigator.onLine) { showBanner(t("refreshFail")); return; }
      S.refreshing = true;
      $("refreshBtn").disabled = true; $("refreshBtn").textContent = t("refreshed");
      postToWorker({ type: "refresh", lang: S.lang });
      clearTimeout(S.refreshTimer);   // safety net if the worker never answers
      S.refreshTimer = setTimeout(() => { if (S.refreshing) refreshFailed(); }, 180000);
    };
    $("resetOpenBtn").onclick = () => { S.closed.clear(); store.set("closed", []); drawStops(); renderList(); renderCard(); renderNav(); };
    map.on("zoomend", drawStops);
    // Wake lock needs a user gesture on some browsers
    document.addEventListener("pointerdown", applyWakeLock, { once: true });
    window.addEventListener("resize", layoutSheet);
  }
  function refreshFailed() {
    S.refreshing = false; clearTimeout(S.refreshTimer);
    $("refreshBtn").disabled = false; $("refreshBtn").textContent = t("refresh");
    showBanner(t("refreshFail"));
  }
  let bannerTimer;
  function showBanner(msg) {
    const b = $("banner"); b.textContent = msg; b.hidden = false;
    clearTimeout(bannerTimer); bannerTimer = setTimeout(() => b.hidden = true, 4000);
  }

  // ---------- Service worker ----------
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
    navigator.serviceWorker.addEventListener("message", e => {
      if (e.data === "content-updated") location.reload();
      if (e.data === "refresh-failed") refreshFailed();
      if (e.data && e.data.type === "progress" && S.refreshing) {
        $("refreshBtn").textContent = t("refreshing")(e.data.done, e.data.total);
        clearTimeout(S.refreshTimer);
        S.refreshTimer = setTimeout(() => { if (S.refreshing) refreshFailed(); }, 180000);
      }
      if (e.data === "media-cached") { renderStatus(); renderIntro(); }
    });
  }

  // ---------- Start ----------
  async function start() {
    const r = await fetch("content/stops.json", { cache: "no-cache" }).catch(() => null)
      || await caches.match("content/stops.json");
    S.data = await r.json();
    if (!S.data.languages.includes(S.lang)) S.lang = "de";
    initMap();
    bind();
    setSite(S.site);
    setLang(S.lang);
    showIntro();
    renderStatus();
    layoutSheet();
  }
  start();
})();
