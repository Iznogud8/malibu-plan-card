/* malibu-truma.js – Truma Combi 6 ueber iNet X (Integration truma_inetx).
   Stellt bereit: window.MALIBU_TRUMA (Grafiken, Zustandslogik, Bedienfelder fuer malibu-plan-card)
   und <malibu-truma-card> (Option bereich: heizung | wasser, Option entities wie in README.md).
   Optionswerte der Integration bleiben roh (Fast/Comfort, off/Eco (40 °C)/…); angezeigt wird Deutsch.
   SPDX-License-Identifier: MIT · https://opensource.org/licenses/MIT */
(() => {
const HEIZUNG_SVG = `<svg xmlns="http://www.w3.org/2000/svg" id="truma-heizung" viewBox="0 0 220 180" role="img" aria-labelledby="truma-heizung-titel truma-heizung-beschreibung" data-modus="unbekannt" data-brenner="false" data-stoerung="false" data-luefter="false">
<title id="truma-heizung-titel">Heizung Combi 6</title>
<desc id="truma-heizung-beschreibung">Heizgerät mit zwei Warmluftausgängen, Anzeige der Solltemperatur, Betriebslämpchen, Heizmodus K (Komfort), S (Schnell) oder L (Lüften), Lüfterstufe und Brennerfenster.</desc>
<style>
#truma-heizung .th-txt{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;font-weight:700}
#truma-heizung #truma-heizung-soll{fill:#7d8b95}
#truma-heizung[data-modus="heizen"] #truma-heizung-soll{fill:#ffffff}
#truma-heizung #truma-heizung-lampe{fill:#879398;stroke:#ffffff;stroke-width:1.5}
#truma-heizung[data-modus="heizen"] #truma-heizung-lampe,#truma-heizung[data-modus="lueften"] #truma-heizung-lampe{fill:#54A92F}
#truma-heizung[data-modus="unbekannt"] #truma-heizung-lampe{fill:#ffffff;stroke:#879398;stroke-dasharray:3 2.5}
#truma-heizung[data-stoerung="true"] #truma-heizung-lampe{fill:#D0342C;animation:truma-heizung-blink 1s steps(2,start) infinite}
#truma-heizung #truma-heizung-stufe{display:none}
#truma-heizung[data-modus="heizen"] #truma-heizung-stufe,#truma-heizung[data-modus="lueften"] #truma-heizung-stufe{display:inline}
#truma-heizung[data-modus="lueften"] #truma-heizung-stufe rect{fill:#5d6b74}
#truma-heizung #truma-heizung-rotor{transform-box:view-box;transform-origin:44px 148px}
#truma-heizung[data-luefter="true"] #truma-heizung-rotor{animation:truma-heizung-dreh var(--luefter-dauer,1.6s) linear infinite}
#truma-heizung #truma-heizung-rotor path{fill:#879398}
#truma-heizung[data-luefter="true"] #truma-heizung-rotor path{fill:#0061AE}
#truma-heizung #truma-heizung-flamme{opacity:0}
#truma-heizung[data-brenner="true"] #truma-heizung-flamme{opacity:1;animation:truma-heizung-flackern 1.3s ease-in-out infinite}
#truma-heizung #truma-heizung-waerme{opacity:0}
#truma-heizung[data-brenner="true"] #truma-heizung-waerme{opacity:1}
#truma-heizung[data-brenner="true"] .truma-heizung-welle{animation:truma-heizung-steigen 2.4s ease-in-out infinite}
#truma-heizung[data-brenner="true"] .truma-heizung-welle.v2{animation-delay:-.8s}
#truma-heizung[data-brenner="true"] .truma-heizung-welle.v3{animation-delay:-1.6s}
#truma-heizung[data-modus="unbekannt"] #truma-heizung-gehaeuse{opacity:.55}
@keyframes truma-heizung-dreh{to{transform:rotate(360deg)}}
@keyframes truma-heizung-blink{50%{opacity:.25}}
@keyframes truma-heizung-flackern{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.86)}}
@keyframes truma-heizung-steigen{0%{transform:translateY(6px);opacity:0}35%{opacity:1}100%{transform:translateY(-8px);opacity:0}}
@media(prefers-reduced-motion:reduce){#truma-heizung *{animation:none!important}}
</style>
<defs>
<linearGradient id="truma-heizung-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f9fa"/><stop offset="1" stop-color="#e3e9ec"/></linearGradient>
<linearGradient id="truma-heizung-glut" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#9E2A2B"/><stop offset=".45" stop-color="#E8572A"/><stop offset="1" stop-color="#FFCC00"/></linearGradient>
<linearGradient id="truma-heizung-luft" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#E8572A"/><stop offset="1" stop-color="#E8572A" stop-opacity="0"/></linearGradient>
</defs>
<rect width="220" height="180" fill="#fff" fill-opacity="0"/>
<g id="truma-heizung-waerme" fill="none" stroke="url(#truma-heizung-luft)" stroke-width="3.2" stroke-linecap="round">
<path class="truma-heizung-welle" d="M62 30c-5-5 5-9 0-14s5-9 0-14"/>
<path class="truma-heizung-welle v2" d="M76 30c-5-5 5-9 0-14s5-9 0-14"/>
<path class="truma-heizung-welle v3" d="M132 30c-5-5 5-9 0-14s5-9 0-14"/>
<path class="truma-heizung-welle" d="M146 30c-5-5 5-9 0-14s5-9 0-14"/>
</g>
<g id="truma-heizung-gehaeuse" stroke-linejoin="round">
<path d="M18 54 32 40H206L192 54Z" fill="#dce5ea" stroke="#7f929e" stroke-width="2"/>
<path d="M192 54 206 40V158L192 172Z" fill="#c3ced4" stroke="#7f929e" stroke-width="2"/>
<rect x="18" y="54" width="174" height="118" rx="9" fill="url(#truma-heizung-front)" stroke="#7f929e" stroke-width="2"/>
<g fill="#5d6b74" stroke="#7f929e" stroke-width="1.5"><ellipse cx="69" cy="46" rx="15" ry="4"/><ellipse cx="139" cy="46" rx="15" ry="4"/></g>
<rect x="28" y="64" width="116" height="58" rx="7" fill="#1c272e" stroke="#4d5b64" stroke-width="1.5"/>
<path d="M33 69H139" stroke="#ffffff" stroke-opacity=".08" stroke-width="5" stroke-linecap="round"/>
<text id="truma-heizung-soll" class="th-txt" x="86" y="105" text-anchor="middle" style="font-size:34px">–</text>
<circle id="truma-heizung-lampe" cx="170" cy="74" r="7.5"/>
<g id="truma-heizung-stufe"><rect x="155" y="89" width="30" height="28" rx="6" fill="#0061AE"/><text id="truma-heizung-stufe-text" class="th-txt" x="170" y="110" text-anchor="middle" fill="#ffffff" style="font-size:20px">K</text></g>
<circle cx="44" cy="148" r="15" fill="#dce5ea" stroke="#879ba8" stroke-width="1.5"/>
<g id="truma-heizung-rotor"><path d="M44 148c-2-6 0-12 5-11 4 1 3 6-5 11Z"/><path d="M44 148c-2-6 0-12 5-11 4 1 3 6-5 11Z" transform="rotate(72 44 148)"/><path d="M44 148c-2-6 0-12 5-11 4 1 3 6-5 11Z" transform="rotate(144 44 148)"/><path d="M44 148c-2-6 0-12 5-11 4 1 3 6-5 11Z" transform="rotate(216 44 148)"/><path d="M44 148c-2-6 0-12 5-11 4 1 3 6-5 11Z" transform="rotate(288 44 148)"/></g>
<circle cx="44" cy="148" r="2.6" fill="#ffffff" stroke="#879ba8"/>
<text id="truma-heizung-luefter-wert" class="th-txt" x="65" y="157" fill="#1c272e" style="font-size:25px">–</text>
<g stroke="#b5c0c4" stroke-width="3" stroke-linecap="round"><path d="M98 136H140M98 144H140M98 152H140M98 160H140"/></g>
<rect x="152" y="132" width="32" height="32" rx="6" fill="#2a3238" stroke="#4d5b64" stroke-width="1.5"/>
<path d="M161 158h14" stroke="#4d5b64" stroke-width="2" stroke-linecap="round"/>
<path id="truma-heizung-flamme" style="transform-box:fill-box;transform-origin:50% 100%" d="M168 157c-6 0-8-5-6-9 1-3 4-4 3-9 4 2 6 5 5 9 2-1 2-3 2-4 2 3 3 5 2 8-1 3-3 5-6 5Z" fill="url(#truma-heizung-glut)"/>
</g>
</svg>`;
const THERME_SVG = `<svg xmlns="http://www.w3.org/2000/svg" id="truma-therme" viewBox="0 0 170 200" role="img" aria-labelledby="truma-therme-titel truma-therme-beschreibung" data-modus="unbekannt" data-schnell="false" data-heizt="false" data-temp="unbekannt">
<title id="truma-therme-titel">Warmwasser Combi 6</title>
<desc id="truma-therme-beschreibung">Stehender Warmwasserbehälter mit Sichtfenster und Heizstab (Rohrheizkörper), Anzeige der Wassertemperatur und des Warmwassermodus; Abzeichen für schnelles Aufheizen.</desc>
<style>
#truma-therme .tt-txt{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;font-weight:700}
#truma-therme #truma-therme-temp{fill:#ffffff;stroke:#1c2b36;stroke-width:4.5px;stroke-linejoin:round;paint-order:stroke}
#truma-therme .truma-therme-oben{stop-color:#b9c5cb}
#truma-therme .truma-therme-unten{stop-color:#8a9aa4}
#truma-therme[data-temp="kalt"] .truma-therme-oben{stop-color:#9fd0f2}
#truma-therme[data-temp="kalt"] .truma-therme-unten,#truma-therme[data-temp="warm"] .truma-therme-unten,#truma-therme[data-temp="heiss"] .truma-therme-unten{stop-color:#2f7fc1}
#truma-therme[data-temp="warm"] .truma-therme-oben{stop-color:#f4c194}
#truma-therme[data-temp="heiss"] .truma-therme-oben{stop-color:#ec7a4c}
#truma-therme #truma-therme-wendel{stroke:#b9c5cb}
#truma-therme #truma-therme-glut{opacity:0}
#truma-therme[data-modus="eco"] #truma-therme-wendel,#truma-therme[data-modus="komfort"] #truma-therme-wendel,#truma-therme[data-modus="heiss"] #truma-therme-wendel{stroke:#E8572A}
#truma-therme[data-modus="eco"] #truma-therme-glut,#truma-therme[data-modus="komfort"] #truma-therme-glut,#truma-therme[data-modus="heiss"] #truma-therme-glut{opacity:.45}
#truma-therme[data-heizt="true"] #truma-therme-glut{animation:truma-therme-gluehen 1.6s ease-in-out infinite}
#truma-therme #truma-therme-blasen{opacity:0}
#truma-therme[data-heizt="true"] #truma-therme-blasen{opacity:1}
#truma-therme[data-heizt="true"] .truma-therme-blase{animation:truma-therme-steigen 2.2s linear infinite}
#truma-therme[data-heizt="true"] .truma-therme-blase.b2{animation-delay:-.7s}
#truma-therme[data-heizt="true"] .truma-therme-blase.b3{animation-delay:-1.5s}
#truma-therme #truma-therme-schnell{display:none}
#truma-therme[data-schnell="true"] #truma-therme-schnell{display:inline}
#truma-therme #truma-therme-schild{fill:#ffffff}
#truma-therme[data-modus="aus"] #truma-therme-modus,#truma-therme[data-modus="unbekannt"] #truma-therme-modus{fill:#7a7a7e}
#truma-therme[data-modus="unbekannt"] #truma-therme-koerper{opacity:.6}
@keyframes truma-therme-gluehen{50%{opacity:.9}}
@keyframes truma-therme-steigen{0%{transform:translateY(0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateY(-44px);opacity:0}}
@media(prefers-reduced-motion:reduce){#truma-therme *{animation:none!important}}
</style>
<defs>
<linearGradient id="truma-therme-mantel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3ced4"/><stop offset=".32" stop-color="#f8fafb"/><stop offset=".7" stop-color="#e3e9ec"/><stop offset="1" stop-color="#b3c0c7"/></linearGradient>
<linearGradient id="truma-therme-wasser" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="truma-therme-oben" stop-color="#b9c5cb"/><stop offset="1" class="truma-therme-unten" stop-color="#8a9aa4"/></linearGradient>
<clipPath id="truma-therme-ausschnitt"><rect x="38" y="66" width="94" height="84" rx="10"/></clipPath>
</defs>
<rect width="170" height="200" fill="#fff" fill-opacity="0"/>
<g id="truma-therme-koerper" stroke-linejoin="round">
<path d="M25 40A60 13 0 0 1 145 40V172A60 13 0 0 1 25 172Z" fill="url(#truma-therme-mantel)" stroke="#7f929e" stroke-width="2"/>
<ellipse cx="85" cy="40" rx="60" ry="13" fill="#eef2f4" stroke="#7f929e" stroke-width="2"/>
<path d="M25 160A60 13 0 0 0 145 160" fill="none" stroke="#b5c0c4" stroke-width="2"/>
<path d="M75 40V22a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v18" fill="#b9c5cb" stroke="#7f929e" stroke-width="2"/>
<ellipse cx="85" cy="40" rx="14" ry="4" fill="#9fb0bb" stroke="#7f929e" stroke-width="1.5"/>
<path d="M95 25c12-6 18-14 30-13" fill="none" stroke="#414649" stroke-width="3.5" stroke-linecap="round"/>
<g clip-path="url(#truma-therme-ausschnitt)">
<rect x="38" y="66" width="94" height="84" fill="url(#truma-therme-wasser)"/>
<path d="M38 74q8-4 16 0t16 0 16 0 16 0 16 0 16 0V66H38Z" fill="#eef2f4" fill-opacity=".85"/>
<path id="truma-therme-glut" d="M79 60V130a6 6 0 0 0 12 0V60" fill="none" stroke="#FFCC00" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M79 60V130a6 6 0 0 0 12 0V60" fill="none" stroke="#4d5b64" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/>
<path id="truma-therme-wendel" d="M79 60V130a6 6 0 0 0 12 0V60" fill="none" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M78 62V129" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>
<path d="M90 62V129" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>
<g id="truma-therme-blasen" fill="#ffffff" fill-opacity=".85"><circle class="truma-therme-blase" cx="62" cy="140" r="2.5"/><circle class="truma-therme-blase b2" cx="106" cy="138" r="2"/><circle class="truma-therme-blase b3" cx="96" cy="144" r="3"/></g>
</g>
<rect x="38" y="66" width="94" height="84" rx="10" fill="none" stroke="#7f929e" stroke-width="2"/>
<text id="truma-therme-temp" class="tt-txt" x="85" y="118" text-anchor="middle" style="font-size:30px">–</text>
<rect id="truma-therme-schild" x="40" y="155" width="90" height="23" rx="6" stroke="#b5c0c4" stroke-width="1.5"/>
<text id="truma-therme-modus" class="tt-txt" x="85" y="172" text-anchor="middle" fill="#1c272e" style="font-size:15px">–</text>
</g>
<g id="truma-therme-schnell"><circle cx="140" cy="62" r="14" fill="#0061AE" stroke="#ffffff" stroke-width="2"/><path d="M133 64l7-7 7 7M133 71l7-7 7 7" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`;

const E0 = {
  klima: 'climate.combi_6',
  heizmodus: 'select.combi_6_heizmodus',
  luefter: 'number.combi_6_lufterstufe',
  raum: 'sensor.combi_6_raumtemperatur',
  heizstatus: 'sensor.wohnraum_truma_inetx_heizstatus',
  stoerung: 'binary_sensor.combi_6_storung',
  stoerungPanel: 'binary_sensor.wohnraum_truma_inetx_storung',
  code: 'sensor.combi_6_storungscode',
  ble: 'binary_sensor.wohnraum_truma_inetx_ble_verbindung',
  reset: 'button.combi_6_storung_zurucksetzen',
  ww: 'select.combi_6_warmwasser',
  wwTemp: 'sensor.combi_6_wassertemperatur',
  wwSchnell: 'switch.combi_6_schnelles_wasseraufheizen',
  wwZeit: 'sensor.combi_6_schnellaufheizzeit'
};
/* Rohwert der Integration -> [Anzeige, Temperatur, Schlüssel] */
const WW = [['off','Aus','','aus'], ['Eco (40 °C)','Eco','40 °C','eco'], ['Comfort (60 °C)','Komfort','60 °C','komfort'], ['Hot (70 °C)','Heiß','70 °C','heiss']];
const HM = { Comfort: ['Komfort','K'], Fast: ['Schnell','S'] };

const st = (h, e) => (h && e && h.states[e]) ? h.states[e].state : undefined;
const at = (h, e, a) => (h && e && h.states[e]) ? h.states[e].attributes[a] : undefined;
const ok = s => s !== undefined && s !== null && s !== 'unavailable' && s !== 'unknown';
const zahl = s => ok(s) && s !== '' && !isNaN(Number(s)) ? Number(s) : NaN;
const fmt = (v, d = 1) => isNaN(v) ? '–' : v.toLocaleString('de-DE', {minimumFractionDigits: d, maximumFractionDigits: d});
const grad = (v, d = 1) => isNaN(v) ? '–' : fmt(v, d) + ' °C';

function zustand(h, E) {
  const z = {};
  const ble = st(h, E.ble);
  const kl = st(h, E.klima);
  z.verbunden = ble === 'on' && ok(kl);
  z.modus = !ok(kl) ? 'unbekannt' : kl === 'heat' ? 'heizen' : kl === 'fan_only' ? 'lueften' : kl === 'off' ? 'aus' : 'unbekannt';
  z.soll = zahl(at(h, E.klima, 'temperature'));
  z.sollMin = zahl(at(h, E.klima, 'min_temp')); if (isNaN(z.sollMin)) z.sollMin = 5;
  z.sollMax = zahl(at(h, E.klima, 'max_temp')); if (isNaN(z.sollMax)) z.sollMax = 30;
  z.raum = zahl(st(h, E.raum)); if (isNaN(z.raum)) z.raum = zahl(at(h, E.klima, 'current_temperature'));
  z.hmRoh = st(h, E.heizmodus);
  z.hmOptionen = at(h, E.heizmodus, 'options') || [];
  z.hm = HM[z.hmRoh] ? HM[z.hmRoh][0] : '–';
  z.stufe = z.modus === 'lueften' ? 'L' : (HM[z.hmRoh] ? HM[z.hmRoh][1] : '');
  z.luefter = zahl(st(h, E.luefter));
  z.luefterMax = zahl(at(h, E.luefter, 'max')); if (isNaN(z.luefterMax)) z.luefterMax = 10;
  z.heizstatus = st(h, E.heizstatus);
  z.brennt = z.heizstatus === 'running';
  z.stoerung = st(h, E.stoerung) === 'on' || st(h, E.stoerungPanel) === 'on';
  const fehler = at(h, E.code, 'errors');
  z.code = ok(st(h, E.code)) ? st(h, E.code) : '';
  z.fehlerAnzahl = Array.isArray(fehler) ? fehler.length : 0;
  z.resetMoeglich = ok(st(h, E.reset));
  const wr = st(h, E.ww);
  const w = WW.find(x => x[0] === wr);
  z.wwRoh = wr;
  z.wwOptionen = at(h, E.ww, 'options') || [];
  z.ww = !ok(wr) ? 'unbekannt' : (w ? w[3] : 'unbekannt');
  z.wwText = w ? w[1] : '–';
  z.wwTemp = zahl(st(h, E.wwTemp));
  z.wwTempStufe = isNaN(z.wwTemp) ? 'unbekannt' : z.wwTemp >= 55 ? 'heiss' : z.wwTemp >= 32 ? 'warm' : 'kalt';
  const sw = st(h, E.wwSchnell);
  z.wwSchnell = sw === 'on'; z.wwSchnellBekannt = ok(sw);
  z.wwRest = zahl(st(h, E.wwZeit));
  return z;
}

function statusHeizung(z) {
  if (!z.verbunden) return 'keine Verbindung zur Heizung';
  if (z.stoerung) return 'Störung' + (z.code ? ' ' + z.code : '');
  if (z.modus === 'aus') return 'Aus';
  if (z.modus === 'lueften') return 'Lüften · Stufe ' + (isNaN(z.luefter) ? '–' : z.luefter);
  if (z.modus === 'heizen') return (z.brennt ? 'Heizt' : 'Bereit') + ' · ' + z.hm + ' · Soll ' + grad(z.soll, 0);
  return 'Zustand unbekannt';
}
function statusWasser(z) {
  if (!z.verbunden) return 'keine Verbindung zur Heizung';
  if (z.ww === 'unbekannt') return 'Zustand unbekannt';
  if (z.ww === 'aus') return 'Aus · ' + grad(z.wwTemp, 0);
  return z.wwText + ' · ' + grad(z.wwTemp, 0) + (z.wwSchnell ? ' · schnelles Aufheizen' : '');
}

/* Gerätegrafiken ansteuern (Wurzel = ShadowRoot oder Element, das die Grafik enthält) */
function heizungGrafik(r, z) {
  const s = r.querySelector('#truma-heizung'); if (!s) return;
  const modus = z.verbunden ? z.modus : 'unbekannt';
  s.dataset.modus = modus;
  s.dataset.stoerung = String(!!(z.verbunden && z.stoerung));
  s.dataset.brenner = String(modus === 'heizen' && z.brennt);
  s.dataset.luefter = String(modus !== 'aus' && modus !== 'unbekannt' && z.luefter > 0);
  if (z.luefter > 0) s.style.setProperty('--luefter-dauer', (2.4 - Math.min(z.luefter, 10) * 0.18).toFixed(2) + 's');
  const t = (id, v) => { const e = r.querySelector('#' + id); if (e && e.textContent !== v) e.textContent = v; };
  t('truma-heizung-soll', modus === 'unbekannt' ? '–' : grad(z.soll, 0));
  t('truma-heizung-stufe-text', z.stufe || '');
  t('truma-heizung-luefter-wert', modus === 'unbekannt' || isNaN(z.luefter) ? '–' : String(z.luefter));
}
function thermeGrafik(r, z) {
  const s = r.querySelector('#truma-therme'); if (!s) return;
  const modus = z.verbunden ? z.ww : 'unbekannt';
  s.dataset.modus = modus;
  s.dataset.temp = z.verbunden ? z.wwTempStufe : 'unbekannt';
  s.dataset.schnell = String(z.verbunden && z.wwSchnell);
  s.dataset.heizt = String(z.verbunden && modus !== 'aus' && modus !== 'unbekannt' && z.brennt);
  const t = (id, v) => { const e = r.querySelector('#' + id); if (e && e.textContent !== v) e.textContent = v; };
  t('truma-therme-temp', modus === 'unbekannt' || isNaN(z.wwTemp) ? '–' : fmt(z.wwTemp, 0) + ' °C');
  t('truma-therme-modus', modus === 'unbekannt' ? '–' : z.wwText);
}

/* Bedienfelder – gleiche Bausteine wie der MaxxFan-Dialog im Cockpit (.zeile, .seg, .stufen).
   Sollwert: Slider (SL_MIN…SL_MAX) plus −/+ für 1-°C-Schritte über den ganzen Gerätebereich.
   Der Slider meldet sich über die versteckte Taste soll_set – so reicht die vorhandene Klicklogik von Cockpit und Karte. */
const SL_MIN = 15, SL_MAX = 25;
function heizungFeldHTML() {
  let stufen = ''; for (let i = 1; i <= 10; i++) stufen += `<button data-a="lst" data-p="${i}">${i}</button>`;
  return `
    <div class="zeile"><span>Betrieb</span><div class="seg"><button data-a="hv_off">Aus</button><button data-a="hv_heat">Heizen</button><button data-a="hv_fan">Lüften</button></div></div>
    <div class="zeile soll-kopf" data-nur="heizen"><span>Solltemperatur</span><span class="soll-anz"><small data-w="soll_status"></small><b data-w="soll">–</b></span></div>
    <div class="soll-regler" data-nur="heizen">
      <button data-a="soll_minus" aria-label="kälter">−</button>
      <div class="schiene"><input type="range" min="${SL_MIN}" max="${SL_MAX}" step="1" value="20" data-w="soll_slider" aria-label="Solltemperatur">
        <div class="skala"><span>${SL_MIN}</span><span>${(SL_MIN + SL_MAX) / 2}</span><span>${SL_MAX}</span></div></div>
      <button data-a="soll_plus" aria-label="wärmer">+</button>
      <button data-a="soll_set" data-p="" hidden tabindex="-1" aria-hidden="true"></button>
    </div>
    <div class="zeile" data-nur="heizen"><span>Heizmodus</span><div class="seg"><button data-a="hm_komfort">Komfort</button><button data-a="hm_schnell">Schnell</button></div></div>
    <div class="zeile" data-nur="lueften" style="padding-bottom:0"><span>Lüfterstufe</span><span data-w="lst" class="wert">–</span></div>
    <div class="stufen" data-nur="lueften">${stufen}</div>
    <p class="hinweis" data-w="hinweis"></p>
    <button class="reset" data-a="reset" hidden>Störung zurücksetzen</button>
    <button class="mehr" data-a="mehr">Verlauf und Details</button>`;
}
function wasserFeldHTML() {
  return `
    <div class="ww-tasten">${WW.map((w, i) => `<button data-a="ww" data-p="${i}"><b>${w[1]}</b>${w[2] ? `<small>${w[2]}</small>` : '<small>&nbsp;</small>'}</button>`).join('')}</div>
    <div class="zeile"><span>Schnelles Aufheizen</span><div class="seg"><button data-a="sw_aus">Aus</button><button data-a="sw_ein">Ein</button></div></div>
    <p class="hinweis" data-w="ww_hinweis"></p>
    <button class="mehr" data-a="mehr_ww">Verlauf und Details</button>`;
}
function markiere(r, a, akt, unb, p) {
  const sel = p === undefined ? `button[data-a="${a}"]` : `button[data-a="${a}"][data-p="${p}"]`;
  r.querySelectorAll(sel).forEach(b => { b.classList.toggle('akt', !!akt); b.classList.toggle('unb', !!unb); });
}
/* Slider einmalig verdrahten: beim Ziehen nur anzeigen, beim Loslassen über soll_set senden. */
function sliderBinden(r) {
  const sl = r.querySelector('input[data-w="soll_slider"]'); if (!sl || sl._mtGebunden) return sl;
  sl._mtGebunden = true;
  const zeige = () => {
    const v = Number(sl.value);
    sl.style.setProperty('--mt-p', ((v - SL_MIN) / (SL_MAX - SL_MIN) * 100) + '%');
    const b = r.querySelector('[data-w="soll"]'); if (b) b.textContent = grad(v, 0);
  };
  sl.addEventListener('input', () => { SOLL.ziehen = true; zeige(); });
  sl.addEventListener('change', () => {
    SOLL.ziehen = false; zeige();
    const t = r.querySelector('button[data-a="soll_set"]'); if (!t || t.disabled) return;
    t.dataset.p = sl.value; t.click();
  });
  sl.addEventListener('blur', () => { SOLL.ziehen = false; });
  return sl;
}
/* offen: veralteter Parameter, wird nicht mehr benutzt. */
function heizungFeld(r, z, offen) {
  const unb = !z.verbunden || z.modus === 'unbekannt';
  markiere(r, 'hv_off', z.modus === 'aus', unb); markiere(r, 'hv_heat', z.modus === 'heizen', unb); markiere(r, 'hv_fan', z.modus === 'lueften', unb);
  markiere(r, 'hm_komfort', z.hmRoh === 'Comfort', unb || !ok(z.hmRoh)); markiere(r, 'hm_schnell', z.hmRoh === 'Fast', unb || !ok(z.hmRoh));
  for (let i = 1; i <= 10; i++) markiere(r, 'lst', z.luefter === i, unb || isNaN(z.luefter), String(i));
  r.querySelectorAll('[data-nur]').forEach(e => {
    const an = e.dataset.nur === z.modus && z.verbunden;
    e.classList.toggle('gesperrt', !an);
    e.querySelectorAll('button, input').forEach(b => { b.disabled = !an; });
  });
  const w = (k, v) => { const e = r.querySelector(`[data-w="${k}"]`); if (e && e.textContent !== v) e.textContent = v; };
  const sl = sliderBinden(r), sv = sollStand(z);
  if (!SOLL.ziehen) {
    w('soll', grad(sv.wert, 0));
    if (sl) {
      const pos = isNaN(sv.wert) ? (SL_MIN + SL_MAX) / 2 : Math.max(SL_MIN, Math.min(SL_MAX, sv.wert));
      if (Number(sl.value) !== pos) sl.value = String(pos);
      sl.style.setProperty('--mt-p', ((pos - SL_MIN) / (SL_MAX - SL_MIN) * 100) + '%');
      sl.classList.toggle('ausserhalb', !isNaN(sv.wert) && (sv.wert < SL_MIN || sv.wert > SL_MAX));
    }
  }
  const stTxt = {sammeln: '', senden: 'wird übertragen …', nicht: 'nicht übernommen'}[sv.status] || '';
  w('soll_status', stTxt);
  const se = r.querySelector('[data-w="soll_status"]'); if (se) se.classList.toggle('fehl', sv.status === 'nicht');
  w('lst', isNaN(z.luefter) ? '–' : String(z.luefter));
  let hinweis = '';
  if (!z.verbunden) hinweis = 'Keine Bluetooth-Verbindung zum Bedienteil – Werte und Bedienung ruhen, bis sie wieder steht (kann bis 15 min dauern).';
  else if (z.stoerung) hinweis = 'Störung' + (z.code ? ' ' + z.code : '') + (z.fehlerAnzahl > 1 ? ` (+${z.fehlerAnzahl - 1} weitere)` : '') + (z.resetMoeglich ? '' : ' – Rücksetzen bietet die Heizung gerade nicht an.');
  else if (z.modus === 'heizen') hinweis = 'Raum ' + grad(z.raum) + (z.brennt ? ' · Brenner läuft' : ' · Brenner aus');
  else if (z.modus === 'lueften') hinweis = 'Raum ' + grad(z.raum) + ' · nur Umluft, ohne Brenner';
  else hinweis = 'Raum ' + grad(z.raum);
  w('hinweis', hinweis);
  const rs = r.querySelector('button[data-a="reset"]'); if (rs) rs.hidden = !(z.verbunden && z.stoerung && z.resetMoeglich);
}
function wasserFeld(r, z) {
  const unb = !z.verbunden || z.ww === 'unbekannt';
  WW.forEach((x, i) => markiere(r, 'ww', z.ww === x[3], unb, String(i)));
  markiere(r, 'sw_aus', z.wwSchnellBekannt && !z.wwSchnell, !z.verbunden || !z.wwSchnellBekannt);
  markiere(r, 'sw_ein', z.wwSchnell, !z.verbunden || !z.wwSchnellBekannt);
  let hinweis = 'Wasser ' + grad(z.wwTemp);
  if (!z.verbunden) hinweis = 'Keine Bluetooth-Verbindung zum Bedienteil.';
  else if (z.wwSchnell && z.wwRest > 0) hinweis += ' · schnelles Aufheizen noch ' + Math.ceil(z.wwRest / 60) + ' min';
  else if (z.ww !== 'aus' && z.brennt) hinweis += ' · Brenner läuft';
  const e = r.querySelector('[data-w="ww_hinweis"]'); if (e && e.textContent !== hinweis) e.textContent = hinweis;
}

/* Sollwert-Haltelogik. Die Integration setzt den Zustand erst, wenn das Bedienteil den Wert
   zurückmeldet (1–5 s). Bis dahin gilt der gesendete Wert als ausstehend: Er wird angezeigt, und weitere Tipps
   rechnen von ihm aus. Bestätigt das Gerät nicht binnen HALTEN_MS, fällt die Anzeige auf den Gerätewert zurück
   und meldet „nicht übernommen“. Ein Zustand für das ganze Fenster – Cockpit und Heizung-Ansicht steuern dasselbe Gerät. */
const HALTEN_MS = 20000, NICHT_MS = 8000, SAMMELN_MS = 800;
const SOLL = {wert: undefined, gesendet: false, bis: 0, nicht: 0, timer: 0, ziehen: false};
function sollStand(z) {
  const jetzt = Date.now();
  if (SOLL.wert !== undefined && SOLL.gesendet) {
    if (z.soll === SOLL.wert) { SOLL.wert = undefined; SOLL.gesendet = false; SOLL.nicht = 0; }
    else if (jetzt > SOLL.bis) { SOLL.wert = undefined; SOLL.gesendet = false; SOLL.nicht = jetzt + NICHT_MS; }
  }
  if (SOLL.wert !== undefined) return {wert: SOLL.wert, status: SOLL.gesendet ? 'senden' : 'sammeln'};
  return {wert: z.soll, status: jetzt < SOLL.nicht ? 'nicht' : ''};
}
function sollSenden(ctx) {
  clearTimeout(SOLL.timer); SOLL.timer = 0;
  const v = SOLL.wert; if (v === undefined) return;
  const z = zustand(ctx.hass, ctx.E);
  if (v === z.soll) { SOLL.wert = undefined; SOLL.gesendet = false; ctx.neu && ctx.neu(); return; }
  SOLL.gesendet = true; SOLL.bis = Date.now() + HALTEN_MS; SOLL.nicht = 0;
  ctx.hass.callService('climate', 'set_temperature', {entity_id: ctx.E.klima, temperature: v})
    .catch(err => { if (SOLL.wert === v) { SOLL.wert = undefined; SOLL.gesendet = false; } ctx.fehler && ctx.fehler(err); ctx.neu && ctx.neu(); });
  ctx.neu && ctx.neu();
  /* Ohne neue Zustandsmeldung würde der Ablauf sonst nicht angezeigt. */
  setTimeout(() => ctx.neu && ctx.neu(), HALTEN_MS + 100);
  setTimeout(() => ctx.neu && ctx.neu(), HALTEN_MS + NICHT_MS + 200);
}

/* Aktionen. −/+ werden 800 ms gesammelt und dann einmal geschrieben, der Slider schreibt beim Loslassen
   (jeder Schreibvorgang geht per BLE ans Bedienteil). */
function aktion(ctx, a, p) {
  const h = ctx.hass, E = ctx.E, z = zustand(h, E);
  const call = (d, s, data) => h.callService(d, s, data).catch(err => ctx.fehler && ctx.fehler(err));
  const opt = (liste, roh) => liste.includes(roh) ? roh : null;
  switch (a) {
    case 'hv_off': return call('climate', 'set_hvac_mode', {entity_id: E.klima, hvac_mode: 'off'});
    case 'hv_heat': return call('climate', 'set_hvac_mode', {entity_id: E.klima, hvac_mode: 'heat'});
    case 'hv_fan': return call('climate', 'set_hvac_mode', {entity_id: E.klima, hvac_mode: 'fan_only'});
    case 'soll_minus': case 'soll_plus': {
      const basis = sollStand(z).wert; if (isNaN(basis)) return;
      SOLL.wert = Math.max(z.sollMin, Math.min(z.sollMax, basis + (a === 'soll_plus' ? 1 : -1)));
      SOLL.gesendet = false; SOLL.nicht = 0;
      clearTimeout(SOLL.timer); SOLL.timer = setTimeout(() => sollSenden(ctx), SAMMELN_MS);
      return ctx.neu && ctx.neu();
    }
    case 'soll_set': {
      const v = Math.round(Number(p)); if (isNaN(v)) return;
      SOLL.wert = Math.max(z.sollMin, Math.min(z.sollMax, v)); SOLL.gesendet = false;
      return sollSenden(ctx);
    }
    case 'hm_komfort': { const o = opt(z.hmOptionen, 'Comfort'); return o && call('select', 'select_option', {entity_id: E.heizmodus, option: o}); }
    case 'hm_schnell': { const o = opt(z.hmOptionen, 'Fast'); return o && call('select', 'select_option', {entity_id: E.heizmodus, option: o}); }
    case 'lst': return call('number', 'set_value', {entity_id: E.luefter, value: Number(p)});
    case 'ww': { const w = WW[Number(p)]; const o = w && opt(z.wwOptionen, w[0]); return o && o !== z.wwRoh && call('select', 'select_option', {entity_id: E.ww, option: o}); }
    case 'sw_ein': return call('switch', 'turn_on', {entity_id: E.wwSchnell});
    case 'sw_aus': return call('switch', 'turn_off', {entity_id: E.wwSchnell});
    case 'reset': return z.resetMoeglich && call('button', 'press', {entity_id: E.reset});
    case 'mehr': case 'mehr_ww': {
      const ev = new Event('hass-more-info', {bubbles: true, composed: true});
      ev.detail = {entityId: a === 'mehr' ? E.klima : E.ww}; (ctx.knoten || document.body).dispatchEvent(ev); return;
    }
  }
}

/* Gemeinsames CSS der Bedienfelder. Farben über Variablen, damit Cockpit-Dialog und Dashboard-Karte dieselben Regeln nutzen. */
const FELD_CSS = `
  .mt-feld .zeile{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid var(--mt-linie)}
  .mt-feld .zeile > span{font-weight:700;font-size:15px}
  .mt-feld .zeile .wert{font-weight:400}
  .mt-feld .seg{display:flex;border:1.5px solid var(--mt-rand);border-radius:10px;overflow:hidden}
  .mt-feld button{font:inherit}
  .mt-feld .seg button,.mt-feld .stufen button,.mt-feld .pm button,.mt-feld .ww-tasten button{font-size:15px;font-weight:700;min-height:44px;min-width:64px;border:0;background:var(--mt-knopf);color:var(--mt-knopf-text);cursor:pointer}
  .mt-feld .seg button + button{border-left:1.5px solid var(--mt-rand)}
  .mt-feld button.akt{background:var(--mt-akt);color:#fff}
  .mt-feld button.unb{background:repeating-linear-gradient(135deg,var(--mt-knopf) 0 6px,var(--mt-streifen) 6px 12px)}
  .mt-feld button:disabled{cursor:default}
  .mt-feld .gesperrt{opacity:.38}
  .mt-feld .stufen{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:4px 0 10px}
  .mt-feld .stufen button{border:1.5px solid var(--mt-rand);border-radius:10px;min-width:0}
  .mt-feld .pm{display:flex;align-items:center;gap:8px}
  .mt-feld .pm button{border:1.5px solid var(--mt-rand);border-radius:10px;min-width:48px;font-size:22px}
  .mt-feld .pm b{min-width:76px;text-align:center;font-size:18px}
  .mt-feld .ww-tasten{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:2px 0 12px}
  .mt-feld .ww-tasten button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:0;min-height:62px;border:1.5px solid var(--mt-rand);border-radius:12px}
  .mt-feld .ww-tasten b{font-size:17px}
  .mt-feld .ww-tasten small{font-size:12.5px;font-weight:400;opacity:.85}
  .mt-feld .hinweis{font-size:13px;color:var(--mt-sub);margin:4px 0 6px;min-height:1em}
  .mt-feld .reset{display:block;width:100%;min-height:44px;margin:4px 0;border:1.5px solid #9E2A2B;border-radius:10px;background:transparent;color:#d0342c;font-size:15px;font-weight:700;cursor:pointer}
  .mt-feld .reset[hidden]{display:none}
  .mt-feld .mehr{display:block;width:100%;margin-top:4px;min-height:44px;border:0;background:none;font-size:14px;font-weight:700;color:var(--mt-link);cursor:pointer}
  .mt-feld .soll-kopf{padding-bottom:2px}
  .mt-feld .soll-anz{display:flex;align-items:baseline;gap:10px}
  .mt-feld .soll-anz b{font-size:22px;min-width:64px;text-align:right}
  .mt-feld .soll-anz small{font-size:13px;color:var(--mt-sub)}
  .mt-feld .soll-anz small.fehl{color:#d0342c;font-weight:700}
  .mt-feld .soll-regler{display:flex;align-items:flex-start;gap:10px;padding:2px 0 8px}
  .mt-feld .soll-regler > button{flex:0 0 auto;min-width:44px;min-height:44px;border:1.5px solid var(--mt-rand);border-radius:10px;background:var(--mt-knopf);color:var(--mt-knopf-text);font-size:22px;font-weight:700;cursor:pointer}
  .mt-feld .soll-regler .schiene{flex:1 1 auto;min-width:0;display:flex;flex-direction:column}
  .mt-feld input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:44px;margin:0;background:transparent;touch-action:pan-y;cursor:pointer}
  .mt-feld input[type=range]:disabled{cursor:default}
  .mt-feld input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(to right,var(--mt-akt) var(--mt-p,50%),var(--mt-rand) var(--mt-p,50%))}
  .mt-feld input[type=range]::-moz-range-track{height:8px;border-radius:4px;background:linear-gradient(to right,var(--mt-akt) var(--mt-p,50%),var(--mt-rand) var(--mt-p,50%))}
  .mt-feld input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:30px;height:30px;margin-top:-11px;border-radius:50%;background:#fff;border:3px solid var(--mt-akt);box-shadow:0 1px 4px rgba(0,0,0,.35)}
  .mt-feld input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#fff;border:3px solid var(--mt-akt);box-shadow:0 1px 4px rgba(0,0,0,.35)}
  .mt-feld input[type=range].ausserhalb::-webkit-slider-thumb{border-style:dashed}
  .mt-feld input[type=range].ausserhalb::-moz-range-thumb{border-style:dashed}
  .mt-feld .skala{display:flex;justify-content:space-between;padding:0 9px;margin-top:-6px;font-size:12px;color:var(--mt-sub)}
`;

window.MALIBU_TRUMA = {
  version: '1.0.0', E: E0, teile: {truma_heizung: HEIZUNG_SVG, truma_therme: THERME_SVG},
  zustand, statusHeizung, statusWasser, heizungGrafik, thermeGrafik,
  heizungFeldHTML, wasserFeldHTML, heizungFeld, wasserFeld, aktion, sollStand, FELD_CSS
};

/* ---------- Dashboard-Karte ---------- */
const KARTE_CSS = `
  :host{display:block;font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;
    --mt-linie:var(--divider-color,#33414a);--mt-rand:#52636e;--mt-knopf:var(--secondary-background-color,#27343d);--mt-knopf-text:var(--primary-text-color,#e3eaef);
    --mt-streifen:rgba(127,127,127,.25);--mt-akt:#1f7fd1;--mt-sub:var(--secondary-text-color,#9fb0bb);--mt-link:#6db9f5}
  :host([data-hell]){--mt-rand:#aab9c2;--mt-akt:#0061AE;--mt-link:#0061AE}
  ha-card{padding:14px 16px 8px}
  .kopf{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
  .kopf h2{margin:0;font-size:20px;font-weight:700;color:var(--mt-link)}
  .kopf .status{font-size:14px;color:var(--mt-sub);text-align:right}
  .held{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;margin:8px 0 6px}
  .held .grafik svg{display:block;width:100%;height:auto;max-height:190px}
  .werte{display:flex;flex-direction:column;gap:6px}
  .werte .w{display:flex;flex-direction:column}
  .werte .w small{font-size:12px;font-weight:700;letter-spacing:.07em;color:var(--mt-sub)}
  .werte .w b{font-size:30px;line-height:1.1}
  .werte .w b.klein{font-size:20px}
  .fehler{color:#d0342c;font-size:13px;min-height:0}
  @media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
`;
class MalibuTrumaCard extends HTMLElement {
  setConfig(c) {
    c = c || {};
    if (c.bereich && !['heizung', 'wasser'].includes(c.bereich)) throw new Error('bereich: heizung oder wasser');
    this._c = Object.assign({bereich: 'heizung'}, c);
    this._E = Object.assign({}, E0, c.entities || {});
    this._ctx = {E: this._E, knoten: this, neu: () => this._render(), fehler: e => this._fehler(e)};
    if (this.shadowRoot) this._baue();
  }
  getCardSize() { return this._c && this._c.bereich === 'wasser' ? 6 : 8; }
  getGridOptions() { return {columns: 'full', rows: 'auto'}; }
  set hass(h) { this._h = h; this._ctx.hass = h; if (!this.shadowRoot) this._baue(); this._render(); }
  _baue() {
    if (!this.shadowRoot) this.attachShadow({mode: 'open'});
    const heiz = this._c.bereich !== 'wasser';
    this.shadowRoot.innerHTML = `<style>${KARTE_CSS}${FELD_CSS}</style>
      <ha-card><div class="kopf"><h2>${this._c.titel || (heiz ? 'Heizung' : 'Warmwasser')}</h2><span class="status" data-w="status">–</span></div>
      <div class="held"><div class="grafik">${heiz ? HEIZUNG_SVG : THERME_SVG}</div>
        <div class="werte">${heiz
          ? '<div class="w"><small>RAUM</small><b data-w="raum">–</b></div><div class="w"><small>SOLL</small><b class="klein" data-w="soll2">–</b></div>'
          : '<div class="w"><small>WASSER</small><b data-w="wasser">–</b></div><div class="w"><small>STUFE</small><b class="klein" data-w="stufe">–</b></div>'}</div></div>
      <div class="mt-feld">${heiz ? heizungFeldHTML() : wasserFeldHTML()}</div><div class="fehler" data-w="fehler"></div></ha-card>`;
    this.shadowRoot.querySelector('.mt-feld').addEventListener('click', ev => {
      const b = ev.target.closest('button[data-a]'); if (!b || b.disabled || !this._h) return;
      this._fehlerText = ''; aktion(this._ctx, b.dataset.a, b.dataset.p);
    });
  }
  _fehler(e) { this._fehlerText = 'Befehl nicht ausgeführt: ' + ((e && e.message) || e); this._render(); }
  _render() {
    const h = this._h; if (!h || !this.shadowRoot) return;
    const r = this.shadowRoot, z = zustand(h, this._E);
    if (h.themes && h.themes.darkMode === false) this.setAttribute('data-hell', ''); else this.removeAttribute('data-hell');
    const w = (k, v) => { const e = r.querySelector(`[data-w="${k}"]`); if (e && e.textContent !== v) e.textContent = v; };
    if (this._c.bereich !== 'wasser') {
      heizungGrafik(r, z); heizungFeld(r, z);
      w('status', statusHeizung(z)); w('raum', grad(z.raum)); w('soll2', !z.verbunden || z.modus === 'unbekannt' ? '–' : z.modus === 'heizen' ? grad(sollStand(z).wert, 0) + ' · ' + z.hm : (z.modus === 'lueften' ? 'Lüften' : 'Aus'));
    } else {
      thermeGrafik(r, z); wasserFeld(r, z);
      w('status', statusWasser(z)); w('wasser', grad(z.wwTemp)); w('stufe', !z.verbunden || z.ww === 'unbekannt' ? '–' : (z.wwText + (z.ww !== 'aus' ? ' · ' + WW.find(x => x[3] === z.ww)[2] : '')));
    }
    w('fehler', this._fehlerText || '');
  }
}
if (!customElements.get('malibu-truma-card')) customElements.define('malibu-truma-card', MalibuTrumaCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'malibu-truma-card'))
  window.customCards.push({type: 'malibu-truma-card', name: 'Malibu Truma', description: 'Heizung oder Warmwasser der Truma Combi 6 im Malibu-Stil'});
})();
