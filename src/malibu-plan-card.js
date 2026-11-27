/* malibu-plan-card – Grundriss eines Wohnmobils mit Live-Werten, Energiefluss und Geraetegrafiken fuer Home Assistant.
   Teil des Pakets malibu-plan-card, siehe README.md. SPDX-License-Identifier: MIT · https://opensource.org/licenses/MIT */
const GR="#4E8A3A", AM="#C47F17", RD="#C0483A", OF="#c9c9c7", BL="#2E7FA8";
/* Flusslinien: Grundfarbe waehlbar, Rot nur im Warnfall (Aufbaubatterie entlaedt bei niedrigem SoC). */
const FLOW_FARBE = {gelb:"#F5A800", blau:"#0061AE"};
/* Im Dunkelmodus hellere Toene: CI-Blau haette auf dem dunklen Grund zu wenig Kontrast. */
const FLOW_FARBE_DUNKEL = {gelb:"#FFC531", blau:"#3FA2F2"};
const FLOW_WARN = "#D0342C", FLOW_WARN_DUNKEL = "#FF5A4F", FLOW_AUS = "#cfcfcd", FLOW_AUS_DUNKEL = "#4a5a64";
const THEME_KEY = "malibu-plan-card-theme";
const SOC_WARN = 30;
const num = (h,e) => { const s=h.states[e]; if(!s) return NaN; const v=parseFloat(s.state); return isNaN(v)?NaN:v; };
const st  = (h,e) => (h.states[e]||{}).state;
const ok  = v => v!==undefined && v!==null && v!=='unavailable' && v!=='unknown';
const de  = (v,d) => isNaN(v) ? null : v.toFixed(d).replace('.',',');
const soc = v => isNaN(v)?OF : v>=60?GR : v>=30?AM : RD;
const gasCol = v => isNaN(v)?OF : v<10?RD : v<30?AM : GR;
const WRk  = {on:'ein',off:'aus',inverter_only:'nur WR',charger_only:'nur Laden'};
const WRm  = {off:'aus',inverting:'Wechselrichten',charging:'Laden der Aufbaubatterie',bordnetz:'Versorgt das Bordnetz',passthrough:'Landstrom durchgeleitet',powerassist:'PowerAssist',alarm:'Störung',unknown:'Zustand unbekannt'};
const SRC  = {on:'Landstrom',off:'Autark'};
const MPPT = {bulk:'Bulk',absorption:'Absorption',float:'Float',off:'aus',equalize:'Equalize'};
const WX   = {cloudy:'bewölkt',sunny:'sonnig',clear:'klar','clear-night':'klar',rainy:'Regen',pouring:'Starkregen',partlycloudy:'teils bewölkt',fog:'Nebel',windy:'windig',snowy:'Schnee',hail:'Hagel',lightning:'Gewitter','lightning-rainy':'Gewitter',exceptional:'außergewöhnlich','snowy-rainy':'Schneeregen'};
const E_STANDARD = {
  pv:'sensor.solarlader_leistung_pv_ertrag',  pvTag:'sensor.solarlader_ertrag_heute',
  pvSt:'sensor.solarlader_zustand',           pvSw:'switch.solarlader',
  pvMode:'sensor.solarlader_mppt_betriebsmodus',
  soc:'sensor.shunt_ladestand',               volt:'sensor.shunt_dc_bus_spannung',
  batW:'sensor.shunt_leistung',               dc:'sensor.cerbo_gx_dc_verbrauch',
  ac:'sensor.cerbo_gx_verbrauchsleistung_l1', wr:'select.wechselrichter',
  wrDc:'sensor.wechselrichter_dc_leistung',   wrI:'sensor.wechselrichter_dc_stromstarke',
  wrU:'sensor.wechselrichter_dc_spannung',
  /* Landstrom: Shelly im CEE-Pfad vor dem MultiPlus. src = Stecker hat Spannung (on/off),
     netz = Netzbezug gesamt am CEE (inkl. Kuehlschrank und EBL, die nicht ueber den MultiPlus laufen). */
  src:'binary_sensor.landstrom',
  netz:'sensor.landstrom_leistung',
  netzHeute:'sensor.landstrom_heute',
  /* D+-Freigabe des Lippert-Boosters ueber Cerbo-Relais 2 (Motorladung). */
  dplus:'switch.12v_ladung_durch_motor_zustand',
  /* Garage 230 V: Shelly Plug M Gen3 an AC-Out-1. Ohne 230 V an der Dose ist der Shelly stromlos -> unavailable. */
  garage:'switch.garage_garage_230v',
  garageW:'sensor.garage_garage_230v_leistung',
  gridW:'sensor.landstrom_leistung',
  start:'sensor.shunt_spannung_der_hilfsbatterie',
  innen:'sensor.innen_temperatur',    innenH:'sensor.innen_luftfeuchtigkeit',
  schlaf:'sensor.wohnraum_shelly_ht_temperatur', schlafH:'sensor.wohnraum_shelly_ht_luftfeuchtigkeit',
  aussen:'sensor.aussen_temperatur',  aussenH:'sensor.aussen_luftfeuchtigkeit',
  wetter:'weather.malibu',            kuehl:'sensor.kuhlschrank_temperatur',
  fan:'switch.aussen_kuhlschranklufter',
  fanCtl:'fan.aussen_kuhlschranklufter_kuhlschranklufter',
  gasR:'sensor.gas_rechts_fullstand', gasL:'sensor.gas_links_fullstand',
  /* Aktive Gasflasche: Merker einer Automation „Gas: Flaschenumschaltung melden“, ihr Indiz
     (Rechts/Links nur, wenn die Messung die Flasche gerade selbst belegt, sonst „unbestimmt“) und der
     Brennerstatus der Truma (running = es wird Gas entnommen, gilt auch fürs Warmwasser). */
  gasAktiv:'input_select.gas_aktive_flasche', gasIndiz:'sensor.gas_aktive_flasche_indiz',
  trumaStatus:'sensor.wohnraum_truma_inetx_heizstatus',
  netA:'sensor.camper_net_cn_2_0_pro_camper_funkstandard',
  netR:'binary_sensor.camper_net_cn_2_0_pro_camper_roaming',
  netP:'sensor.camper_net_cn_2_0_pro_camper_provider',
  netD:'sensor.camper_net_cn_2_0_pro_camper_signal_rsrp',
  /* Kachel INTERNET: aktiver Uplink des CamperNet, Extender-SSID und -Signal, Roaming-Netz, Ping-Check; Starlink Mini. */
  netU:'sensor.camper_net_cn_2_0_pro_camper_uplink',
  netS:'sensor.system_camper_net_cn_2_0_pro_camper_wlan_extender',
  netW:'sensor.system_camper_net_cn_2_0_pro_camper_wlan_signal',
  netRP:'sensor.camper_net_cn_2_0_pro_camper_roaming_provider',
  netPing:'sensor.system_camper_net_cn_2_0_pro_ping_check',
  slOn:'binary_sensor.starlink_konnektivitat', slRuhe:'binary_sensor.starlink_ruhezustand',
  slPing:'sensor.starlink_ping',               slDown:'sensor.starlink_downlink_durchsatz',
  /* MaxxFan (ESP32-Steuerplatine). Die Luftrichtung wird aus dem Textsensor gelesen: er haengt am
     Global direction_is_exhaust der Platine. Der Schalter mfAbluft kann davon abweichen
     (Schalter aus, Sensor "Abluft") und dient nur zum Stellen. */
  mf:'fan.maxxfan',                   mfHaube:'switch.maxxfan_haube',
  mfAbluft:'switch.maxxfan_abluft',   mfRichtung:'sensor.maxxfan_luftrichtung',
  mfAuto:'switch.maxxfan_automatik',  mfSoll:'number.maxxfan_solltemperatur',
  mfRaum:'sensor.maxxfan_raumtemperatur',
  /* Betriebsmodus (Urlaub/Standby), input_select mit zwei Optionen (siehe mode_options). */
  bm:'input_select.betriebsmodus',
  /* Restzeit bis voll in Minuten (Template-Helfer). Nur verfügbar, wenn die Aufbaubatterie mit mindestens 2 A lädt,
     im Modus Urlaub oder bei fälliger Vollladung und unter 24 h – sonst unavailable. */
  zbv:'sensor.aufbaubatterie_zeit_bis_voll',
};
const BM_STANDARD = {urlaub:'Urlaub', standby:'Standby'};
const ALARME_STANDARD = ['sensor.wechselrichter_uberlast_alarm','sensor.wechselrichter_ubertemperatur_alarm',
  'sensor.wechselrichter_alarm_bei_schwacher_batterie','sensor.wechselrichter_alarm_bei_hoher_dc_spannung',
  'sensor.wechselrichter_alarm_bei_hohem_dc_strom','sensor.wechselrichter_restwelligkeitsalarm',
  'sensor.wechselrichter_temperatursensor_alarm','sensor.wechselrichter_spannungssensor_alarm'];
/* Klick oeffnet more-info. Schluessel sind Element-IDs (auch die Wurzel-IDs der Geraetegrafiken). */
const clickZiele = E => ({
  pvmodul1:E.pv, pvmodul2:E.pvTag, mppt10030:E.pvSt, multiplus:E.wr, cee:E.netz, kachel_start:E.start,
  'consumer-ac':E.ac, 'consumer-dc':E.dc, 'battery-1':E.soc, 'battery-2':E.soc,
  gas_r_grp:E.gasR, gas_l_grp:E.gasL,
});
/* Flaschengeometrie in lokalen SVG-Einheiten: Fuellraum von y=18 (oben) bis y=112 (Boden). */
const GAS_TOP = 18, GAS_BOTTOM = 112, GAS_H = GAS_BOTTOM - GAS_TOP;
/* Tempo der Flussanimation: je Pfad eigene Referenzleistung, damit jede Linie
   ihren vollen Tempobereich nutzt. Beide Abschnitte des DC-Strangs teilen sich
   eine Referenz, sonst wechselte das Tempo am WR-Abzweig ohne Grund. Wurzelkennlinie, weil sonst kleine Leistungen
   alle gleich langsam aussehen. */
const T_LANGSAM = 3.8, T_SCHNELL = 0.7;
const dauer = (w, ref) => {
  const f = Math.min(1, Math.abs(w) / ref);
  return (T_LANGSAM - (T_LANGSAM - T_SCHNELL) * Math.sqrt(f)).toFixed(2) + 's';
};

/* ---- Zustandsfunktionen der Geraetegrafiken ---- */
const MG = (function () {
  const NS = 'http://www.w3.org/2000/svg';
  const modes = ['off', 'inverting', 'charging', 'passthrough', 'powerassist', 'alarm', 'unknown'];
  function requireSvg(svg) {
    if (!svg || svg.namespaceURI !== NS || svg.localName !== 'svg') throw new TypeError('Ein direkt eingebundenes SVG-Element ist erforderlich.');
  }
  function number(value) {
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    if (typeof value === 'string' && !value.trim()) return null;
    const result = Number(typeof value === 'string' ? value.replace(',', '.') : value);
    return Number.isFinite(result) ? result : null;
  }
  function accessibleName(svg, label) { svg.querySelector('title').textContent = label; svg.setAttribute('aria-label', label); }
  function outlinedValue(svg, value) {
    const target = svg.querySelector('[id$="-soc-value"]');
    const defs = new Map(Array.from(svg.querySelectorAll('[data-char]'), e => [e.dataset.char, e]));
    let width = 0;
    const letters = Array.from(value, char => {
      const glyph = defs.get(char);
      if (!glyph) throw new Error('Unbekanntes Zeichen in der Ladeanzeige.');
      const use = document.createElementNS(NS, 'use');
      use.setAttribute('href', '#' + glyph.id);
      use.setAttribute('x', String(width));
      width += Number(glyph.dataset.advance);
      return use;
    });
    target.replaceChildren(...letters);
    target.setAttribute('transform', `translate(${301 - width * 0.03} 202) scale(0.03)`);
    target.setAttribute('aria-label', value === '–' ? 'Ladezustand unbekannt' : value);
  }
  function setBattery(svg, options = {}) {
    requireSvg(svg);
    const s = number(options.soc);
    const valid = s !== null && s >= 0 && s <= 100;
    const status = valid ? (options.charging === true ? 'charging' : options.low === true ? 'low' : 'normal') : 'unknown';
    svg.dataset.status = status;
    svg.dataset.variant = options.variant === 'pro' ? 'pro' : 'classic';
    svg.querySelector('[id$="-soc-fill"]').setAttribute('width', String(valid ? 175 * s / 100 : 0));
    const label = valid ? `${Math.round(s)} %` : '–';
    outlinedValue(svg, label);
    svg.querySelector('[id$="-soc"]').setAttribute('aria-label', valid ? `Ladezustand ${label}` : 'Ladezustand unbekannt');
    accessibleName(svg, `Berger LiFePO₄ 120 Ah: ${valid ? label : 'Ladezustand unbekannt'}`);
  }
  function setMultiPlus(svg, mode) {
    requireSvg(svg);
    svg.dataset.mode = modes.includes(mode) ? mode : 'unknown';
    accessibleName(svg, 'MultiPlus Compact: ' + WRm[svg.dataset.mode]);
  }
  function setCEE(svg, options = {}) {
    requireSvg(svg);
    const connection = ['connected','disconnected','unknown'].includes(options.connection) ? options.connection : 'unknown';
    let powered = options.powered === true ? 'true' : options.powered === false ? 'false' : 'unknown';
    if (connection === 'disconnected' && powered === 'true') powered = 'unknown';
    svg.dataset.connection = connection;
    svg.dataset.powered = powered;
    const names = {connected:'Kabel gesteckt',disconnected:'Kabel getrennt',unknown:'Kabelzustand unbekannt'};
    const supply = {true:'Spannung vorhanden',false:'Keine Spannung',unknown:'Spannung unbekannt'};
    accessibleName(svg, `CEE: ${names[connection]}, ${supply[powered]}`);
  }
  function setConsumer(svg, active) {
    requireSvg(svg);
    svg.dataset.state = active === true ? 'active' : active === false ? 'off' : 'unknown';
    accessibleName(svg, `${svg.id.includes('consumer-ac') ? 'Wechselstromverbraucher' : 'Gleichstromverbraucher'}: ${active === true ? 'aktiv' : active === false ? 'aus' : 'unbekannt'}`);
  }
  function setMaxxFan(svg, options = {}) {
    requireSvg(svg);
    const lid = ['open','closed'].includes(options.lid) ? options.lid : 'unknown';
    let running = options.running === true ? 'true' : options.running === false ? 'false' : 'unknown';
    const rawSpeed = number(options.speed);
    const speed = rawSpeed !== null && rawSpeed >= 0 && rawSpeed <= 100 ? rawSpeed : null;
    if (running === 'true' && speed === 0) running = 'unknown';
    const direction = ['intake','exhaust'].includes(options.direction) ? options.direction : 'unknown';
    svg.dataset.lid = lid; svg.dataset.running = running; svg.dataset.direction = direction;
    /* Illustrative Bewegung, keine behauptete physische Drehzahl. */
    svg.style.setProperty('--fan-duration', `${speed === null ? 2 : 4 - speed * 0.032}s`);
    const lids = {open:'offen',closed:'geschlossen',unknown:'unbekannt'};
    const states = {true:'an',false:'aus',unknown:'unbekannt'};
    const directions = {intake:'Zuluft',exhaust:'Abluft',unknown:'Luftrichtung unbekannt'};
    accessibleName(svg, `MAXXFAN Deluxe: Haube ${lids[lid]}, Ventilator ${states[running]}, ${directions[direction]}`);
  }
  return { setBattery, setMultiPlus, setCEE, setConsumer, setMaxxFan };
})();

const KARTEN_CSS = `
  :host{--ci-blau:#0061AE;--ci-gruen:#54A92F;--ci-rot:#9E2A2B;font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif}
  ha-card{padding:8px;overflow:hidden;position:relative;display:block}
  :host([data-theme=dunkel]) ha-card{background:#141b20;color:#f1f4f6;border-color:#2a3740}
  :host([data-theme=hell]) ha-card{background:#ffffff;color:#2c2c2e}
  .buehne > svg{display:block;width:100%;height:auto}
  .buehne.zoom{overflow-x:auto;-webkit-overflow-scrolling:touch}
  .buehne.zoom > svg{width:1000px;max-width:none}
  [data-clickable]{cursor:pointer}
  .leiste{display:none;justify-content:flex-end;padding:0 0 6px}
  .leiste.an{display:flex}
  .leiste button{font:inherit;font-size:14px;font-weight:700;color:var(--ci-blau);background:#edf5fb;border:1.5px solid #aac6de;border-radius:999px;min-height:40px;padding:0 16px;cursor:pointer}
  :host([data-theme=dunkel]) .leiste button{color:#cfe3f3;background:#22303a;border-color:#465761}
  .dlg-hg{position:fixed;inset:0;background:rgba(20,30,40,.45);display:none;align-items:center;justify-content:center;z-index:9;padding:12px}
  .dlg-hg.offen{display:flex}
  .dlg{background:#fff;color:#2c2c2e;border-radius:16px;width:min(440px,100%);max-height:94vh;overflow:auto;box-shadow:0 12px 40px rgba(0,0,0,.3);padding:16px 18px 14px}
  .dlg h3{margin:0 0 2px;font-size:20px;color:var(--ci-blau);display:flex;justify-content:space-between;align-items:center}
  .dlg .zu{border:0;background:none;font-size:28px;line-height:1;min-width:44px;min-height:44px;color:#55555a;cursor:pointer}
  .dlg .stat{font-size:14px;color:#6b7075;margin:0 0 10px}
  .dlg .zeile{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid #e6e6e4}
  .dlg .zeile > span{font-weight:700;font-size:15px}
  .dlg .seg{display:flex;border:1.5px solid #aab9c2;border-radius:10px;overflow:hidden}
  .dlg .seg button,.dlg .stufen button,.dlg .pm button{font:inherit;font-size:15px;font-weight:700;min-height:44px;min-width:64px;border:0;background:#f5f7f8;color:#243c4b;cursor:pointer}
  .dlg .seg button + button{border-left:1.5px solid #aab9c2}
  .dlg button.akt{background:var(--ci-blau);color:#fff}
  .dlg button.unb{background:repeating-linear-gradient(135deg,#f5f7f8 0 6px,#e3e8eb 6px 12px)}
  .dlg .stufen{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:4px 0 10px}
  .dlg .stufen button{border:1.5px solid #aab9c2;border-radius:10px;min-width:0}
  .dlg .pm{display:flex;align-items:center;gap:8px}
  .dlg .pm button{border:1.5px solid #aab9c2;border-radius:10px;min-width:48px;font-size:22px}
  .dlg .pm b{min-width:84px;text-align:center;font-size:18px}
  .dlg .hinweis{font-size:12.5px;color:#7a7a7e;margin:2px 0 8px}
  .dlg .mehr{display:block;width:100%;margin-top:8px;min-height:44px;border:0;background:none;font:inherit;font-size:14px;font-weight:700;color:var(--ci-blau);cursor:pointer}
  :host([data-theme=dunkel]) .dlg{background:#1c262d;color:#f1f4f6;box-shadow:0 12px 40px rgba(0,0,0,.6)}
  :host([data-theme=dunkel]) .dlg h3,:host([data-theme=dunkel]) .dlg .mehr{color:#6db9f5}
  :host([data-theme=dunkel]) .dlg .zu{color:#b6c3cc}
  :host([data-theme=dunkel]) .dlg .stat,:host([data-theme=dunkel]) .dlg .hinweis{color:#9fb0bb}
  :host([data-theme=dunkel]) .dlg .zeile{border-top-color:#33414a}
  :host([data-theme=dunkel]) .dlg .seg,:host([data-theme=dunkel]) .dlg .stufen button,:host([data-theme=dunkel]) .dlg .pm button{border-color:#52636e}
  :host([data-theme=dunkel]) .dlg .seg button + button{border-left-color:#52636e}
  :host([data-theme=dunkel]) .dlg .seg button,:host([data-theme=dunkel]) .dlg .stufen button,:host([data-theme=dunkel]) .dlg .pm button{background:#27343d;color:#e3eaef}
  :host([data-theme=dunkel]) .dlg button.akt{background:#1f7fd1;color:#fff}
  :host([data-theme=dunkel]) .dlg button.unb{background:repeating-linear-gradient(135deg,#27343d 0 6px,#33414a 6px 12px)}
  .dlg .bm-seg{flex:1}
  .dlg .bm-seg button{flex:1}
  .dlg{--mt-linie:#e6e6e4;--mt-rand:#aab9c2;--mt-knopf:#f5f7f8;--mt-knopf-text:#243c4b;--mt-streifen:#e3e8eb;--mt-akt:var(--ci-blau);--mt-sub:#6b7075;--mt-link:var(--ci-blau)}
  :host([data-theme=dunkel]) .dlg{--mt-linie:#33414a;--mt-rand:#52636e;--mt-knopf:#27343d;--mt-knopf-text:#e3eaef;--mt-streifen:#33414a;--mt-akt:#1f7fd1;--mt-sub:#9fb0bb;--mt-link:#6db9f5}
  @keyframes gaspuls{0%,100%{opacity:1}50%{opacity:.35}}
  .gas-fuss-puls{animation:gaspuls 2.4s ease-in-out infinite}
  @media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}
`;
const DIALOG_HTML = `
  <div class="dlg" role="dialog" aria-modal="true" aria-label="Dachlüfter MaxxFan">
    <h3>Dachlüfter MaxxFan <button class="zu" data-a="zu" aria-label="Schließen">×</button></h3>
    <p class="stat" id="mf_stat">–</p>
    <div class="zeile"><span>Lüfter</span><div class="seg"><button data-a="fan_aus">Aus</button><button data-a="fan_ein">Ein</button></div></div>
    <div class="zeile" style="border-top:0;padding-bottom:0"><span>Stufe</span><span id="mf_pct" style="font-weight:400">–</span></div>
    <div class="stufen" id="mf_stufen"></div>
    <div class="zeile"><span>Luftrichtung</span><div class="seg"><button data-a="dir_raus">Raus</button><button data-a="dir_rein">Rein</button></div></div>
    <div class="zeile"><span>Haube</span><div class="seg"><button data-a="haube_zu">Zu</button><button data-a="haube_auf">Auf</button></div></div>
    <p class="hinweis">Haubenstellung ist ein Modellwert der Platine ohne Endlagenrückmeldung. Lüfter ein öffnet die Haube mit.</p>
    <div class="zeile"><span>Thermostat-Automatik</span><div class="seg"><button data-a="auto_aus">Aus</button><button data-a="auto_ein">Ein</button></div></div>
    <div class="zeile"><span>Solltemperatur</span><div class="pm"><button data-a="soll_minus" aria-label="kälter">−</button><b id="mf_soll">–</b><button data-a="soll_plus" aria-label="wärmer">+</button></div></div>
    <p class="hinweis" id="mf_raum">Raum –</p>
    <button class="mehr" data-a="mehr">Verlauf und Details</button>
  </div>`;
/* Betriebsmodus-Dialog im Stil des MaxxFan-Dialogs. Das Logo schaltet nie direkt - Schutz gegen versehentliches Tippen. */
const DIALOG_BM_HTML = `
  <div class="dlg" role="dialog" aria-modal="true" aria-label="Betriebsmodus">
    <h3>Betriebsmodus <button class="zu" data-a="zu" aria-label="Schließen">×</button></h3>
    <div class="zeile" style="border-top:0"><div class="seg bm-seg"><button data-a="bm_urlaub">Urlaub</button><button data-a="bm_standby">Standby</button></div></div>
  </div>`;

class MalibuPlanCard extends HTMLElement {
  constructor(){ super(); this._konfig({}); }
  /* Kartenoptionen: entities / truma_entities ueberschreiben einzelne Entity-IDs, alarm_entities ersetzt die Alarmliste,
     mode_options nennt die Optionen des Betriebsmodus-Helfers, starlink_ssid die SSID, an der der Starlink-Uplink erkannt wird. */
  _konfig(c){
    this._c = c || {};
    this._E = Object.assign({}, E_STANDARD, this._c.entities || {});
    this._alarme = Array.isArray(this._c.alarm_entities) ? this._c.alarm_entities.slice() : ALARME_STANDARD.slice();
    this._bm = Object.assign({}, BM_STANDARD, this._c.mode_options || {});
    this._slSsid = typeof this._c.starlink_ssid === 'string' ? this._c.starlink_ssid : '';
  }
  _trumaE(){ const T = window.MALIBU_TRUMA; return Object.assign({}, T && T.E, this._c.truma_entities || {}); }
  static getStubConfig(){ return {}; }
  setConfig(c){ this._konfig(c); if(this.shadowRoot && this._layout){ this._baue(this._layout); if(this._h) this.hass = this._h; } }
  _ready(){ const P = window.MALIBU_PARTS;
    return typeof window.MALIBU_PLAN_SVG === 'string' && typeof window.MALIBU_PLAN_SVG_HOCH === 'string' && !!P &&
      ['multiplus','battery1','cee','maxxfan','ac','dc','mppt','pv1','betrieb_urlaub','betrieb_standby','motor_dplus','garage_plug'].every(k => typeof P[k] === 'string'); }
  _trumaBereit(){ const T = window.MALIBU_TRUMA; return !!(T && T.teile && T.zustand); }
  getCardSize(){ return 8; }
  getGridOptions(){ return {columns:'full', rows:'auto'}; }

  _teil(name){
    const P = window.MALIBU_PARTS;
    /* Batterie 2 ist Batterie 1 mit anderen IDs. */
    if(name === 'battery2') return P.battery1.replace(/battery-1/g,'battery-2').replace(/Batterie 1/g,'Batterie 2');
    if(name === 'pv2') return P.pv1.replace(/pvmodul1/g,'pvmodul2').replace(/Variante 1/g,'Variante 2');
    if(name.indexOf('truma_') === 0){ const T = window.MALIBU_TRUMA; return T && T.teile ? T.teile[name] : undefined; }
    return P[name];
  }
  _svgText(layout){
    const css = (window.MALIBU_PLAN_SVG.match(/<style>([\s\S]*?)<\/style>/)||[])[1] || '';
    const roh = layout === 'hoch' ? window.MALIBU_PLAN_SVG_HOCH.replace('/*CSS*/', css) : window.MALIBU_PLAN_SVG;
    return roh.replace(/<svg data-part="([\w-]+)"([^>]*?)\/>/g, (m, name, attr) => {
      const t = this._teil(name);
      return t ? t.replace('<svg ', '<svg' + attr + ' data-part-root="" ') : '';
    });
  }
  _init(){
    this.attachShadow({mode:'open'});
    this.shadowRoot.innerHTML =
      `<style>${KARTEN_CSS}</style>
       <ha-card><div class="leiste"><button id="umschalter" type="button"></button></div><div class="buehne"></div>
       <div class="dlg-hg" id="dlg">${DIALOG_HTML}</div>
       <div class="dlg-hg" id="dlg_bm">${DIALOG_BM_HTML}</div>
       <div class="dlg-hg" id="dlg_hz"></div><div class="dlg-hg" id="dlg_ww"></div></ha-card>`;
    const R = this.shadowRoot;
    this._buehne = R.querySelector('.buehne');
    this._dlg = R.getElementById('dlg');
    this._dlgBm = R.getElementById('dlg_bm');
    this._dlgBm.addEventListener('click', ev => {
      if(ev.target === this._dlgBm){ this._dlgBm.classList.remove('offen'); return; }
      const b = ev.target.closest('button[data-a]'); if(b) this._bmAktion(b.dataset.a);
    });
    const stufen = R.getElementById('mf_stufen');
    for(let p=10; p<=100; p+=10){ const b=document.createElement('button'); b.dataset.a='pct'; b.dataset.p=String(p); b.textContent=String(p); stufen.appendChild(b); }
    this._dlg.addEventListener('click', ev => {
      if(ev.target === this._dlg){ this._dlg.classList.remove('offen'); return; }
      const b = ev.target.closest('button[data-a]'); if(b) this._aktion(b.dataset.a, b.dataset.p);
    });
    /* Truma-Dialoge: Inhalt kommt aus MALIBU_TRUMA und wird beim ersten Oeffnen eingesetzt. */
    this._dlgHz = R.getElementById('dlg_hz'); this._dlgWw = R.getElementById('dlg_ww');
    this._tctx = {E: null, knoten: this, neu: () => this._trumaDialoge(this._h), fehler: e => this._trumaFehler(e)};
    for(const d of [this._dlgHz, this._dlgWw]){
      d.addEventListener('click', ev => {
        if(ev.target === d){ d.classList.remove('offen'); return; }
        const b = ev.target.closest('button[data-a]'); if(!b || b.disabled) return;
        const a = b.dataset.a, T = window.MALIBU_TRUMA;
        if(a === 'zu'){ d.classList.remove('offen'); return; }
        if(!T || !this._h) return;
        if(a === 'mehr' || a === 'mehr_ww') d.classList.remove('offen');
        this._tctx.hass = this._h; this._tctx.E = this._trumaE(); this._tFehler = '';
        T.aktion(this._tctx, a, b.dataset.p);
      });
    }
    R.getElementById('umschalter').addEventListener('click', () => {
      this._erzwungen = this._layout === 'hoch' ? 'quer' : null;
      this._waehleLayout(true);
    });
    /* Startwert: gemerkte Wahl dieses Geraets, sonst Kartenoption theme, sonst dunkel. */
    let gemerkt = null;
    try{ gemerkt = window.localStorage.getItem(THEME_KEY); }catch(err){ gemerkt = null; }
    this._thema = (gemerkt === 'hell' || gemerkt === 'dunkel') ? gemerkt : (this._c.theme === 'hell' ? 'hell' : 'dunkel');
    this._schmal = false;
    if(window.ResizeObserver){ this._ro = new ResizeObserver(() => this._waehleLayout(false)); this._ro.observe(this); }
    this._waehleLayout(true);
  }
  _wechsleThema(){
    this._thema = this._thema === 'dunkel' ? 'hell' : 'dunkel';
    try{ window.localStorage.setItem(THEME_KEY, this._thema); }catch(err){ /* privates Fenster o. ae.: Wahl gilt dann nur bis zum Neuladen */ }
    this._setzeThema();
    if(this._h) this.hass = this._h;
  }
  _setzeThema(){
    const d = this._thema === 'dunkel';
    this.setAttribute('data-theme', d ? 'dunkel' : 'hell');
    if(this._svg) this._svg.classList.toggle('dunkel', d);
    const b = this._svg && this._svg.getElementById('theme_btn');
    if(b) b.setAttribute('aria-label', d ? 'Dunkle Darstellung aktiv - auf hell umschalten' : 'Helle Darstellung aktiv - auf dunkel umschalten');
  }
  _waehleLayout(zwang){
    const b = this.getBoundingClientRect().width || 0;
    const grenze = Number(this._c.breakpoint) || 600;
    this._schmal = b > 0 && b < grenze;
    if(!this._schmal) this._erzwungen = null;
    const ziel = this._schmal ? (this._erzwungen || 'hoch') : 'quer';
    if(zwang || ziel !== this._layout){ this._baue(ziel); if(this._h) this.hass = this._h; }
  }
  _baue(layout){
    this._layout = layout;
    this._mitTruma = this._trumaBereit();
    this._buehne.innerHTML = this._svgText(layout);
    this._buehne.classList.toggle('zoom', this._schmal && layout === 'quer');
    this._svg = this._buehne.querySelector('svg');
    this._setzeThema();
    /* Hell/Dunkel: rein visueller Schalter in der Geometrie (theme_btn), Maus, Touch und Tastatur. */
    const tb = this._svg.getElementById('theme_btn');
    if(tb){
      tb.addEventListener('click', () => this._wechsleThema());
      tb.addEventListener('keydown', ev => { if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); this._wechsleThema(); } });
    }
    const leiste = this.shadowRoot.querySelector('.leiste');
    leiste.classList.toggle('an', this._schmal);
    this.shadowRoot.getElementById('umschalter').textContent = layout === 'hoch' ? 'Grundriss zeigen' : 'Energieansicht';
    for(const [id,ent] of Object.entries(clickZiele(this._E))){
      const el = this._svg.getElementById(id);
      if(!el) continue;
      el.setAttribute('data-clickable','');
      el.addEventListener('click', () => this._mehrInfo(ent));
    }
    /* Fuss der Gasflaschen: Tippen oeffnet den Merker der aktiven Flasche zum Korrigieren, der Rest der Flasche
       weiter den Fuellstand. Eigene unsichtbare Tippflaeche ueber dem ganzen Fuss (0/101, 64 x 18), zuletzt in die
       Gruppe gehaengt: Der Flaschenkoerper ueberdeckt den Fuss sonst zwischen y 101 und 112. stopPropagation, sonst
       oeffnet die Gruppe zusaetzlich. */
    for(const gid of ['gas_r_grp','gas_l_grp']){
      const g = this._svg.getElementById(gid);
      if(!g) continue;
      const hit = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      hit.setAttribute('x','0'); hit.setAttribute('y','101'); hit.setAttribute('width','64'); hit.setAttribute('height','18');
      hit.setAttribute('fill','#fff'); hit.setAttribute('fill-opacity','0'); hit.setAttribute('data-clickable','');
      hit.addEventListener('click', ev => { ev.stopPropagation(); this._mehrInfo(this._E.gasAktiv); });
      g.appendChild(hit);
    }
    /* Die MaxxFan-Grafik bringt eine unsichtbare Tippflaeche ueber ihre ganze viewBox mit (320 x 290, fill-opacity 0).
       Im Grundriss quer ueberdeckt sie den Fuss der rechten Gasflasche. Abgeschaltet: Der MaxxFan bleibt ueber seine
       sichtbare Form antippbar. */
    const mfSvg = this._svg.getElementById('maxxfan');
    if(mfSvg) for(const rr of mfSvg.querySelectorAll(':scope > rect[fill-opacity="0"]')) rr.style.pointerEvents = 'none';
    /* Kuehlschrankluefter: Tippen schaltet direkt, kein Dialog. Ziel ist der fan-Helfer,
       auf den auch die Automation und die Bedien-Kacheln wirken. */
    const fanEl = this._svg.getElementById('sym_fan');
    if(fanEl){
      fanEl.setAttribute('data-clickable','');
      fanEl.addEventListener('click', () => { if(this._h) this._h.callService('fan','toggle',{entity_id:this._E.fanCtl}); });
    }
    /* MaxxFan: eigener Dialog mit Stufe, Richtung, Haube, Automatik, Solltemperatur. */
    const mf = this._svg.getElementById('maxxfan');
    if(mf){
      mf.setAttribute('data-clickable','');
      mf.addEventListener('click', () => { this._dlg.classList.add('offen'); if(this._h) this._dialog(this._h); });
    }
    /* Betriebsschalter: Tippen oeffnet nur den Dialog, umgeschaltet wird dort. Maus, Touch, Enter/Leertaste. */
    const bm = this._svg.getElementById('betrieb_btn');
    if(bm){
      const auf = () => { this._dlgBm.classList.add('offen'); if(this._h) this._bmDialog(this._h); };
      bm.addEventListener('click', auf);
      bm.addEventListener('keydown', ev => { if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); auf(); } });
    }
    /* D+-Schalter Motorladung: Tippen schaltet DIREKT um, kein Dialog. Maus, Touch, Enter/Leertaste. */
    const dp = this._svg.getElementById('dplus_btn');
    if(dp){
      const um = () => { if(this._h) this._h.callService('switch','toggle',{entity_id:this._E.dplus}); };
      dp.addEventListener('click', um);
      dp.addEventListener('keydown', ev => { if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); um(); } });
    }
    /* Truma: Heizung und Warmwasser oeffnen je einen eigenen Dialog. Maus, Touch, Enter/Leertaste. */
    for(const [id, art] of [['truma_heiz_btn','hz'],['truma_ww_btn','ww']]){
      const tb = this._svg.getElementById(id); if(!tb) continue;
      const auf = () => this._trumaAuf(art);
      tb.addEventListener('click', auf);
      tb.addEventListener('keydown', ev => { if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); auf(); } });
    }
    /* Garagen-Schalter: Tippen schaltet DIREKT um, kein Dialog. Ohne lesbaren Zustand (Dose stromlos) passiert nichts. */
    const gb = this._svg.getElementById('garage_btn');
    if(gb){
      const um = () => { if(this._h && ok(st(this._h,this._E.garage))) this._h.callService('switch','toggle',{entity_id:this._E.garage}); };
      gb.addEventListener('click', um);
      gb.addEventListener('keydown', ev => { if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); um(); } });
    }
  }
  /* ---- Truma: Dialoge und Grafik (Logik in malibu-truma.js) ---- */
  _trumaAuf(art){
    const T = window.MALIBU_TRUMA; if(!T) return;
    const d = art === 'hz' ? this._dlgHz : this._dlgWw;
    if(!d.firstChild){
      const titel = art === 'hz' ? 'Heizung Combi 6' : 'Warmwasser';
      d.innerHTML = `<style>${T.FELD_CSS}</style><div class="dlg" role="dialog" aria-modal="true" aria-label="${titel}">`
        + `<h3>${titel} <button class="zu" data-a="zu" aria-label="Schließen">×</button></h3><p class="stat" data-w="dstat">–</p>`
        + `<div class="mt-feld">${art === 'hz' ? T.heizungFeldHTML() : T.wasserFeldHTML()}</div></div>`;
    }
    this._tFehler = '';
    d.classList.add('offen');
    if(this._h) this._trumaDialoge(this._h);
  }
  _trumaFehler(e){ this._tFehler = 'Befehl nicht ausgeführt: ' + ((e && e.message) || e); if(this._h) this._trumaDialoge(this._h); }
  _trumaDialoge(h){
    const T = window.MALIBU_TRUMA; if(!T || !h) return;
    const z = T.zustand(h, this._trumaE());
    const setz = (d, feld, stat) => { const e = d.querySelector('[data-w="dstat"]'); const v = this._tFehler || stat; if(e && e.textContent !== v) e.textContent = v; };
    if(this._dlgHz && this._dlgHz.classList.contains('offen') && this._dlgHz.firstChild){ T.heizungFeld(this._dlgHz, z, this._tctx.offenSoll); setz(this._dlgHz, 'hz', T.statusHeizung(z)); }
    if(this._dlgWw && this._dlgWw.classList.contains('offen') && this._dlgWw.firstChild){ T.wasserFeld(this._dlgWw, z); setz(this._dlgWw, 'ww', T.statusWasser(z)); }
  }
  _trumaGrafik(h){
    const T = window.MALIBU_TRUMA; if(!T || !this._svg) return;
    const z = T.zustand(h, this._trumaE());
    try{ T.heizungGrafik(this._svg, z); T.thermeGrafik(this._svg, z); }catch(err){ console.warn('malibu-plan-card truma', err); }
    const hb = this._svg.getElementById('truma_heiz_btn'); if(hb) hb.setAttribute('aria-label', 'Heizung: ' + T.statusHeizung(z) + ' - antippen zum Bedienen');
    const wb = this._svg.getElementById('truma_ww_btn'); if(wb) wb.setAttribute('aria-label', 'Warmwasser: ' + T.statusWasser(z) + ' - antippen zum Bedienen');
    this._trumaDialoge(h);
  }
  /* Betriebsmodus lesen: 'Urlaub' | 'Standby' | undefined (unbekannt/unavailable). */
  _bmModus(h){
    const v = st(h,this._E.bm);
    return v === this._bm.urlaub || v === this._bm.standby ? v : undefined;
  }
  _bmDialog(h){
    const m = this._bmModus(h);
    for(const [a,opt] of [['bm_urlaub',this._bm.urlaub],['bm_standby',this._bm.standby]]){
      const b = this._dlgBm.querySelector(`button[data-a="${a}"]`);
      if(b){ b.classList.toggle('akt', m === opt); b.classList.toggle('unb', m === undefined); b.setAttribute('aria-pressed', m === opt ? 'true' : 'false'); }
    }
  }
  _bmAktion(a){
    if(a === 'zu'){ this._dlgBm.classList.remove('offen'); return; }
    const h = this._h; if(!h) return;
    const opt = a === 'bm_urlaub' ? this._bm.urlaub : a === 'bm_standby' ? this._bm.standby : null;
    if(!opt || this._bmModus(h) === opt) return;
    h.callService('input_select','select_option',{entity_id:this._E.bm, option:opt});
  }
  _mehrInfo(ent){
    const ev = new Event('hass-more-info', {bubbles:true, composed:true});
    ev.detail = {entityId: ent};
    this.dispatchEvent(ev);
  }
  _aktion(a, p){
    const h = this._h; if(a === 'zu'){ this._dlg.classList.remove('offen'); return; }
    if(a === 'mehr'){ this._dlg.classList.remove('offen'); this._mehrInfo(this._E.mf); return; }
    if(!h) return;
    const sw = (ent, an) => h.callService('switch', an ? 'turn_on' : 'turn_off', {entity_id: ent});
    if(a === 'fan_ein') h.callService('fan','turn_on',{entity_id:this._E.mf});
    else if(a === 'fan_aus') h.callService('fan','turn_off',{entity_id:this._E.mf});
    else if(a === 'pct') h.callService('fan','set_percentage',{entity_id:this._E.mf, percentage:Number(p)});
    else if(a === 'dir_raus') sw(this._E.mfAbluft, true);
    else if(a === 'dir_rein') sw(this._E.mfAbluft, false);
    else if(a === 'haube_auf') sw(this._E.mfHaube, true);
    else if(a === 'haube_zu') sw(this._E.mfHaube, false);
    else if(a === 'auto_ein') sw(this._E.mfAuto, true);
    else if(a === 'auto_aus') sw(this._E.mfAuto, false);
    else if(a === 'soll_minus' || a === 'soll_plus'){
      const s = h.states[this._E.mfSoll]; const v = num(h,this._E.mfSoll); if(!s || isNaN(v)) return;
      const at = s.attributes || {}, step = Number(at.step) || 0.5;
      const lo = at.min === undefined ? 5 : Number(at.min), hi = at.max === undefined ? 35 : Number(at.max);
      const neu = Math.max(lo, Math.min(hi, v + (a === 'soll_plus' ? step : -step)));
      h.callService('number','set_value',{entity_id:this._E.mfSoll, value:neu});
    }
  }
  /* Liest die MaxxFan-Zustaende einmal, fuer Grafik und Dialog gleich. unbekannt bleibt unbekannt. */
  _maxxfan(h){
    const f = h.states[this._E.mf], fs = f && f.state;
    const running = fs === 'on' ? true : fs === 'off' ? false : undefined;
    const pct = f && f.attributes && typeof f.attributes.percentage === 'number' ? f.attributes.percentage : NaN;
    const hs = st(h,this._E.mfHaube);
    const lid = hs === 'on' ? 'open' : hs === 'off' ? 'closed' : 'unknown';
    const rs = st(h,this._E.mfRichtung);
    const direction = rs === 'Abluft' ? 'exhaust' : rs === 'Zuluft' ? 'intake' : 'unknown';
    const as = st(h,this._E.mfAuto);
    const auto = as === 'on' ? true : as === 'off' ? false : undefined;
    return {running, pct, lid, direction, auto, soll:num(h,this._E.mfSoll), raum:num(h,this._E.mfRaum)};
  }
  _mfText(m){
    const lauf = m.running === true ? ('läuft' + (isNaN(m.pct)?'':' · '+Math.round(m.pct)+' %')) : m.running === false ? 'aus' : 'Zustand unbekannt';
    const dir = {exhaust:'Luft raus', intake:'Luft rein', unknown:'Richtung ?'}[m.direction];
    const hb = {open:'Haube auf', closed:'Haube zu', unknown:'Haube ?'}[m.lid];
    return lauf + ' · ' + dir + ' · ' + hb + (m.auto === true ? ' · Auto' : '');
  }
  _dialog(h){
    const R = this.shadowRoot, m = this._maxxfan(h);
    const mark = (a, akt, unb) => { const b = this._dlg.querySelector(`button[data-a="${a}"]`); if(b){ b.classList.toggle('akt', !!akt); b.classList.toggle('unb', !!unb); } };
    const paar = (aAus, aEin, wert) => { mark(aAus, wert === false, wert === undefined); mark(aEin, wert === true, wert === undefined); };
    R.getElementById('mf_stat').textContent = this._mfText(m);
    paar('fan_aus','fan_ein', m.running);
    paar('dir_rein','dir_raus', m.direction === 'exhaust' ? true : m.direction === 'intake' ? false : undefined);
    paar('haube_zu','haube_auf', m.lid === 'open' ? true : m.lid === 'closed' ? false : undefined);
    paar('auto_aus','auto_ein', m.auto);
    const stufe = isNaN(m.pct) ? null : Math.round(m.pct / 10) * 10;
    for(const b of R.querySelectorAll('#mf_stufen button')) b.classList.toggle('akt', stufe !== null && Number(b.dataset.p) === stufe);
    R.getElementById('mf_pct').textContent = isNaN(m.pct) ? '–' : Math.round(m.pct) + ' %' + (m.running === false ? ' (vorgewählt)' : '');
    R.getElementById('mf_soll').textContent = isNaN(m.soll) ? '–' : de(m.soll,1) + ' °C';
    R.getElementById('mf_raum').textContent = 'Raumtemperatur am Lüfter (NTC): ' + (isNaN(m.raum) ? '–' : de(m.raum,1) + ' °C') + ' · die Automatik regelt auf der Platine, auch ohne HA.';
  }
  /* MultiPlus-Grafikzustand. ABLEITUNG aus Schaltstellung, Eingangsquelle und DC-Leistung -
     kein Victron-Rohwert. Reihenfolge: nicht lesbar -> unknown, Alarm, aus, dann nach Energiefluss. */
  _wrModus(h, wr, grid, wd, p){
    if(!ok(wr)) return 'unknown';
    for(const a of this._alarme){ const s = st(h,a); if(ok(s) && s !== 'no_alarm') return 'alarm'; }
    if(wr === 'off') return 'off';
    /* MultiPlus speist ins Bordnetz. "Laden" nur, wenn die Aufbaubatterie laut Shunt auch Ladung aufnimmt;
       sonst deckt er nur die DC-Last ganz oder teilweise. Shunt nicht lesbar -> "Laden". */
    if(!isNaN(wd) && wd > 5) return (isNaN(p) || p > 5) ? 'charging' : 'bordnetz';
    if(grid && !isNaN(wd) && wd < -5) return 'powerassist';
    if(grid && wr === 'on') return 'passthrough';
    if(wr === 'charger_only') return grid ? 'charging' : 'off';
    return 'inverting';
  }

  set hass(h){
    this._h = h;
    if(!this._ready()){ setTimeout(()=>{ if(this._h) this.hass = this._h; }, 120); return; }
    if(!this._trumaBereit()){
      if(this._tWarte === undefined) this._tWarte = Date.now();
      if(Date.now() - this._tWarte < 4000){ setTimeout(()=>{ if(this._h) this.hass = this._h; }, 120); return; }
    }
    if(!this.shadowRoot) this._init();
    if(!this._svg) return;
    if(!this._mitTruma && this._trumaBereit()){ this._baue(this._layout); }
    const S = id => this._svg.getElementById(id);
    const T = (id,v) => { const e=S(id); if(e) e.textContent = (v==null?'–':v); };
    const F = (id,c) => { const e=S(id); if(e) e.setAttribute('fill', c); };
    const C = (id,c) => { const e=S(id); if(e) e.setAttribute('class', c); };
    const G = (id,fn) => { const e=S(id); if(e){ try{ fn(e); }catch(err){ console.warn('malibu-plan-card', id, err); } } };
    const dunkel = this._thema === 'dunkel';
    const FF = dunkel ? FLOW_FARBE_DUNKEL : FLOW_FARBE;
    const flowCol = FF[this._c.flow_color] || FF.blau;
    const flowWarn = dunkel ? FLOW_WARN_DUNKEL : FLOW_WARN, flowAus = dunkel ? FLOW_AUS_DUNKEL : FLOW_AUS;
    /* on = fliesst, rev = Gegenrichtung zur Pfadzeichnung, w/ref steuern das Tempo,
       warn faerbt rot statt der Grundfarbe. */
    const FLOW = (id,on,rev,w,ref,warn) => {
      const e=S(id); if(!e) return;
      /* stroke MUSS als Inline-Style gesetzt werden: die Klassenregel .lv-flow
         traegt selbst ein stroke und schlaegt jedes stroke-Attribut. */
      if(!on){
        e.setAttribute('class','lv-flow');
        e.style.stroke = flowAus;
        e.style.animationDuration = '';
        return;
      }
      e.setAttribute('class', rev ? 'lv-flow fp-run fp-rev' : 'lv-flow fp-run');
      e.style.stroke = warn ? flowWarn : flowCol;
      e.style.animationDuration = dauer(w, ref);
    };
    const pv = num(h,this._E.pv), pvT = num(h,this._E.pvTag), pvSt = st(h,this._E.pvSt);
    T('val_pv', isNaN(pv)?'– W':Math.round(pv)+' W');
    T('val_pv_today', isNaN(pvT)?'– kWh':de(pvT,2)+' kWh');
    T('val_pv_state', ok(pvSt) ? (MPPT[pvSt]||pvSt) : '–');
    const pvOn = !isNaN(pv) && pv > 5;
    /* MPPT-Grafikzustand: rot nur bei ausdruecklich abgeschaltetem Lader (switch.solarlader = off),
       gruen bei bestaetigtem Ladebetrieb, grau bei bestaetigtem Stillstand (Reglerzustand off).
       0 W allein beweist nichts; alles Unlesbare bleibt unbekannt. */
    const pvSw = st(h,this._E.pvSw), pvMode = st(h,this._E.pvMode);
    const mpptZ = pvSw === 'off' ? 'disabled'
      : (ok(pvSt) && pvSt !== 'off') || pvMode === 'mppt_active' ? 'solar'
      : pvSt === 'off' ? 'idle' : 'unknown';
    G('mppt10030', e => { e.dataset.state = mpptZ; e.dataset.indicator = 'single';
      const t = e.querySelector('title'); if(t) t.textContent = 'Victron SmartSolar MPPT 100/30: ' + ({solar:'Solarbetrieb',disabled:'abgeschaltet',idle:'keine Sonne oder inaktiv',unknown:'Zustand unbekannt'})[mpptZ]; });
    const sc = num(h,this._E.soc), u = num(h,this._E.volt), p = num(h,this._E.batW);
    const dc = num(h,this._E.dc), ac = num(h,this._E.ac), wr = st(h,this._E.wr), wdRoh = num(h,this._E.wrDc), wdI = num(h,this._E.wrI);
    /* Bereinigte MultiPlus-DC-Leistung: unter 0,3 A DC-Strom ist der Leistungswert Rauschen/Offset -> 0.
       Strom nicht lesbar -> Leistungswert wie geliefert. */
    /* MultiPlus-DC aus Strom x Spannung statt aus sensor.wechselrichter_dc_leistung. Der VE.Bus-
       Leistungswert liegt rund 7-9 W (im Leerlauf) bis knapp 200 W (bei 64 A Laden) ueber I x U; mit ihm ging die
       Knotengleichung der Sammelschiene nicht auf. Spannung des MultiPlus, ersatzweise des Shunts. Strom nicht lesbar
       -> Leistungswert wie geliefert. */
    const wdU = num(h,this._E.wrU), uMp = !isNaN(wdU) && wdU > 5 ? wdU : u;
    const wd = isNaN(wdI) ? wdRoh : Math.abs(wdI) < 0.3 ? 0 : (!isNaN(uMp) ? wdI * uMp : wdRoh);
    /* Warnfall: die Aufbaubatterie entlaedt und der SoC ist niedrig. Faerbt nur die
       Verbrauchsseite rot - PV und Landstrom liefern in dem Moment ja zu. */
    const warn = !isNaN(sc) && sc < SOC_WARN && !isNaN(p) && p < -5;
    FLOW('flow_pv',  pvOn, false, pv, 420, false);
    FLOW('flow_pv2', pvOn, false, pv, 420, false);
    FLOW('flow_mppt', pvOn, false, pv, 420, false);
    T('val_b_soc', isNaN(sc)?'– %':de(sc,1)+' %');
    T('val_b_soc_sub', (isNaN(u)?'–':de(u,2)+' V')+' · '+(isNaN(p)?'–':(p<0?'−':'+')+Math.abs(Math.round(p))+' W'));
    /* Restzeit bis voll: unter 60 min "45 min", sonst "1:05 h". Kein Wert = leeres Feld (keine 0, kein Strich). */
    const zbv = num(h,this._E.zbv);
    G('val_b_soc_zeit', e => {
      if(isNaN(zbv) || zbv < 0){ e.textContent = ''; return; }
      const m = Math.round(zbv);
      e.textContent = 'voll in ' + (m < 60 ? m + ' min' : Math.floor(m/60) + ':' + String(m%60).padStart(2,'0') + ' h');
    });
    F('led_b_soc', soc(sc));
    /* Batterien: SoC nur aus dem Shunt. BMS-SoC zaehlen kleine Stroeme oft nicht
       und laufen zwischen zwei Vollladungen weg. Fahrer-Pack zeigt den Shunt-SoC der
       Aufbaubatterie, Beifahrer-Pack nur als Grafik: SoC-Leiste, Zahl und Ladesymbol ausgeblendet. */
    const bOpt = {soc: isNaN(sc)?null:sc, charging: !isNaN(p) && p > 5, low: !isNaN(sc) && sc < SOC_WARN, variant:'pro'};
    G('battery-1', e => MG.setBattery(e, bOpt));
    G('battery-2', e => {
      MG.setBattery(e, bOpt);
      const g = e.querySelector('[id$="-soc"]');
      if (g) g.style.display = 'none';
      const t = e.querySelector('title'); if (t) t.textContent = 'Berger LiFePO₄ 120 Ah (Beifahrer)';
      e.setAttribute('aria-label', 'Berger LiFePO₄ 120 Ah (Beifahrer)');
    });
    /* Batterieabgriffe: beide Packs sind gleich gross, jedes traegt rund die Haelfte der Gesamtleistung der Aufbaubatterie
       (Annahme: gleich grosse Packs). Positiv = in Pfadrichtung (Schiene -> Batterie) = laden. */
    const pvW = isNaN(pv) ? 0 : pv;
    const halb = isNaN(p) ? 0 : p / 2;
    /* Schwelle auf die Gesamtleistung (wie das Schienensegment davor), nicht auf die Haelfte - sonst lief die Schiene
       bis zum Batterieknoten, die Pack-Linien blieben grau. */
    FLOW('flow_bat1', !isNaN(p) && Math.abs(p) > 2.5, halb < 0, halb, 400, warn);
    FLOW('flow_bat2', !isNaN(p) && Math.abs(p) > 2.5, halb < 0, halb, 400, warn);
    /* Gasflaschen: Fuellhoehe und Farbe. Rechts = Beifahrerseite (Alugas). */
    for(const [ent,fid,vid] of [[this._E.gasR,'gas_r_fill','gas_r_val'],[this._E.gasL,'gas_l_fill','gas_l_val']]){
      const v = num(h,ent);
      const pct = isNaN(v) ? 0 : Math.max(0, Math.min(100, v));
      const hh = GAS_H * pct / 100;
      const el = S(fid);
      if(el){
        el.setAttribute('y', String(GAS_BOTTOM - hh));
        el.setAttribute('height', String(hh));
        el.setAttribute('fill', gasCol(v));
      }
      T(vid, isNaN(v)?'– %':Math.round(v)+' %');
    }
    /* Aktive Gasflasche am Fuss: voll gruen = das Indiz belegt die Flasche gerade selbst; nur gruener Rand =
       gemerkter Stand ohne aktuelle Bestaetigung. Pulsieren = Truma-Brenner laeuft, es wird gerade entnommen.
       Merker „Unbekannt“ oder fehlend: beide Fuesse metallgrau. Inline-Style schlaegt die fill-/stroke-Attribute. */
    const gasAktiv = st(h, this._E.gasAktiv), gasIndiz = st(h, this._E.gasIndiz);
    const brennt = st(h, this._E.trumaStatus) === 'running';
    const gasRand = dunkel ? '#6FBF4A' : GR;
    for(const [gid, seite] of [['gas_r_grp','Rechts'],['gas_l_grp','Links']]){
      G(gid, g => {
        const fuss = g.querySelector('path'); if(!fuss) return;
        const aktiv = gasAktiv === seite, belegt = aktiv && gasIndiz === seite;
        fuss.style.fill = belegt ? GR : '';
        fuss.style.stroke = aktiv ? gasRand : '';
        fuss.style.strokeWidth = (aktiv && !belegt) ? '3' : '';
        fuss.classList.toggle('gas-fuss-puls', aktiv && brennt);
      });
    }
    /* Verbraucher: Symbol ohne Text, Leistung daneben. Ohne Messwert neutral, nicht 0. */
    T('val_dc', isNaN(dc)?'– W':Math.round(dc)+' W');
    T('val_ac', isNaN(ac)?'– W':Math.round(ac)+' W');
    G('consumer-dc', e => MG.setConsumer(e, isNaN(dc) ? undefined : dc > 1));
    G('consumer-ac', e => MG.setConsumer(e, isNaN(ac) ? undefined : ac > 1));
    /* DC-Sammelschiene: Die Geometrie nennt in data-bus die Abgriffe in Zeichenrichtung der Segmente
       bus_1..bus_n ("dc+mp,pv,bat1+bat2" = drei Abgriffspunkte, zwei Segmente). Je Abgriff die Einspeisung
       in die Schiene (positiv = speist ein): PV, MultiPlus-DC (Victron: positiv = laedt, speist also ein),
       DC-Last und die beiden Packs nehmen ab. Segment i traegt die Summe aller Abgriffe links davon;
       positiv = in Zeichenrichtung. So stimmt die Knotengleichung in jeder Anordnung. */
    /* Knotengleichung schliessen: Die DC-Last hat keinen eigenen Zaehler, der Cerbo rechnet sie aus den
       anderen Werten - mit eigenem Zeitraster. Sind PV, MultiPlus und Shunt lesbar, wird der DC-Abgriff als Rest
       eingesetzt; dann traegt das Segment zum Batterieknoten exakt die Shunt-Leistung. Angezeigt wird weiter der Cerbo-Wert. */
    const mpW = isNaN(wd) ? 0 : wd;
    const dcRest = !isNaN(pv) && !isNaN(wd) && !isNaN(p) ? Math.max(0, pvW + mpW - p) : (isNaN(dc) ? 0 : dc);
    const ein = {pv: pvW, mp: mpW, dc: -dcRest, bat1: -halb, bat2: -halb};
    const gruppen = (this._svg.getAttribute('data-bus') || '').split(',').filter(Boolean);
    let kum = 0;
    gruppen.forEach((g, i) => {
      for(const k of g.split('+')) kum += (ein[k] || 0);
      if(i < gruppen.length - 1) FLOW('bus_' + (i + 1), Math.abs(kum) > 2.5, kum < 0, kum, 400, warn);
    });
    FLOW('flow_dc', !isNaN(dc) && dc > 1, false, dc, 300, warn);
    /* Stich zum MultiPlus: Pfad ist vom Geraet zum Knoten gezeichnet.
       Laden (wd > 0) = Pfadrichtung, Wechselrichten (wd < 0) = Gegenrichtung. */
    FLOW('flow_bat_mp', !isNaN(wd) && Math.abs(wd) > 5, wd < 0, wd, 800, warn && wd < 0);
    FLOW('flow_ac', !isNaN(ac) && ac > 1, false, ac, 800, warn);
    const src = st(h,this._E.src), stv = num(h,this._E.start);
    const grid = src==='on';
    const modus = this._wrModus(h, wr, grid, wd, p);
    /* Die Geraetegrafik kennt 'bordnetz' nicht - dort zeigt sie den Laderbetrieb. */
    G('multiplus', e => MG.setMultiPlus(e, modus === 'bordnetz' ? 'charging' : modus));
    T('val_b_wr', ok(wr) ? (WRk[wr]||wr) : '–');
    T('val_b_wr_sub', WRm[modus]);
    F('led_b_wr', modus==='alarm'?RD : modus==='unknown'?OF : modus==='off'?OF : GR);
    T('val_b_src', ok(src) ? (SRC[src]||src) : '–');
    /* Netzbezug heute (Shelly im CEE-Pfad). Einheit aus der Entity lesen, auf kWh normalisieren. */
    const kh = num(h,this._E.netzHeute), khE = ((h.states[this._E.netzHeute]||{}).attributes||{}).unit_of_measurement;
    const khk = khE === 'Wh' ? kh / 1000 : kh;
    T('val_b_src_sub', isNaN(khk)?'heute –':'heute '+de(khk,2)+' kWh');
    /* Starterbatterie: nur Spannung vorhanden (SmartShunt-Aux), kein Strom - Zustand aus der Spannung abgeleitet. */
    T('val_b_start', isNaN(stv)?'–':de(stv,2)+' V');
    T('val_b_start_sub', isNaN(stv)?'keine Messung' : stv>13.8?'lädt (Motor)' : stv>=13.2?'Erhaltung' : stv>=12.5?'Ruhe' : 'schwach');
    F('led_b_start', isNaN(stv)?OF : stv>=12.5?GR : stv>=12.0?AM : RD);
    F('led_b_src', !ok(src)?OF : grid?GR:BL);
    /* CEE: Es gibt keinen Sensor fuer das Kabel. Meldet der Shelly im CEE-Pfad Spannung, MUSS ein
       Kabel stecken (begruendete Ableitung). Ohne Spannung ist nur "keine Spannung" belegt - das Kabel
       kann trotzdem stecken, der Kabelzustand bleibt dann unbekannt. */
    G('cee', e => MG.setCEE(e, !ok(src) ? {} : grid ? {connection:'connected', powered:true} : {connection:'unknown', powered:false}));
    const gw = num(h,this._E.gridW);
    /* Fluss nur bei Bezug ueber 5 W; Sensor nicht lesbar -> Fluss bei Landstrom. */
    FLOW('flow_grid', grid && (isNaN(gw) || gw > 5), false, isNaN(gw)?200:gw, 1500, false);
    /* Netzbezug am CEE: nur bei Landstrom und lesbarem Sensor, sonst Strich (kein 0 W ohne Messung). */
    const nw = num(h,this._E.netz);
    T('val_netz', grid && !isNaN(nw) ? Math.round(nw)+' W' : '–');
    const mk = (t,sub,vid,sid,lid,lo,hi) => {
      T(vid, isNaN(t)?'–':de(t,1)+' °C'); T(sid, sub);
      F(lid, isNaN(t)?OF : (t>=lo&&t<=hi)?GR:AM);
    };
    const ih = num(h,this._E.innenH), shh = num(h,this._E.schlafH), ah = num(h,this._E.aussenH);
    mk(num(h,this._E.innen),  isNaN(ih)?'–':Math.round(ih)+' % rF',  'val_b_innen','val_b_innen_sub','led_b_innen',5,28);
    mk(num(h,this._E.schlaf), isNaN(shh)?'–':Math.round(shh)+' % rF','val_b_schlaf','val_b_schlaf_sub','led_b_schlaf',5,28);
    const w = st(h,this._E.wetter);
    mk(num(h,this._E.aussen), (isNaN(ah)?'–':Math.round(ah)+' % rF')+' · '+(ok(w) ? (WX[w]||w) : '–'),
       'val_b_aussen','val_b_aussen_sub','led_b_aussen',-40,99);
    const kt = num(h,this._E.kuehl);
    T('val_kuehl', isNaN(kt)?'– °C':de(kt,1)+' °C');
    C('fan_blades', st(h,this._E.fan)==='on' ? 'fan-spin' : '');
    /* Kachel INTERNET: zeigt den aktiven Internetweg des CamperNet (Uplink).
       WLAN-Uplink mit der SSID aus starlink_ssid = Starlink (Ping · Downlink aus der Starlink-Integration), andere SSID = Platz-WLAN
       (SSID · WLAN-Signal), wired = LAN (Ping-Check), alles andere = Mobilfunk wie bisher (Funkstandard, Netz · RSRP).
       Im Roaming steht das genutzte Netz statt des Heimproviders. Lange Namen werden gekürzt, damit die Kachel quer nicht überläuft. */
    const SL_SSID = this._slSsid, NET_MAX = 20;
    const kurz = t => t.length > NET_MAX ? t.slice(0, NET_MAX-1)+'…' : t;
    const netU = st(h,this._E.netU);
    if(netU === 'wifi5' || netU === 'wifi24' || netU === 'wifi'){
      const ssid = st(h,this._E.netS);
      if(SL_SSID && ssid === SL_SSID){
        const an = st(h,this._E.slOn), ping = num(h,this._E.slPing), down = num(h,this._E.slDown);
        T('val_b_net', 'Starlink');
        T('val_b_net_sub', an === 'on' ? (isNaN(ping)?'–':Math.round(ping)+' ms')+' · '+(isNaN(down)?'–':de(down, down<10?1:0)+' Mbit/s')
          : an === 'off' ? (st(h,this._E.slRuhe) === 'on' ? 'Ruhezustand' : 'keine Verbindung') : '–');
        F('led_b_net', an === 'on' ? GR : an === 'off' ? RD : OF);
      } else {
        const rssi = num(h,this._E.netW);
        T('val_b_net', 'Platz-WLAN');
        T('val_b_net_sub', (ok(ssid) && ssid ? kurz(ssid) : '–')+' · '+(isNaN(rssi)?'–':Math.round(rssi)+' dBm'));
        F('led_b_net', isNaN(rssi)?OF : rssi>=-70?GR : rssi>=-80?AM : RD);
      }
    } else if(netU === 'wired'){
      const pc = st(h,this._E.netPing);
      T('val_b_net', 'LAN');
      T('val_b_net_sub', ok(pc) ? pc : '–');
      F('led_b_net', !ok(pc) ? OF : pc === 'Online' ? GR : RD);
    } else {
      const netA = st(h,this._E.netA), netP = st(h,this._E.netP), netRP = st(h,this._E.netRP), roam = st(h,this._E.netR)==='on', dbm = num(h,this._E.netD);
      const netz = roam && ok(netRP) ? netRP : netP;
      T('val_b_net', (ok(netA)?netA:'–')+(roam?' · Roaming':''));
      T('val_b_net_sub', (ok(netz) ? kurz(netz) : '–')+' · '+(isNaN(dbm)?'–':Math.round(dbm)+' dBm'));
      F('led_b_net', isNaN(dbm)?OF : dbm>=-95?GR : dbm>=-110?AM : RD);
    }
    /* MaxxFan: Motor und Haube getrennt; nichts aus dem jeweils anderen erraten. */
    const m = this._maxxfan(h);
    G('maxxfan', e => MG.setMaxxFan(e, {running:m.running, lid:m.lid, speed:isNaN(m.pct)?null:m.pct, direction:m.direction}));
    T('val_mf', this._mfText(m));
    if(this._dlg && this._dlg.classList.contains('offen')) this._dialog(h);
    /* Betriebsschalter: farbiges Logo = Urlaub, graues = Standby; unbekannt grau mit reduzierter Deckkraft. */
    const bmM = this._bmModus(h);
    G('betrieb-urlaub', e => { e.style.display = bmM === this._bm.urlaub ? '' : 'none'; });
    G('betrieb-standby', e => { e.style.display = bmM === this._bm.urlaub ? 'none' : ''; e.style.opacity = bmM === undefined ? '0.45' : ''; });
    T('val_betrieb', bmM || '–');
    G('betrieb_btn', e => e.setAttribute('aria-label', 'Betriebsmodus ' + (bmM || 'unbekannt') + ' - antippen zum Umschalten'));
    if(this._dlgBm && this._dlgBm.classList.contains('offen')) this._bmDialog(h);
    /* D+-Schalter (Symbol ohne Beschriftung): Zustand ueber Klassen am Symbol - 'aktiv' bei ein, 'dunkel' im
       Dunkelmodus (Pfeilfarbe); aus und unbekannt = ohne 'aktiv'. Beim Hell/Dunkel-Wechsel laeuft set hass erneut. */
    const dps = st(h,this._E.dplus), dpOn = dps === 'on';
    G('dplus_btn', e => { e.dataset.state = dpOn ? 'on' : 'off'; e.setAttribute('aria-pressed', dpOn ? 'true' : 'false'); });
    G('motor-dplus-symbol', e => { e.classList.toggle('aktiv', dpOn); e.classList.toggle('dunkel', this._thema === 'dunkel'); });
    /* Garage 230 V: Leuchtring gruen = ein, grau = aus; unavailable/unknown = gestrichelt und gedimmt (Dose ohne Spannung).
       Wattwert nur bei lesbarem Sensor und eingeschalteter Dose, sonst Strich - kein 0 W ohne Messung. */
    const gs = st(h,this._E.garage), gOk = ok(gs), gOn = gs === 'on', gaW = num(h,this._E.garageW);
    G('garage_btn', e => { e.dataset.state = !gOk ? 'unknown' : gOn ? 'on' : 'off'; e.setAttribute('aria-pressed', gOn ? 'true' : 'false');
      e.setAttribute('aria-label', 'Garage 230 V ' + (!gOk ? 'ohne Spannung' : gOn ? 'ein' : 'aus') + ' - antippen zum Umschalten'); });
    G('garage-plug-symbol', e => { e.classList.toggle('aktiv', gOn); e.classList.toggle('unbekannt', !gOk); e.classList.toggle('dunkel', this._thema === 'dunkel'); });
    T('val_garage', gOk && gOn && !isNaN(gaW) ? Math.round(gaW)+' W' : gOk ? 'aus' : '–');
    /* Truma Combi 6: Heizung und Warmwasser (Zustand, Grafik, offene Dialoge). */
    this._trumaGrafik(h);
  }
}
customElements.define('malibu-plan-card', MalibuPlanCard);
window.customCards = window.customCards || [];
window.customCards.push({type:'malibu-plan-card', name:'Malibu Grundriss', description:'Grundriss mit Live-Werten und Energiefluss', preview:false});
