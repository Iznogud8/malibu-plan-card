# malibu-plan-card

Eigene Lovelace-Karte für Home Assistant: Grundriss eines Wohnmobils mit Live-Werten, animiertem Energiefluss (PV → MPPT → DC-Sammelschiene → Aufbaubatterie / MultiPlus / Verbraucher, Landstrom) und bedienbaren Gerätegrafiken (Truma Combi 6, MaxxFan, Betriebsmodus, D+-Ladung, Garagendose, Kühlschranklüfter).

Gebaut für einen **Carthago Malibu I 441 (Einzelbetten hinten)** mit Victron-Anlage. Auf anderen Grundrissen passt die Logik, die Geometrie muss angepasst werden (siehe unten).

- Querformat (Grundriss) und Hochkantformat (Energieansicht) schalten automatisch nach Kartenbreite um.
- Hell/Dunkel per Schalter in der Grafik, die Wahl wird pro Gerät gemerkt.
- Fehlt eine Entity, zeigt die Karte „–“ statt eines erfundenen Werts.
- Oberfläche auf Deutsch.

## Installation

1. `dist/malibu-plan-card.js` nach `/config/www/` kopieren (z. B. mit dem File-Editor- oder Samba-Add-on).
2. *Einstellungen → Dashboards → ⋮ → Ressourcen → Ressource hinzufügen*:
   URL `/local/malibu-plan-card.js`, Typ **JavaScript-Modul**.
3. Browser neu laden (Cache leeren).
4. Karte im Dashboard hinzufügen (YAML-Modus):

```yaml
type: custom:malibu-plan-card
```

Für sich allein gibt es außerdem `custom:malibu-truma-card` mit `bereich: heizung` oder `bereich: wasser`.

## Optionen

| Option | Standard | Bedeutung |
|---|---|---|
| `entities` | – | Ordnet einzelne Entity-IDs neu zu (Schlüssel siehe Tabelle unten). Nicht genannte behalten den Standard. |
| `truma_entities` | – | Ebenso für die Truma (Tabelle unten). |
| `alarm_entities` | 8 MultiPlus-Alarmsensoren | Liste von Sensoren; jeder Zustand außer `no_alarm` zeigt den Wechselrichter als Störung. |
| `mode_options` | `{urlaub: Urlaub, standby: Standby}` | Optionsnamen des `input_select` für den Betriebsmodus. |
| `starlink_ssid` | leer | SSID, an der ein WLAN-Uplink als Starlink erkannt wird. Leer = nie Starlink. |
| `flow_color` | `blau` | `blau` oder `gelb` |
| `theme` | `dunkel` | Startwert `dunkel` oder `hell` |
| `breakpoint` | `600` | Kartenbreite in px, unter der die Hochkant-Ansicht gilt |

Beispiel: [`examples/dashboard.yaml`](examples/dashboard.yaml)

### Schlüssel für `entities`

| Schlüssel | Standard-Entity | Inhalt |
|---|---|---|
| `pv` | sensor.solarlader_leistung_pv_ertrag | PV-Leistung W |
| `pvTag` | sensor.solarlader_ertrag_heute | PV-Ertrag heute kWh |
| `pvSt` | sensor.solarlader_zustand | MPPT-Ladephase (bulk/absorption/float/off) |
| `pvSw` | switch.solarlader | MPPT ein/aus |
| `pvMode` | sensor.solarlader_mppt_betriebsmodus | MPPT-Betriebsmodus |
| `soc` | sensor.shunt_ladestand | SoC Aufbaubatterie % (Shunt) |
| `volt` | sensor.shunt_dc_bus_spannung | Batteriespannung V |
| `batW` | sensor.shunt_leistung | Batterieleistung W (+ laden / − entladen) |
| `dc` | sensor.cerbo_gx_dc_verbrauch | DC-Verbrauch W |
| `ac` | sensor.cerbo_gx_verbrauchsleistung_l1 | AC-Verbrauch W |
| `wr` | select.wechselrichter | MultiPlus-Schaltstellung (on/off/inverter_only/charger_only) |
| `wrDc`, `wrI`, `wrU` | sensor.wechselrichter_dc_leistung / _stromstarke / _spannung | MultiPlus DC-Leistung, -Strom, -Spannung |
| `src` | binary_sensor.landstrom | Landstrom vorhanden (on/off) |
| `netz`, `gridW` | sensor.landstrom_leistung | Netzbezug W |
| `netzHeute` | sensor.landstrom_heute | Netzbezug heute (Wh oder kWh) |
| `dplus` | switch.12v_ladung_durch_motor_zustand | Freigabe Ladebooster (D+) |
| `garage`, `garageW` | switch.garage_garage_230v / sensor.garage_garage_230v_leistung | Schaltdose Garage und Leistung |
| `start` | sensor.shunt_spannung_der_hilfsbatterie | Spannung Starterbatterie |
| `innen`, `innenH` | sensor.innen_temperatur / _luftfeuchtigkeit | Innenraum |
| `schlaf`, `schlafH` | sensor.wohnraum_shelly_ht_temperatur / _luftfeuchtigkeit | Schlafbereich |
| `aussen`, `aussenH` | sensor.aussen_temperatur / _luftfeuchtigkeit | Außen |
| `wetter` | weather.malibu | Wetterzustand |
| `kuehl` | sensor.kuhlschrank_temperatur | Kühlschranktemperatur |
| `fan`, `fanCtl` | switch.aussen_kuhlschranklufter / fan.aussen_kuhlschranklufter_kuhlschranklufter | Kühlschranklüfter (Anzeige / Schalten) |
| `gasR`, `gasL` | sensor.gas_rechts_fullstand / sensor.gas_links_fullstand | Füllstand Gasflaschen % |
| `gasAktiv`, `gasIndiz` | input_select.gas_aktive_flasche / sensor.gas_aktive_flasche_indiz | aktive Flasche (Rechts/Links) |
| `trumaStatus` | sensor.wohnraum_truma_inetx_heizstatus | Brennerstatus (running = Gasentnahme) |
| `netA`, `netR`, `netP`, `netD`, `netRP` | sensor.camper_net_cn_2_0_pro_camper_… | Mobilfunk: Standard, Roaming, Provider, RSRP, Roaming-Provider |
| `netU`, `netS`, `netW`, `netPing` | sensor.(system_)camper_net_cn_2_0_pro_… | Uplink, WLAN-SSID, WLAN-Signal, Ping-Check |
| `slOn`, `slRuhe`, `slPing`, `slDown` | binary_sensor./sensor.starlink_… | Starlink: verbunden, Ruhezustand, Ping, Downlink |
| `mf`, `mfHaube`, `mfAbluft`, `mfRichtung`, `mfAuto`, `mfSoll`, `mfRaum` | fan.maxxfan, switch.maxxfan_…, sensor.maxxfan_…, number.maxxfan_solltemperatur | MaxxFan (ESP32-Steuerung) |
| `bm` | input_select.betriebsmodus | Betriebsmodus (zwei Optionen, siehe `mode_options`) |
| `zbv` | sensor.aufbaubatterie_zeit_bis_voll | Restzeit bis voll in Minuten (optional) |

### Schlüssel für `truma_entities` (Integration truma_inetx)

`klima` climate.combi_6 · `heizmodus` select.combi_6_heizmodus · `luefter` number.combi_6_lufterstufe · `raum` sensor.combi_6_raumtemperatur · `heizstatus` sensor.wohnraum_truma_inetx_heizstatus · `stoerung` binary_sensor.combi_6_storung · `stoerungPanel` binary_sensor.wohnraum_truma_inetx_storung · `code` sensor.combi_6_storungscode · `ble` binary_sensor.wohnraum_truma_inetx_ble_verbindung · `reset` button.combi_6_storung_zurucksetzen · `ww` select.combi_6_warmwasser · `wwTemp` sensor.combi_6_wassertemperatur · `wwSchnell` switch.combi_6_schnelles_wasseraufheizen · `wwZeit` sensor.combi_6_schnellaufheizzeit

## Aufbau und Anpassung

| Datei | Inhalt |
|---|---|
| `dist/malibu-plan-card.js` | alles in einer Datei, nur diese wird installiert |
| `src/malibu-plan-card.js` | Logik, Dialoge, Entity-Zuordnung |
| `src/malibu-plan-geometrie.js` | Grundriss quer und hochkant als SVG; hier Positionen anpassen |
| `src/malibu-plan-teile-a.js`, `-b.js` | Gerätegrafiken |
| `src/malibu-truma.js` | Truma-Grafiken, Zustandslogik, Bedienfelder, `malibu-truma-card` |

`dist/` neu bauen: `./build.sh`

Die Karte spricht Elemente der Geometrie über ihre IDs an (`val_pv`, `flow_bat1`, `gas_r_fill` …). Wer den Grundriss umzeichnet, muss diese IDs beibehalten. Das Attribut `data-bus` am Wurzel-SVG legt die Reihenfolge der Abgriffe auf der DC-Sammelschiene fest.

## Hinweise

- Herstellernamen und nachgezeichnete Geräte (Victron, Truma, MaxxFan, Berger, Carthago) dienen nur der Kennzeichnung der Geräte. Es besteht keine Verbindung zu diesen Herstellern.
- Schaltende Elemente (D+, Garagendose, Kühlschranklüfter) schalten beim Antippen sofort. Betriebsmodus, MaxxFan und Truma öffnen zuerst einen Dialog.
- Keine Gewähr. Wer über die Karte Verbraucher schaltet, prüft vorher, ob das im eigenen Bordnetz unkritisch ist.

## Lizenz

MIT, siehe [LICENSE](LICENSE).
