/* malibu-plan-card – Gesamtdatei (gebaut aus src/: Teile A, Teile B, Geometrie, Truma, Karte). SPDX-License-Identifier: MIT */

/* ===== src/malibu-plan-teile-a.js ===== */
/* malibu-plan-card – Geraetegrafiken A (Batterie, MultiPlus, CEE, MaxxFan, Verbraucher). SPDX-License-Identifier: MIT · https://opensource.org/licenses/MIT */
window.MALIBU_PARTS=Object.assign(window.MALIBU_PARTS||{},{
multiplus:`<svg xmlns="http://www.w3.org/2000/svg" id="multiplus" viewBox="0 0 240 400" role="img" aria-labelledby="multiplus-title multiplus-desc" data-mode="unknown">
<title id="multiplus-title">Victron MultiPlus Compact 12/1600/70-16</title>
<desc id="multiplus-desc">Vereinfachte Vektorgrafik. Status ohne Messwert zunächst unbekannt. Benannte Ebenen für die Einbindung in Home Assistant.</desc><rect width="240" height="400" fill="#fff" fill-opacity="0"/>
<style>#multiplus .mp-led{fill:#879398;stroke:#142b38;stroke-width:2}
#multiplus[data-mode="inverting"] #multiplus-led-inverter,#multiplus[data-mode="powerassist"] #multiplus-led-inverter{fill:#54A92F}
#multiplus[data-mode="charging"] #multiplus-led-charger,#multiplus[data-mode="powerassist"] #multiplus-led-charger{fill:#ffffff}
#multiplus #multiplus-bypass{opacity:0}
#multiplus[data-mode="passthrough"] #multiplus-bypass{opacity:1}
#multiplus[data-mode="alarm"] #multiplus-led-alarm{fill:#9E2A2B;stroke:#ffffff}
#multiplus .mp-unknown{display:none}
#multiplus[data-mode="unknown"] .mp-unknown{display:inline}
#multiplus[data-mode="charging"] #multiplus-led-charger{animation:mp-charge 2s ease-in-out infinite}
@keyframes mp-charge{50%{opacity:.45}}
@media(prefers-reduced-motion:reduce){#multiplus *{animation:none!important;transition:none!important}}</style>
<g id="multiplus-body">
<path d="M21 19H218V383H202V365H38V383H21Z" fill="#004879"/>
<rect x="30" y="32" width="180" height="329" rx="3" fill="#0061AE" stroke="#003e70" stroke-width="2"/>
<path d="M21 20 29 7H211L218 20V45H21Z" fill="#0061AE"/>
<path d="M29 8H211M31 47V351" fill="none" stroke="#ffffff" stroke-opacity=".25" stroke-width="2"/>
<path d="M31 70H209V85H31Z" fill="#9E2A2B"/>
<g fill="#c9d1d3" stroke="#4c6570" stroke-width="1.5"><circle cx="40" cy="52" r="3.4"/><circle cx="200" cy="52" r="3.4"/><circle cx="40" cy="350" r="3.4"/><circle cx="200" cy="350" r="3.4"/></g>
<g stroke="#52636d" stroke-width="1"><path d="m38 50 4 4m156-4 4 4M38 348l4 4m154-4 4 4"/></g>
</g><g aria-label="victron energy" fill="#ffffff" transform="translate(43 111) scale(0.02 -0.02)"><path transform="translate(0 0)" d="M13 484 197 0H281L471 484H379L285 212C269 168 255 128 244 88H241C231 128 218 168 202 212L107 484Z"/><path transform="translate(481 0)" d="M161 0V484H73V0ZM117 675C85 675 62 651 62 620C62 590 84 566 115 566C150 566 172 590 171 620C171 651 150 675 117 675Z"/><path transform="translate(715 0)" d="M403 84C378 73 345 60 295 60C199 60 127 129 127 241C127 342 187 424 298 424C346 424 379 413 400 401L420 469C396 481 350 494 298 494C140 494 38 386 38 237C38 89 133 -11 279 -11C344 -11 395 6 418 18Z"/><path transform="translate(1163 0)" d="M93 573V484H18V417H93V153C93 96 102 53 127 27C148 3 181 -11 222 -11C256 -11 283 -5 300 2L296 68C283 64 269 62 245 62C196 62 179 96 179 156V417H305V484H179V600Z"/><path transform="translate(1494 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/><path transform="translate(1821 0)" d="M278 495C144 495 38 400 38 238C38 85 139 -11 270 -11C387 -11 511 67 511 246C511 394 417 495 278 495ZM276 429C380 429 421 325 421 243C421 134 358 55 274 55C188 55 127 135 127 241C127 333 172 429 276 429Z"/><path transform="translate(2370 0)" d="M73 0H161V291C161 306 163 321 167 332C182 381 227 422 285 422C368 422 397 357 397 279V0H485V289C485 455 381 495 314 495C234 495 178 450 154 404H152L147 484H69C72 444 73 403 73 353Z"/><path transform="translate(3137 0)" d="M462 226C463 235 465 249 465 267C465 356 423 495 265 495C124 495 38 380 38 234C38 88 127 -11 276 -11C353 -11 406 6 437 20L422 83C389 69 351 58 288 58C200 58 124 107 122 226ZM123 289C130 350 169 432 258 432C357 432 381 345 380 289Z"/><path transform="translate(3638 0)" d="M73 0H161V291C161 306 163 321 167 332C182 381 227 422 285 422C368 422 397 357 397 279V0H485V289C485 455 381 495 314 495C234 495 178 450 154 404H152L147 484H69C72 444 73 403 73 353Z"/><path transform="translate(4193 0)" d="M462 226C463 235 465 249 465 267C465 356 423 495 265 495C124 495 38 380 38 234C38 88 127 -11 276 -11C353 -11 406 6 437 20L422 83C389 69 351 58 288 58C200 58 124 107 122 226ZM123 289C130 350 169 432 258 432C357 432 381 345 380 289Z"/><path transform="translate(4694 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/><path transform="translate(5021 0)" d="M486 351C486 410 488 449 490 484H413L409 411H407C386 451 340 495 256 495C145 495 38 402 38 238C38 104 124 2 244 2C319 2 371 38 398 83H400V29C400 -93 334 -140 244 -140C184 -140 134 -122 102 -102L80 -169C119 -195 183 -209 241 -209C302 -209 370 -195 417 -151C464 -109 486 -41 486 70ZM399 206C399 191 397 174 392 159C373 103 324 69 270 69C175 69 127 148 127 243C127 355 187 426 271 426C335 426 378 384 394 333C398 321 399 308 399 293Z"/><path transform="translate(5580 0)" d="M9 484 188 38C192 27 194 20 194 15C194 10 191 3 187 -6C167 -51 137 -85 113 -104C87 -126 58 -140 36 -147L58 -221C80 -217 123 -202 166 -164C226 -112 269 -27 332 139L464 484H371L275 200C263 165 253 128 244 99H242C234 128 222 166 211 198L105 484Z"/></g><g aria-label="MultiPlus" fill="#ffffff" transform="translate(43 244) scale(0.026 -0.026)"><path transform="translate(0 0)" d="M661 0H746L704 674H593L473 348C443 263 419 189 402 121H399C382 191 359 265 331 348L216 674H105L58 0H141L159 289C165 390 170 503 172 587H174C193 507 220 420 252 325L361 4H427L546 331C580 423 608 508 631 587H634C633 503 639 390 644 296Z"/><path transform="translate(804 0)" d="M478 484H390V187C390 171 387 155 382 142C366 103 325 62 266 62C186 62 158 124 158 216V484H70V201C70 31 161 -11 237 -11C323 -11 374 40 397 79H399L404 0H482C479 38 478 82 478 132Z"/><path transform="translate(1355 0)" d="M73 0H161V710H73Z"/><path transform="translate(1591 0)" d="M93 573V484H18V417H93V153C93 96 102 53 127 27C148 3 181 -11 222 -11C256 -11 283 -5 300 2L296 68C283 64 269 62 245 62C196 62 179 96 179 156V417H305V484H179V600Z"/><path transform="translate(1922 0)" d="M161 0V484H73V0ZM117 675C85 675 62 651 62 620C62 590 84 566 115 566C150 566 172 590 171 620C171 651 150 675 117 675Z"/><path transform="translate(2156 0)" d="M76 0H163V270C183 265 207 264 233 264C318 264 393 289 439 338C473 373 491 421 491 482C491 542 469 591 432 623C392 659 329 679 243 679C173 679 118 673 76 666ZM163 603C178 607 207 610 245 610C341 610 404 567 404 478C404 385 340 334 235 334C206 334 182 336 163 341Z"/><path transform="translate(2688 0)" d="M73 0H161V710H73Z"/><path transform="translate(2924 0)" d="M478 484H390V187C390 171 387 155 382 142C366 103 325 62 266 62C186 62 158 124 158 216V484H70V201C70 31 161 -11 237 -11C323 -11 374 40 397 79H399L404 0H482C479 38 478 82 478 132Z"/><path transform="translate(3475 0)" d="M39 23C73 3 122 -11 175 -11C290 -11 356 50 356 135C356 207 313 249 229 281C166 305 137 323 137 363C137 399 166 429 218 429C263 429 298 413 317 401L339 465C312 481 269 495 220 495C116 495 53 431 53 353C53 295 94 247 181 216C246 192 271 169 271 127C271 87 241 55 177 55C133 55 87 73 61 90Z"/></g><g aria-label="Compact" fill="#ffffff" transform="translate(43 264) scale(0.017 -0.017)"><path transform="translate(0 0)" d="M529 91C494 74 440 63 387 63C223 63 128 169 128 334C128 511 233 612 391 612C447 612 494 600 527 584L548 655C525 667 472 685 388 685C179 685 36 542 36 331C36 110 179 -11 369 -11C451 -11 515 6 547 22Z"/><path transform="translate(580 0)" d="M278 495C144 495 38 400 38 238C38 85 139 -11 270 -11C387 -11 511 67 511 246C511 394 417 495 278 495ZM276 429C380 429 421 325 421 243C421 134 358 55 274 55C188 55 127 135 127 241C127 333 172 429 276 429Z"/><path transform="translate(1129 0)" d="M73 0H159V292C159 307 161 322 166 335C180 379 220 423 275 423C342 423 376 367 376 290V0H462V299C462 315 465 331 469 343C484 386 523 423 573 423C644 423 678 367 678 274V0H764V285C764 453 669 495 605 495C559 495 527 483 498 461C478 446 459 425 444 398H442C421 455 371 495 305 495C225 495 180 452 153 406H150L146 484H69C72 444 73 403 73 353Z"/><path transform="translate(1963 0)" d="M73 -198H160V65H162C191 17 247 -11 311 -11C425 -11 531 75 531 249C531 396 443 495 326 495C247 495 190 460 154 401H152L148 484H69C71 438 73 388 73 326ZM160 280C160 292 163 305 166 316C183 382 239 425 299 425C392 425 443 342 443 245C443 134 389 58 296 58C233 58 180 100 164 161C162 172 160 184 160 197Z"/><path transform="translate(2532 0)" d="M413 297C413 394 377 495 229 495C168 495 110 478 70 452L90 394C124 416 171 430 216 430C315 430 326 358 326 318V308C139 309 35 245 35 128C35 58 85 -11 183 -11C252 -11 304 23 331 61H334L341 0H421C415 33 413 74 413 116ZM328 163C328 154 326 144 323 135C309 94 269 54 206 54C161 54 123 81 123 138C123 232 232 249 328 247Z"/><path transform="translate(3014 0)" d="M403 84C378 73 345 60 295 60C199 60 127 129 127 241C127 342 187 424 298 424C346 424 379 413 400 401L420 469C396 481 350 494 298 494C140 494 38 386 38 237C38 89 133 -11 279 -11C344 -11 395 6 418 18Z"/><path transform="translate(3462 0)" d="M93 573V484H18V417H93V153C93 96 102 53 127 27C148 3 181 -11 222 -11C256 -11 283 -5 300 2L296 68C283 64 269 62 245 62C196 62 179 96 179 156V417H305V484H179V600Z"/></g><g aria-label="12 / 1600 / 70-16" fill="#ffffff" transform="translate(43 284) scale(0.012 -0.012)"><path transform="translate(0 0)" d="M236 0H321V650H246L104 574L121 507L234 568H236Z"/><path transform="translate(513 0)" d="M460 0V73H168V75L220 123C357 255 444 352 444 472C444 565 385 661 245 661C170 661 106 633 61 595L89 533C119 558 168 588 227 588C324 588 356 527 356 461C355 363 280 279 114 121L45 54V0Z"/><path transform="translate(1238 0)" d="M66 -40 346 685H278L-1 -40Z"/><path transform="translate(1793 0)" d="M236 0H321V650H246L104 574L121 507L234 568H236Z"/><path transform="translate(2306 0)" d="M416 660C400 660 378 659 352 655C270 645 198 612 144 559C80 495 34 394 34 266C34 97 125 -11 264 -11C399 -11 480 99 480 218C480 345 399 428 284 428C212 428 158 394 127 353H124C139 460 212 561 350 584C375 588 398 589 416 588ZM264 57C172 57 123 136 121 243C121 259 125 272 131 282C155 329 204 362 257 362C338 362 391 306 391 213C391 120 340 57 265 57Z"/><path transform="translate(2819 0)" d="M262 661C130 661 36 541 36 323C38 108 124 -11 251 -11C395 -11 477 111 477 332C477 539 399 661 262 661ZM257 593C348 593 389 488 389 328C389 162 346 57 256 57C176 57 124 153 124 322C124 499 180 593 257 593Z"/><path transform="translate(3332 0)" d="M262 661C130 661 36 541 36 323C38 108 124 -11 251 -11C395 -11 477 111 477 332C477 539 399 661 262 661ZM257 593C348 593 389 488 389 328C389 162 346 57 256 57C176 57 124 153 124 322C124 499 180 593 257 593Z"/><path transform="translate(4057 0)" d="M66 -40 346 685H278L-1 -40Z"/><path transform="translate(4612 0)" d="M57 650V577H375V575L93 0H184L467 592V650Z"/><path transform="translate(5125 0)" d="M262 661C130 661 36 541 36 323C38 108 124 -11 251 -11C395 -11 477 111 477 332C477 539 399 661 262 661ZM257 593C348 593 389 488 389 328C389 162 346 57 256 57C176 57 124 153 124 322C124 499 180 593 257 593Z"/><path transform="translate(5638 0)" d="M30 303V238H277V303Z"/><path transform="translate(5945 0)" d="M236 0H321V650H246L104 574L121 507L234 568H236Z"/><path transform="translate(6458 0)" d="M416 660C400 660 378 659 352 655C270 645 198 612 144 559C80 495 34 394 34 266C34 97 125 -11 264 -11C399 -11 480 99 480 218C480 345 399 428 284 428C212 428 158 394 127 353H124C139 460 212 561 350 584C375 588 398 589 416 588ZM264 57C172 57 123 136 121 243C121 259 125 272 131 282C155 329 204 362 257 362C338 362 391 306 391 213C391 120 340 57 265 57Z"/></g><g id="multiplus-controls"><g stroke="#ffffff" stroke-opacity=".6" stroke-width="1"><path d="M43 140H102M43 157H102M43 174H102M43 191H102"/></g>
<circle class="mp-led" id="multiplus-led-inverter" cx="92" cy="149" r="5"/>
<circle class="mp-led" id="multiplus-led-charger" cx="92" cy="166" r="5"/>
<circle class="mp-led" id="multiplus-led-alarm" cx="92" cy="183" r="5"/>
<path d="M46 149q5-9 10 0t10 0M47 162v7m-3-3h6m8 0h8M54 178l-5 10h10z" stroke="#fff" fill="none" stroke-width="1.5"/>
<g id="multiplus-switch"><rect x="118" y="148" width="16" height="33" rx="2" fill="#15252d"/><rect x="120" y="150" width="12" height="15" rx="1" fill="#455660"/></g>
<g id="multiplus-bypass" fill="none" stroke="#ffffff" stroke-width="2.5"><path d="M153 166h35m-8-7 8 7-8 7"/></g>
<g class="mp-unknown" stroke="#fff" stroke-width="2" fill="none"><circle cx="174" cy="166" r="13" stroke-dasharray="3 4"/><path d="M168 166h12"/></g>
<rect x="169" y="316" width="14" height="19" rx="2" fill="#14252d"/><rect x="172" y="319" width="8" height="8" fill="#9E2A2B"/>
</g>
<g id="multiplus-connectors" fill="#202c32"><rect x="54" y="361" width="26" height="23" rx="6"/><rect x="112" y="361" width="26" height="23" rx="6"/></g>
<g id="multiplus-anchors" fill="none"><circle id="multiplus-anchor-ac-in" cx="67" cy="387" r="1"/><circle id="multiplus-anchor-ac-out" cx="125" cy="387" r="1"/><circle id="multiplus-anchor-dc" cx="185" cy="387" r="1"/></g>
</svg>`,
battery1:`<svg xmlns="http://www.w3.org/2000/svg" id="battery-1" viewBox="0 0 340 235" role="img" aria-labelledby="battery-1-title battery-1-desc" data-status="unknown" data-variant="classic">
<title id="battery-1-title">Berger LiFePO₄ 120 Ah, Batterie 1</title>
<desc id="battery-1-desc">Vereinfachte Vektorgrafik. Status ohne Messwert zunächst unbekannt. Benannte Ebenen für die Einbindung in Home Assistant.</desc><rect width="340" height="235" fill="#fff" fill-opacity="0"/>
<style>#battery-1 .battery-lid{fill:#344149} #battery-1 .battery-caps{display:none}
#battery-1[data-variant="pro"] .battery-lid{fill:#0061AE} #battery-1[data-variant="pro"] .battery-caps{display:inline}
#battery-1 .battery-soc-fill{fill:#54A92F} #battery-1[data-status="low"] .battery-soc-fill{fill:#9E2A2B}
#battery-1[data-status="unknown"] .battery-soc-fill{visibility:hidden}
#battery-1 .battery-charge{display:none} #battery-1[data-status="charging"] .battery-charge{display:inline}
#battery-1 .battery-soc-value{font:30px 'Myriad Pro',sans-serif;fill:#fff;font-variant-numeric:tabular-nums}
@media(prefers-reduced-motion:reduce){#battery-1 *{animation:none!important;transition:none!important}}</style>
<g id="battery-1-body"><path d="M22 71H306V206H22Z" fill="#1c272e" stroke="#101b22" stroke-width="2"/><path d="M22 71 38 48H321L306 71V206L321 188V48" fill="#101e27"/>
<path d="M23 203H307V219H20V209Z" fill="#111d25"/>
<path class="battery-lid" d="M18 69 35 41H320L324 69 307 82H18Z" stroke="#14252d" stroke-width="2"/>
<path d="M102 46v-17q0-9 10-9h110q10 0 10 9v17h-13V33H115v13Z" fill="#17242c"/>
<path d="M20 80H304" stroke="#73808a" stroke-opacity=".4" stroke-width="2"/>
<rect x="38" y="96" width="250" height="79" rx="2" fill="#0061AE"/>
<path d="M38 96H77l21 79H38ZM245 96H288V175H264Z" fill="#004879"/>
</g>
<g id="battery-1-terminals"><g fill="#c6c5bb" stroke="#6e776f" stroke-width="2"><path d="M43 51V33q7-6 14 0v18Z"/><ellipse cx="50" cy="33" rx="7" ry="3"/><path d="M280 51V33q7-6 14 0v18Z"/><ellipse cx="287" cy="33" rx="7" ry="3"/></g>
<g class="battery-caps"><rect x="40" y="30" width="20" height="22" rx="5" fill="#0061AE"/><rect x="277" y="30" width="20" height="22" rx="5" fill="#9E2A2B"/></g>
<path d="M45 60h10m227 0h10m-5-5v10" stroke="#afbbc1" stroke-width="1.6"/></g><g aria-label="Berger" fill="#ffffff" transform="translate(48 118) scale(0.018 -0.018)"><path transform="translate(0 0)" d="M76 2C105 -2 151 -6 211 -6C321 -6 397 14 444 57C478 90 501 134 501 192C501 292 426 345 362 361V363C433 389 476 446 476 511C476 564 455 604 420 630C378 664 322 679 235 679C174 679 114 673 76 665ZM163 606C177 609 200 612 240 612C328 612 388 581 388 502C388 437 334 389 242 389H163ZM163 323H235C330 323 409 285 409 193C409 95 326 62 236 62C205 62 180 63 163 66Z"/><path transform="translate(542 0)" d="M462 226C463 235 465 249 465 267C465 356 423 495 265 495C124 495 38 380 38 234C38 88 127 -11 276 -11C353 -11 406 6 437 20L422 83C389 69 351 58 288 58C200 58 124 107 122 226ZM123 289C130 350 169 432 258 432C357 432 381 345 380 289Z"/><path transform="translate(1043 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/><path transform="translate(1370 0)" d="M486 351C486 410 488 449 490 484H413L409 411H407C386 451 340 495 256 495C145 495 38 402 38 238C38 104 124 2 244 2C319 2 371 38 398 83H400V29C400 -93 334 -140 244 -140C184 -140 134 -122 102 -102L80 -169C119 -195 183 -209 241 -209C302 -209 370 -195 417 -151C464 -109 486 -41 486 70ZM399 206C399 191 397 174 392 159C373 103 324 69 270 69C175 69 127 148 127 243C127 355 187 426 271 426C335 426 378 384 394 333C398 321 399 308 399 293Z"/><path transform="translate(1929 0)" d="M462 226C463 235 465 249 465 267C465 356 423 495 265 495C124 495 38 380 38 234C38 88 127 -11 276 -11C353 -11 406 6 437 20L422 83C389 69 351 58 288 58C200 58 124 107 122 226ZM123 289C130 350 169 432 258 432C357 432 381 345 380 289Z"/><path transform="translate(2430 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/></g><g aria-label="120 Ah" fill="#ffffff" transform="translate(129.017 141) scale(0.037 -0.037)"><path transform="translate(0 0)" d="M236 0H321V650H246L104 574L121 507L234 568H236Z"/><path transform="translate(513 0)" d="M460 0V73H168V75L220 123C357 255 444 352 444 472C444 565 385 661 245 661C170 661 106 633 61 595L89 533C119 558 168 588 227 588C324 588 356 527 356 461C355 363 280 279 114 121L45 54V0Z"/><path transform="translate(1026 0)" d="M262 661C130 661 36 541 36 323C38 108 124 -11 251 -11C395 -11 477 111 477 332C477 539 399 661 262 661ZM257 593C348 593 389 488 389 328C389 162 346 57 256 57C176 57 124 153 124 322C124 499 180 593 257 593Z"/><path transform="translate(1751 0)" d="M424 212 496 0H589L359 674H254L25 0H115L185 212ZM203 280 269 475C282 516 293 557 303 597H305C315 558 325 518 340 474L406 280Z"/><path transform="translate(2363 0)" d="M73 0H161V292C161 309 162 322 167 334C183 382 228 422 285 422C368 422 397 356 397 278V0H485V288C485 455 381 495 316 495C283 495 252 485 226 470C199 455 177 433 163 408H161V710H73Z"/></g><g aria-label="LiFePO₄" fill="#ffffff" transform="translate(158.535 161) scale(0.015 -0.015)"><path transform="translate(0 0)" d="M76 0H451V73H163V674H76Z"/><path transform="translate(472 0)" d="M161 0V484H73V0ZM117 675C85 675 62 651 62 620C62 590 84 566 115 566C150 566 172 590 171 620C171 651 150 675 117 675Z"/><path transform="translate(706 0)" d="M76 0H163V305H418V377H163V601H439V674H76Z"/><path transform="translate(1193 0)" d="M462 226C463 235 465 249 465 267C465 356 423 495 265 495C124 495 38 380 38 234C38 88 127 -11 276 -11C353 -11 406 6 437 20L422 83C389 69 351 58 288 58C200 58 124 107 122 226ZM123 289C130 350 169 432 258 432C357 432 381 345 380 289Z"/><path transform="translate(1694 0)" d="M76 0H163V270C183 265 207 264 233 264C318 264 393 289 439 338C473 373 491 421 491 482C491 542 469 591 432 623C392 659 329 679 243 679C173 679 118 673 76 666ZM163 603C178 607 207 610 245 610C341 610 404 567 404 478C404 385 340 334 235 334C206 334 182 336 163 341Z"/><path transform="translate(2226 0)" d="M349 685C169 685 36 545 36 331C36 127 161 -11 339 -11C511 -11 652 112 652 344C652 544 533 685 349 685ZM345 614C490 614 560 474 560 340C560 187 482 60 344 60C207 60 129 189 129 333C129 481 201 614 345 614Z"/><path transform="translate(2915 0)" d="M272 -147V-44H328V5H272V243H193L16 -4V-44H205V-147ZM205 5H86L85 7L172 125C184 143 194 161 206 184L208 183C207 164 205 143 205 121Z"/></g><defs><g id="battery-1-glyph-0" data-char="0" data-advance="513"><g aria-label="0" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M262 661C130 661 36 541 36 323C38 108 124 -11 251 -11C395 -11 477 111 477 332C477 539 399 661 262 661ZM257 593C348 593 389 488 389 328C389 162 346 57 256 57C176 57 124 153 124 322C124 499 180 593 257 593Z"/></g></g><g id="battery-1-glyph-1" data-char="1" data-advance="513"><g aria-label="1" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M236 0H321V650H246L104 574L121 507L234 568H236Z"/></g></g><g id="battery-1-glyph-2" data-char="2" data-advance="513"><g aria-label="2" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M460 0V73H168V75L220 123C357 255 444 352 444 472C444 565 385 661 245 661C170 661 106 633 61 595L89 533C119 558 168 588 227 588C324 588 356 527 356 461C355 363 280 279 114 121L45 54V0Z"/></g></g><g id="battery-1-glyph-3" data-char="3" data-advance="513"><g aria-label="3" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M42 33C74 12 138 -11 211 -11C367 -11 448 80 448 184C448 275 383 335 303 351V353C383 382 423 439 423 506C423 585 365 661 237 661C167 661 101 636 67 611L90 547C118 567 168 590 220 590C301 590 334 544 334 492C334 415 253 382 189 382H140V316H189C274 316 356 277 357 186C358 132 323 60 210 60C149 60 91 85 66 101Z"/></g></g><g id="battery-1-glyph-4" data-char="4" data-advance="513"><g aria-label="4" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M400 0V177H491V246H400V650H305L15 235V177H317V0ZM104 246V248L263 469C281 499 297 527 317 565H320C318 531 317 497 317 463V246Z"/></g></g><g id="battery-1-glyph-5" data-char="5" data-advance="513"><g aria-label="5" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M433 650H122L80 338C104 341 133 345 170 345C300 345 356 285 357 201C357 114 286 60 203 60C144 60 91 80 64 96L42 29C73 9 133 -11 204 -11C345 -11 446 84 446 211C446 293 404 349 353 378C313 402 263 413 213 413C189 413 175 411 160 409L185 576H433Z"/></g></g><g id="battery-1-glyph-6" data-char="6" data-advance="513"><g aria-label="6" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M416 660C400 660 378 659 352 655C270 645 198 612 144 559C80 495 34 394 34 266C34 97 125 -11 264 -11C399 -11 480 99 480 218C480 345 399 428 284 428C212 428 158 394 127 353H124C139 460 212 561 350 584C375 588 398 589 416 588ZM264 57C172 57 123 136 121 243C121 259 125 272 131 282C155 329 204 362 257 362C338 362 391 306 391 213C391 120 340 57 265 57Z"/></g></g><g id="battery-1-glyph-7" data-char="7" data-advance="513"><g aria-label="7" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M57 650V577H375V575L93 0H184L467 592V650Z"/></g></g><g id="battery-1-glyph-8" data-char="8" data-advance="513"><g aria-label="8" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M166 339C86 305 37 247 37 165C37 70 119 -11 255 -11C379 -11 476 65 476 178C476 257 426 314 345 346V349C425 387 452 446 452 501C452 582 389 661 263 661C149 661 62 591 62 488C62 432 93 376 165 342ZM257 53C174 53 124 111 127 177C127 239 168 289 244 311C332 286 387 248 387 169C387 103 336 53 257 53ZM258 598C337 598 368 544 368 492C368 433 325 393 269 374C194 394 145 429 145 494C145 550 185 598 258 598Z"/></g></g><g id="battery-1-glyph-9" data-char="9" data-advance="513"><g aria-label="9" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M96 -10C117 -11 145 -10 177 -5C247 3 316 33 366 82C430 144 478 244 478 387C478 553 396 661 263 661C130 661 41 553 41 430C41 319 116 231 233 231C298 231 350 257 386 301H389C377 224 346 167 303 128C266 93 218 72 167 65C137 62 115 60 96 62ZM256 594C348 594 389 509 389 398C389 384 386 374 381 366C358 327 312 298 253 298C177 298 128 355 128 436C128 528 181 594 255 594Z"/></g></g><g id="battery-1-glyph-10" data-char="," data-advance="207"><g aria-label="," fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M79 -117C107 -70 151 41 174 126L76 116C65 43 38 -64 17 -123Z"/></g></g><g id="battery-1-glyph-11" data-char=" " data-advance="212"><g aria-label=" " fill="#ffffff" transform="translate(0 0) scale(1 -1)"></g></g><g id="battery-1-glyph-12" data-char="%" data-advance="792"><g aria-label="%" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M187 661C101 661 30 588 30 458C31 328 101 262 182 262C266 262 338 330 338 467C338 591 278 661 188 661ZM184 608C245 608 268 542 268 463C268 377 242 315 184 315C129 315 98 379 100 461C100 543 129 608 183 608ZM231 -12 614 662H558L176 -12ZM611 392C525 392 454 319 454 188C455 58 525 -7 606 -7C689 -7 761 61 761 198C761 322 702 392 612 392ZM608 339C669 339 692 273 692 194C692 108 666 46 608 46C554 46 522 109 523 192C523 274 553 339 607 339Z"/></g></g><g id="battery-1-glyph-13" data-char="–" data-advance="500"><g aria-label="–" fill="#ffffff" transform="translate(0 0) scale(1 -1)"><path transform="translate(0 0)" d="M30 284V224H470V284Z"/></g></g></defs><g id="battery-1-soc" aria-label="Ladezustand unbekannt">
<rect x="35" y="181" width="175" height="19" rx="3" fill="#3d4b54"/>
<rect id="battery-1-soc-fill" class="battery-soc-fill" x="35" y="181" width="0" height="19" rx="3"/>
<g id="battery-1-soc-value" aria-label="Unbekannt"><g aria-label="–" fill="#ffffff" transform="translate(286.5 202) scale(0.03 -0.03)"><path transform="translate(0 0)" d="M30 284V224H470V284Z"/></g></g>
<path class="battery-charge" id="battery-1-charge" d="m20 183-6 10h5l-3 9 10-13h-6l4-6Z" fill="#54A92F"/>
</g>
<g id="battery-1-anchors" fill="none"><circle id="battery-1-anchor-minus" cx="50" cy="28" r="1"/><circle id="battery-1-anchor-plus" cx="287" cy="28" r="1"/></g>
</svg>`,
cee:`<svg xmlns="http://www.w3.org/2000/svg" id="cee" viewBox="0 0 180 240" role="img" aria-labelledby="cee-title cee-desc" data-connection="unknown" data-powered="unknown">
<title id="cee-title">Blauer CEE-Fahrzeugeinlass mit dreipoligem Einsatz und Kupplung</title>
<desc id="cee-desc">Vereinfachte Vektorgrafik. Status ohne Messwert zunächst unbekannt. Benannte Ebenen für die Einbindung in Home Assistant.</desc><rect width="180" height="240" fill="#fff" fill-opacity="0"/>
<style>#cee .cee-coupler{display:none} #cee[data-connection="connected"] .cee-coupler{display:inline}
#cee[data-connection="connected"] .cee-inlet-pins{visibility:hidden}
#cee .cee-power-indicator{fill:#879398} #cee[data-powered="true"] .cee-power-indicator{fill:#54A92F}
#cee .cee-unknown{display:none} #cee[data-connection="unknown"] .cee-unknown{display:inline}
#cee .cee-no-power{display:none} #cee[data-powered="false"] .cee-no-power{display:inline}
@media(prefers-reduced-motion:reduce){#cee *{animation:none!important;transition:none!important}}</style>
<g id="cee-mount"><rect x="21" y="34" width="138" height="135" rx="12" fill="#f3f5f5" stroke="#85959e" stroke-width="2"/><g fill="#bec8cd" stroke="#71828b"><circle cx="33" cy="46" r="3"/><circle cx="147" cy="46" r="3"/><circle cx="33" cy="157" r="3"/><circle cx="147" cy="157" r="3"/></g></g>
<g id="cee-lid"><path d="M39 64 34 24q0-11 12-13h84q12 2 12 13l-4 40Z" fill="#0061AE" stroke="#003e70" stroke-width="3"/><path d="M46 24h83M48 32h79" stroke="#ffffff" stroke-opacity=".25" stroke-width="3"/><rect x="67" y="59" width="45" height="11" rx="4" fill="#004879"/></g>
<g id="cee-inlet"><circle cx="90" cy="108" r="48" fill="#0061AE" stroke="#003e70" stroke-width="3"/><circle cx="90" cy="108" r="37" fill="#003e70"/><circle cx="90" cy="108" r="31" fill="#e2e9ec"/><path d="M85 131v8h10v-8" fill="#0061AE"/>
<g id="cee-pins" class="cee-inlet-pins" fill="#c4c5bc" stroke="#65757d" stroke-width="2"><path d="M72 95v-8q5-4 10 0v8Z"/><ellipse cx="77" cy="87" rx="5" ry="3"/><path d="M98 95v-8q5-4 10 0v8Z"/><ellipse cx="103" cy="87" rx="5" ry="3"/><path d="M84 120v-9q6-5 12 0v9Z"/><ellipse cx="90" cy="111" rx="6" ry="4"/></g></g>
<g id="cee-coupler" class="cee-coupler"><path id="cee-cable" d="M90 183v17q0 21 22 21h29" fill="none" stroke="#273942" stroke-width="13" stroke-linecap="round"/><path d="M49 108q41-19 82 0l-9 50q-2 11-15 17H73q-13-6-15-17Z" fill="#0061AE" stroke="#003e70" stroke-width="3"/><ellipse cx="90" cy="107" rx="41" ry="17" fill="#0061AE" stroke="#003e70" stroke-width="3"/><g stroke="#003e70" stroke-width="4"><path d="M61 126h58m-55 9h52m-49 9h46m-43 9h40"/></g><rect x="77" y="171" width="26" height="20" rx="5" fill="#152e3e"/></g>
<g id="cee-status"><circle class="cee-power-indicator" id="cee-power-indicator" cx="153" cy="184" r="9" stroke="#fff" stroke-width="2"/><path class="cee-no-power" d="m148 179 10 10m0-10-10 10" stroke="#fff" stroke-width="1.6"/><path class="cee-unknown" d="M27 187h16" stroke="#85959e" stroke-width="3" stroke-dasharray="4 3"/></g>
<g fill="none"><circle id="cee-anchor-ac" cx="90" cy="164" r="1"/></g>
</svg>`,
maxxfan:`<svg xmlns="http://www.w3.org/2000/svg" id="maxxfan" viewBox="0 0 320 290" role="img" aria-labelledby="maxxfan-title maxxfan-desc" data-lid="unknown" data-running="unknown" data-direction="unknown">
<title id="maxxfan-title">MAXXFAN Deluxe mit weißer Haube: Außenansicht und separater Innenansicht des Rotors</title>
<desc id="maxxfan-desc">Vereinfachte Vektorgrafik. Status ohne Messwert zunächst unbekannt. Benannte Ebenen für die Einbindung in Home Assistant.</desc><rect width="320" height="290" fill="#fff" fill-opacity="0"/>
<style>#maxxfan #maxxfan-hood{transform-box:view-box;transform-origin:39px 130px;transition:transform .55s ease,opacity .2s ease}
#maxxfan[data-lid="open"] #maxxfan-hood{transform:rotate(-13deg)}
#maxxfan #maxxfan-riser{opacity:0;transition:opacity .4s}
#maxxfan[data-lid="open"] #maxxfan-riser{opacity:1}
#maxxfan[data-lid="unknown"] #maxxfan-hood{opacity:.35}
#maxxfan .maxxfan-lid-unknown{display:none}
#maxxfan[data-lid="unknown"] .maxxfan-lid-unknown{display:inline}
#maxxfan #maxxfan-rotor{transform-box:view-box;transform-origin:0 0}
#maxxfan[data-running="true"] #maxxfan-rotor{animation:maxxfan-spin var(--fan-duration,2s) linear infinite}
#maxxfan[data-direction="intake"] #maxxfan-rotor{animation-direction:reverse}
#maxxfan[data-running="unknown"] #maxxfan-rotor{opacity:.4}
#maxxfan .maxxfan-running-indicator{fill:#879398}
#maxxfan[data-running="true"] .maxxfan-running-indicator{fill:#54A92F}
#maxxfan .maxxfan-stopped{display:none} #maxxfan[data-running="false"] .maxxfan-stopped{display:inline}
@keyframes maxxfan-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#maxxfan *{animation:none!important;transition:none!important}}</style>
<g id="maxxfan-base"><path d="m25 139 41-9 226 2 11 12-59 17-222-10Z" fill="#dce3e6" stroke="#758a96" stroke-width="2"/>
<path d="m34 142 203 10 52-12" fill="none" stroke="#ffffff" stroke-width="3"/></g>
<g id="maxxfan-riser"><path d="M46 135 242 143 275 130V85L230 82Z" fill="#e5e9ea" stroke="#85969e" stroke-width="2"/><path d="m48 133 179 5 36-43" stroke="#93a1a8" stroke-width="5" fill="none"/><circle cx="52" cy="132" r="4" fill="#bac5ca"/></g>
<g id="maxxfan-hood"><path d="M31 115Q58 81 138 73L249 89Q278 94 292 111L297 135Q206 156 30 133Z" fill="#f3f4f2" stroke="#7a8d98" stroke-width="2"/>
<path d="M35 115Q129 92 288 117M48 103Q135 83 259 104" fill="none" stroke="#d0d7d9" stroke-width="2"/>
<path d="M31 127Q176 147 295 129" fill="none" stroke="#b5c0c4" stroke-width="2"/>
<g fill="#7f8f98"><ellipse cx="269" cy="124" rx="1.8" ry="3"/><ellipse cx="278" cy="122" rx="1.8" ry="3"/><ellipse cx="286" cy="120" rx="1.8" ry="3"/></g><g aria-label="MAX" fill="#9E2A2B" transform="translate(87 123) scale(0.015 -0.015)"><path transform="translate(0 0)" d="M661 0H746L704 674H593L473 348C443 263 419 189 402 121H399C382 191 359 265 331 348L216 674H105L58 0H141L159 289C165 390 170 503 172 587H174C193 507 220 420 252 325L361 4H427L546 331C580 423 608 508 631 587H634C633 503 639 390 644 296Z"/><path transform="translate(804 0)" d="M424 212 496 0H589L359 674H254L25 0H115L185 212ZM203 280 269 475C282 516 293 557 303 597H305C315 558 325 518 340 474L406 280Z"/><path transform="translate(1416 0)" d="M546 0 336 346 541 674H441L349 516C324 473 307 442 288 402H285C267 438 248 472 223 516L134 674H33L231 341L25 0H125L206 148C241 207 260 243 279 282H281C302 243 324 206 359 149L445 0Z"/></g><g aria-label="FAN" fill="#0061AE" transform="translate(116 123) scale(0.015 -0.015)"><path transform="translate(0 0)" d="M76 0H163V305H418V377H163V601H439V674H76Z"/><path transform="translate(487 0)" d="M424 212 496 0H589L359 674H254L25 0H115L185 212ZM203 280 269 475C282 516 293 557 303 597H305C315 558 325 518 340 474L406 280Z"/><path transform="translate(1099 0)" d="M158 0V288C158 400 156 481 151 566L154 567C188 494 233 417 280 342L494 0H582V674H500V392C500 287 502 205 510 115L508 114C476 183 437 254 387 333L171 674H76V0Z"/></g></g><path id="maxxfan-lid-unknown" class="maxxfan-lid-unknown" d="M98 58h76" stroke="#879398" stroke-width="3" stroke-dasharray="5 5"/>
<g id="maxxfan-interior"><rect x="101" y="166" width="118" height="109" rx="15" fill="#f2f5f6" stroke="#7f929e" stroke-width="2"/><circle cx="160" cy="220" r="46" fill="#dce5ea" stroke="#879ba8" stroke-width="2"/>
<g transform="translate(160 220)"><g id="maxxfan-rotor" fill="#0061AE"><path id="maxxfan-blade-1" transform="rotate(0)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/><path id="maxxfan-blade-2" transform="rotate(36)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/><path id="maxxfan-blade-3" transform="rotate(72)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/><path id="maxxfan-blade-4" transform="rotate(108)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/><path id="maxxfan-blade-5" transform="rotate(144)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/><path id="maxxfan-blade-6" transform="rotate(180)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/><path id="maxxfan-blade-7" transform="rotate(216)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/><path id="maxxfan-blade-8" transform="rotate(252)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/><path id="maxxfan-blade-9" transform="rotate(288)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/><path id="maxxfan-blade-10" transform="rotate(324)" d="M-4-9C-7-25 2-44 15-38Q27-30 9-7Z"/></g></g><circle id="maxxfan-hub" cx="160" cy="220" r="10" fill="#f3f5f6" stroke="#859ba8" stroke-width="2"/>
<path id="maxxfan-grille" d="M160 174v92m-46-46h92m-78-32 64 64m0-64-64 64" stroke="#ffffff" stroke-width="1.4" stroke-opacity=".65"/>
<circle id="maxxfan-running-indicator" class="maxxfan-running-indicator" cx="226" cy="265" r="8" stroke="#fff" stroke-width="2"/>
<path class="maxxfan-stopped" d="M222 265h8" stroke="#fff" stroke-width="2"/>
</g>
<g id="maxxfan-anchor" fill="none"><circle id="maxxfan-anchor-dc" cx="160" cy="276" r="1"/></g>
</svg>`,
ac:`<svg xmlns="http://www.w3.org/2000/svg" id="consumer-ac" viewBox="0 0 80 80" role="img" aria-labelledby="consumer-ac-title consumer-ac-desc" data-state="unknown">
<title id="consumer-ac-title">Wechselstromverbraucher, ohne sichtbare Beschriftung</title>
<desc id="consumer-ac-desc">Vereinfachte Vektorgrafik. Status ohne Messwert zunächst unbekannt. Benannte Ebenen für die Einbindung in Home Assistant.</desc><rect width="80" height="80" fill="#fff" fill-opacity="0"/>
<style>#consumer-ac{--icon-ink:#243c4b;--icon-surface:#f5f7f8} #consumer-ac[data-state="active"]{--icon-ink:#0061AE;--icon-surface:#edf5fb}
#consumer-ac[data-state="unknown"] .consumer-glyph{opacity:.45}
#consumer-ac .consumer-unknown{display:none} #consumer-ac[data-state="unknown"] .consumer-unknown{display:inline}</style>
<g id="consumer-ac-symbol"><rect id="consumer-ac-background" x="3" y="3" width="74" height="74" rx="18" fill="var(--icon-surface)" stroke="#aab9c2" stroke-width="1.5"/><g class="consumer-glyph" fill="none" stroke="var(--icon-ink)" stroke-width="3.5" stroke-linecap="round"><circle cx="40" cy="31" r="18"/><path d="M40 13v5m0 26v5"/><path d="M20 61q10-17 20 0t20 0"/></g><g class="consumer-glyph" fill="var(--icon-ink)"><circle cx="33" cy="31" r="3"/><circle cx="47" cy="31" r="3"/></g><path id="consumer-ac-unknown" class="consumer-unknown" d="M30 71h20" stroke="#85959e" stroke-width="2" stroke-dasharray="3 3"/></g>
</svg>`,
dc:`<svg xmlns="http://www.w3.org/2000/svg" id="consumer-dc" viewBox="0 0 80 80" role="img" aria-labelledby="consumer-dc-title consumer-dc-desc" data-state="unknown">
<title id="consumer-dc-title">Gleichstromverbraucher, ohne sichtbare Beschriftung</title>
<desc id="consumer-dc-desc">Vereinfachte Vektorgrafik. Status ohne Messwert zunächst unbekannt. Benannte Ebenen für die Einbindung in Home Assistant.</desc><rect width="80" height="80" fill="#fff" fill-opacity="0"/>
<style>#consumer-dc{--icon-ink:#243c4b;--icon-surface:#f5f7f8} #consumer-dc[data-state="active"]{--icon-ink:#0061AE;--icon-surface:#edf5fb}
#consumer-dc[data-state="unknown"] .consumer-glyph{opacity:.45}
#consumer-dc .consumer-unknown{display:none} #consumer-dc[data-state="unknown"] .consumer-unknown{display:inline}</style>
<g id="consumer-dc-symbol"><rect id="consumer-dc-background" x="3" y="3" width="74" height="74" rx="18" fill="var(--icon-surface)" stroke="#aab9c2" stroke-width="1.5"/><g class="consumer-glyph" fill="none" stroke="var(--icon-ink)" stroke-width="3.5" stroke-linecap="round"><path d="M21 25h38M21 36h8m7 0h8m7 0h8M40 47v8M25 62v-7h30v7"/></g><g class="consumer-glyph" fill="var(--icon-ink)"><circle cx="25" cy="64" r="3"/><circle cx="40" cy="55" r="3"/><circle cx="55" cy="64" r="3"/></g><path id="consumer-dc-unknown" class="consumer-unknown" d="M30 71h20" stroke="#85959e" stroke-width="2" stroke-dasharray="3 3"/></g>
</svg>`
});

/* ===== src/malibu-plan-teile-b.js ===== */
/* malibu-plan-card – Geraetegrafiken B (MPPT, PV, Betriebsschalter, D+-Schalter, Garagendose). SPDX-License-Identifier: MIT · https://opensource.org/licenses/MIT */
window.MALIBU_PARTS=Object.assign(window.MALIBU_PARTS||{},{
mppt:`<svg xmlns="http://www.w3.org/2000/svg" id="mppt10030" viewBox="0 0 360 260" role="img" aria-labelledby="mppt10030-title mppt10030-desc" data-state="unknown" data-indicator="single">
<title id="mppt10030-title">Victron SmartSolar MPPT 100/30 – Unbekannter Status</title>
<desc id="mppt10030-desc">Vektorsilhouette eines SmartSolar-Ladereglers mit externem UI-Statuspunkt. Der Punkt ist eine Darstellungsebene und kein physisches LED-Verhalten.</desc><rect width="360" height="260" fill="#fff" fill-opacity="0"/>
<style>#mppt10030 .front{fill:#0061ae;stroke:#17486d;stroke-width:2}#mppt10030 .side-flank{fill:#0b4f82;stroke:#173b59;stroke-width:2}#mppt10030 .top-sheen{fill:#3e91c9;opacity:.65}#mppt10030 .stripe{fill:#9e2a2b}#mppt10030 .stripe-light{fill:#d85b5d;opacity:.7}#mppt10030 .fin{fill:#111820}#mppt10030 .fin-line{stroke:#4b5359;stroke-width:2;opacity:.8}#mppt10030 .terminal{fill:#e6edf0;stroke:#58717d;stroke-width:1}#mppt10030 .terminal-hole{fill:#26343b}#mppt10030 .charge-led{fill:#c5d3dc;stroke:#0b3150;stroke-width:1}#mppt10030 .vedirect{fill:#111820;stroke:#6a7780;stroke-width:1}#mppt10030 .vedirect-mark{fill:#56636d}#mppt10030 .mount-ear{fill:#111820;stroke:#4f5b62;stroke-width:1}#mppt10030 .mount-hole{fill:#05080a;stroke:#778188;stroke-width:1}#mppt10030 .status-halo{fill:#fff;stroke:#1b2730;stroke-width:2}#mppt10030 .status-dot{fill:#81888d;stroke:#fff;stroke-width:2}#mppt10030[data-indicator="single"] #mppt-status-dual{display:none}#mppt10030[data-indicator="dual"] #mppt-status-single{display:none}#mppt10030[data-state="solar"][data-indicator="single"] .status-dot{fill:#54a92f}#mppt10030[data-state="disabled"][data-indicator="single"] .status-dot{fill:#9e2a2b}#mppt10030[data-state="idle"][data-indicator="single"] .status-dot{fill:#81888d}#mppt10030[data-state="unknown"][data-indicator="single"] .status-dot{fill:#8a9196;stroke:#5d666c;stroke-dasharray:2 2}#mppt10030[data-state="solar"][data-indicator="dual"] .status-dot-operating{fill:#54a92f}#mppt10030[data-state="disabled"][data-indicator="dual"] .status-dot-shutdown{fill:#9e2a2b}#mppt10030[data-state="unknown"][data-indicator="dual"] .status-dot{fill:#8a9196;stroke:#5d666c;stroke-dasharray:2 2}#mppt10030 .secondary{transform-origin:332px 224px}</style><g id="mppt-gehäuse">
  <path class="side-flank" d="M28 30 Q18 30 16 42 L16 194 Q18 210 32 214 L328 214 Q342 210 344 194 L344 42 Q342 30 328 30Z"/>
  <rect class="front" x="31" y="30" width="298" height="184" rx="8"/>
  <path class="top-sheen" d="M38 39 Q38 34 48 34 H312 Q322 34 322 39 H38Z"/>
  <path class="stripe" d="M31 126 H329 V132 H31Z"/>
  <path class="stripe-light" d="M31 132 H329 V134 H31Z"/>
  <g id="mppt-victron" aria-label="victron energy" fill="#ffffff" transform="translate(48 55) scale(0.009 -0.009)"><path transform="translate(0 0)" d="M13 484 197 0H281L471 484H379L285 212C269 168 255 128 244 88H241C231 128 218 168 202 212L107 484Z"/><path transform="translate(481 0)" d="M161 0V484H73V0ZM117 675C85 675 62 651 62 620C62 590 84 566 115 566C150 566 172 590 171 620C171 651 150 675 117 675Z"/><path transform="translate(715 0)" d="M403 84C378 73 345 60 295 60C199 60 127 129 127 241C127 342 187 424 298 424C346 424 379 413 400 401L420 469C396 481 350 494 298 494C140 494 38 386 38 237C38 89 133 -11 279 -11C344 -11 395 6 418 18Z"/><path transform="translate(1163 0)" d="M93 573V484H18V417H93V153C93 96 102 53 127 27C148 3 181 -11 222 -11C256 -11 283 -5 300 2L296 68C283 64 269 62 245 62C196 62 179 96 179 156V417H305V484H179V600Z"/><path transform="translate(1494 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/><path transform="translate(1821 0)" d="M278 495C144 495 38 400 38 238C38 85 139 -11 270 -11C387 -11 511 67 511 246C511 394 417 495 278 495ZM276 429C380 429 421 325 421 243C421 134 358 55 274 55C188 55 127 135 127 241C127 333 172 429 276 429Z"/><path transform="translate(2370 0)" d="M73 0H161V291C161 306 163 321 167 332C182 381 227 422 285 422C368 422 397 357 397 279V0H485V289C485 455 381 495 314 495C234 495 178 450 154 404H152L147 484H69C72 444 73 403 73 353Z"/><path transform="translate(3137 0)" d="M462 226C463 235 465 249 465 267C465 356 423 495 265 495C124 495 38 380 38 234C38 88 127 -11 276 -11C353 -11 406 6 437 20L422 83C389 69 351 58 288 58C200 58 124 107 122 226ZM123 289C130 350 169 432 258 432C357 432 381 345 380 289Z"/><path transform="translate(3638 0)" d="M73 0H161V291C161 306 163 321 167 332C182 381 227 422 285 422C368 422 397 357 397 279V0H485V289C485 455 381 495 314 495C234 495 178 450 154 404H152L147 484H69C72 444 73 403 73 353Z"/><path transform="translate(4193 0)" d="M462 226C463 235 465 249 465 267C465 356 423 495 265 495C124 495 38 380 38 234C38 88 127 -11 276 -11C353 -11 406 6 437 20L422 83C389 69 351 58 288 58C200 58 124 107 122 226ZM123 289C130 350 169 432 258 432C357 432 381 345 380 289Z"/><path transform="translate(4694 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/><path transform="translate(5021 0)" d="M486 351C486 410 488 449 490 484H413L409 411H407C386 451 340 495 256 495C145 495 38 402 38 238C38 104 124 2 244 2C319 2 371 38 398 83H400V29C400 -93 334 -140 244 -140C184 -140 134 -122 102 -102L80 -169C119 -195 183 -209 241 -209C302 -209 370 -195 417 -151C464 -109 486 -41 486 70ZM399 206C399 191 397 174 392 159C373 103 324 69 270 69C175 69 127 148 127 243C127 355 187 426 271 426C335 426 378 384 394 333C398 321 399 308 399 293Z"/><path transform="translate(5580 0)" d="M9 484 188 38C192 27 194 20 194 15C194 10 191 3 187 -6C167 -51 137 -85 113 -104C87 -126 58 -140 36 -147L58 -221C80 -217 123 -202 166 -164C226 -112 269 -27 332 139L464 484H371L275 200C263 165 253 128 244 99H242C234 128 222 166 211 198L105 484Z"/></g><g id="mppt-brand" aria-label="SmartSolar" fill="#ffffff" transform="translate(55 98) scale(0.019 -0.019)"><path transform="translate(0 0)" d="M42 33C78 9 149 -11 214 -11C373 -11 450 80 450 184C450 283 392 338 278 382C185 418 144 449 144 512C144 558 179 613 271 613C332 613 377 593 399 581L423 652C393 669 343 685 274 685C143 685 56 607 56 502C56 407 124 350 234 311C325 276 361 240 361 177C361 109 309 62 220 62C160 62 103 82 64 106Z"/><path transform="translate(493 0)" d="M73 0H159V292C159 307 161 322 166 335C180 379 220 423 275 423C342 423 376 367 376 290V0H462V299C462 315 465 331 469 343C484 386 523 423 573 423C644 423 678 367 678 274V0H764V285C764 453 669 495 605 495C559 495 527 483 498 461C478 446 459 425 444 398H442C421 455 371 495 305 495C225 495 180 452 153 406H150L146 484H69C72 444 73 403 73 353Z"/><path transform="translate(1327 0)" d="M413 297C413 394 377 495 229 495C168 495 110 478 70 452L90 394C124 416 171 430 216 430C315 430 326 358 326 318V308C139 309 35 245 35 128C35 58 85 -11 183 -11C252 -11 304 23 331 61H334L341 0H421C415 33 413 74 413 116ZM328 163C328 154 326 144 323 135C309 94 269 54 206 54C161 54 123 81 123 138C123 232 232 249 328 247Z"/><path transform="translate(1809 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/><path transform="translate(2136 0)" d="M93 573V484H18V417H93V153C93 96 102 53 127 27C148 3 181 -11 222 -11C256 -11 283 -5 300 2L296 68C283 64 269 62 245 62C196 62 179 96 179 156V417H305V484H179V600Z"/><path transform="translate(2467 0)" d="M42 33C78 9 149 -11 214 -11C373 -11 450 80 450 184C450 283 392 338 278 382C185 418 144 449 144 512C144 558 179 613 271 613C332 613 377 593 399 581L423 652C393 669 343 685 274 685C143 685 56 607 56 502C56 407 124 350 234 311C325 276 361 240 361 177C361 109 309 62 220 62C160 62 103 82 64 106Z"/><path transform="translate(2960 0)" d="M278 495C144 495 38 400 38 238C38 85 139 -11 270 -11C387 -11 511 67 511 246C511 394 417 495 278 495ZM276 429C380 429 421 325 421 243C421 134 358 55 274 55C188 55 127 135 127 241C127 333 172 429 276 429Z"/><path transform="translate(3509 0)" d="M73 0H161V710H73Z"/><path transform="translate(3745 0)" d="M413 297C413 394 377 495 229 495C168 495 110 478 70 452L90 394C124 416 171 430 216 430C315 430 326 358 326 318V308C139 309 35 245 35 128C35 58 85 -11 183 -11C252 -11 304 23 331 61H334L341 0H421C415 33 413 74 413 116ZM328 163C328 154 326 144 323 135C309 94 269 54 206 54C161 54 123 81 123 138C123 232 232 249 328 247Z"/><path transform="translate(4227 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/></g><g id="mppt-product" aria-label="charge controller" fill="#dcecff" transform="translate(56 117) scale(0.01 -0.01)"><path transform="translate(0 0)" d="M403 84C378 73 345 60 295 60C199 60 127 129 127 241C127 342 187 424 298 424C346 424 379 413 400 401L420 469C396 481 350 494 298 494C140 494 38 386 38 237C38 89 133 -11 279 -11C344 -11 395 6 418 18Z"/><path transform="translate(448 0)" d="M73 0H161V292C161 309 162 322 167 334C183 382 228 422 285 422C368 422 397 356 397 278V0H485V288C485 455 381 495 316 495C283 495 252 485 226 470C199 455 177 433 163 408H161V710H73Z"/><path transform="translate(1003 0)" d="M413 297C413 394 377 495 229 495C168 495 110 478 70 452L90 394C124 416 171 430 216 430C315 430 326 358 326 318V308C139 309 35 245 35 128C35 58 85 -11 183 -11C252 -11 304 23 331 61H334L341 0H421C415 33 413 74 413 116ZM328 163C328 154 326 144 323 135C309 94 269 54 206 54C161 54 123 81 123 138C123 232 232 249 328 247Z"/><path transform="translate(1485 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/><path transform="translate(1812 0)" d="M486 351C486 410 488 449 490 484H413L409 411H407C386 451 340 495 256 495C145 495 38 402 38 238C38 104 124 2 244 2C319 2 371 38 398 83H400V29C400 -93 334 -140 244 -140C184 -140 134 -122 102 -102L80 -169C119 -195 183 -209 241 -209C302 -209 370 -195 417 -151C464 -109 486 -41 486 70ZM399 206C399 191 397 174 392 159C373 103 324 69 270 69C175 69 127 148 127 243C127 355 187 426 271 426C335 426 378 384 394 333C398 321 399 308 399 293Z"/><path transform="translate(2371 0)" d="M462 226C463 235 465 249 465 267C465 356 423 495 265 495C124 495 38 380 38 234C38 88 127 -11 276 -11C353 -11 406 6 437 20L422 83C389 69 351 58 288 58C200 58 124 107 122 226ZM123 289C130 350 169 432 258 432C357 432 381 345 380 289Z"/><path transform="translate(3084 0)" d="M403 84C378 73 345 60 295 60C199 60 127 129 127 241C127 342 187 424 298 424C346 424 379 413 400 401L420 469C396 481 350 494 298 494C140 494 38 386 38 237C38 89 133 -11 279 -11C344 -11 395 6 418 18Z"/><path transform="translate(3532 0)" d="M278 495C144 495 38 400 38 238C38 85 139 -11 270 -11C387 -11 511 67 511 246C511 394 417 495 278 495ZM276 429C380 429 421 325 421 243C421 134 358 55 274 55C188 55 127 135 127 241C127 333 172 429 276 429Z"/><path transform="translate(4081 0)" d="M73 0H161V291C161 306 163 321 167 332C182 381 227 422 285 422C368 422 397 357 397 279V0H485V289C485 455 381 495 314 495C234 495 178 450 154 404H152L147 484H69C72 444 73 403 73 353Z"/><path transform="translate(4636 0)" d="M93 573V484H18V417H93V153C93 96 102 53 127 27C148 3 181 -11 222 -11C256 -11 283 -5 300 2L296 68C283 64 269 62 245 62C196 62 179 96 179 156V417H305V484H179V600Z"/><path transform="translate(4967 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/><path transform="translate(5294 0)" d="M278 495C144 495 38 400 38 238C38 85 139 -11 270 -11C387 -11 511 67 511 246C511 394 417 495 278 495ZM276 429C380 429 421 325 421 243C421 134 358 55 274 55C188 55 127 135 127 241C127 333 172 429 276 429Z"/><path transform="translate(5843 0)" d="M73 0H161V710H73Z"/><path transform="translate(6079 0)" d="M73 0H161V710H73Z"/><path transform="translate(6315 0)" d="M462 226C463 235 465 249 465 267C465 356 423 495 265 495C124 495 38 380 38 234C38 88 127 -11 276 -11C353 -11 406 6 437 20L422 83C389 69 351 58 288 58C200 58 124 107 122 226ZM123 289C130 350 169 432 258 432C357 432 381 345 380 289Z"/><path transform="translate(6816 0)" d="M73 0H160V258C160 273 162 287 164 299C176 365 220 412 282 412C294 412 303 411 312 409V492C304 494 297 495 287 495C228 495 175 454 153 389H149L146 484H69C72 439 73 390 73 333Z"/></g><g id="mppt-model" aria-label="MPPT 100 | 30" fill="#ffffff" transform="translate(56 144) scale(0.016 -0.016)"><path transform="translate(0 0)" d="M661 0H746L704 674H593L473 348C443 263 419 189 402 121H399C382 191 359 265 331 348L216 674H105L58 0H141L159 289C165 390 170 503 172 587H174C193 507 220 420 252 325L361 4H427L546 331C580 423 608 508 631 587H634C633 503 639 390 644 296Z"/><path transform="translate(804 0)" d="M76 0H163V270C183 265 207 264 233 264C318 264 393 289 439 338C473 373 491 421 491 482C491 542 469 591 432 623C392 659 329 679 243 679C173 679 118 673 76 666ZM163 603C178 607 207 610 245 610C341 610 404 567 404 478C404 385 340 334 235 334C206 334 182 336 163 341Z"/><path transform="translate(1336 0)" d="M76 0H163V270C183 265 207 264 233 264C318 264 393 289 439 338C473 373 491 421 491 482C491 542 469 591 432 623C392 659 329 679 243 679C173 679 118 673 76 666ZM163 603C178 607 207 610 245 610C341 610 404 567 404 478C404 385 340 334 235 334C206 334 182 336 163 341Z"/><path transform="translate(1868 0)" d="M204 0H292V600H498V674H-1V600H204Z"/><path transform="translate(2577 0)" d="M236 0H321V650H246L104 574L121 507L234 568H236Z"/><path transform="translate(3090 0)" d="M262 661C130 661 36 541 36 323C38 108 124 -11 251 -11C395 -11 477 111 477 332C477 539 399 661 262 661ZM257 593C348 593 389 488 389 328C389 162 346 57 256 57C176 57 124 153 124 322C124 499 180 593 257 593Z"/><path transform="translate(3603 0)" d="M262 661C130 661 36 541 36 323C38 108 124 -11 251 -11C395 -11 477 111 477 332C477 539 399 661 262 661ZM257 593C348 593 389 488 389 328C389 162 346 57 256 57C176 57 124 153 124 322C124 499 180 593 257 593Z"/><path transform="translate(4328 0)" d="M86 750V-250H153V750Z"/><path transform="translate(4779 0)" d="M42 33C74 12 138 -11 211 -11C367 -11 448 80 448 184C448 275 383 335 303 351V353C383 382 423 439 423 506C423 585 365 661 237 661C167 661 101 636 67 611L90 547C118 567 168 590 220 590C301 590 334 544 334 492C334 415 253 382 189 382H140V316H189C274 316 356 277 357 186C358 132 323 60 210 60C149 60 91 85 66 101Z"/><path transform="translate(5292 0)" d="M262 661C130 661 36 541 36 323C38 108 124 -11 251 -11C395 -11 477 111 477 332C477 539 399 661 262 661ZM257 593C348 593 389 488 389 328C389 162 346 57 256 57C176 57 124 153 124 322C124 499 180 593 257 593Z"/></g><g id="mppt-bluetooth-rune" aria-label="Bluetooth"><path d="M278 165v18l8-6-8-6 8-6-8-6v18" fill="none" stroke="#dcecff" stroke-width="2" stroke-linejoin="round"/><path d="M278 174l-8-7m8 7 8 7" fill="none" stroke="#dcecff" stroke-width="2"/></g>
  <g id="mppt-kühlrippen" aria-label="Schwarze Kühlrippen">
    <path class="fin" d="M45 181h270l-7 29H52Z"/>
    <path class="fin-line" d="M63 184v25 M82 184v25 M101 184v25 M120 184v25 M139 184v25 M158 184v25 M177 184v25 M196 184v25 M215 184v25 M234 184v25 M253 184v25 M272 184v25 M291 184v25"/>
  </g>
  <g id="mppt-klemmen" aria-label="Vier frontseitige Klemmöffnungen">
    <rect class="terminal" x="103" y="177" width="22" height="14" rx="2"/><rect class="terminal" x="132" y="177" width="22" height="14" rx="2"/>
    <rect class="terminal" x="161" y="177" width="22" height="14" rx="2"/><rect class="terminal" x="190" y="177" width="22" height="14" rx="2"/>
    <rect class="terminal-hole" x="109" y="181" width="10" height="5" rx="1"/><rect class="terminal-hole" x="138" y="181" width="10" height="5" rx="1"/><rect class="terminal-hole" x="167" y="181" width="10" height="5" rx="1"/><rect class="terminal-hole" x="196" y="181" width="10" height="5" rx="1"/>
  </g>
  <g id="mppt-bedienseite">
    <circle class="charge-led" cx="276" cy="151" r="3.2"/><circle class="charge-led" cx="288" cy="151" r="3.2"/><circle class="charge-led" cx="300" cy="151" r="3.2"/>
    <path class="vedirect" d="M286 166h24v10h-24z"/><path class="vedirect-mark" d="M291 169h14v4h-14z"/>
  </g>
<g id="mppt-montageohren" aria-label="Schwarze Montageohren"><path class="mount-ear" d="M34 202h18l-4 15H30Z"/><circle class="mount-hole" cx="39" cy="210" r="3"/><path class="mount-ear" d="M292 202h18l4 15h-18Z"/><circle class="mount-hole" cx="305" cy="210" r="3"/></g>
</g>
<g id="mppt-status-single" aria-label="Externer UI-Statuspunkt: Unbekannter Status">
  <circle class="status-halo" cx="328" cy="24" r="15"/>
  <circle class="status-dot" cx="328" cy="24" r="9"/>
</g><g id="mppt-status-dual" aria-label="Externe UI-Statuspunkte: Betrieb und Abschaltung">
  <circle class="status-halo" cx="316" cy="224" r="15"/><circle class="status-halo" cx="340" cy="224" r="15"/><circle class="status-dot status-dot-operating" cx="316" cy="224" r="9" aria-hidden="true"/><circle class="status-dot status-dot-shutdown" cx="340" cy="224" r="9" aria-hidden="true"/>
</g>
</svg>`,
pv1:`<svg xmlns="http://www.w3.org/2000/svg" id="pvmodul1" viewBox="0 0 360 200" role="img" aria-labelledby="pvmodul1-title pvmodul1-desc">
<title id="pvmodul1-title">PV-Modul, Variante 1</title>
<desc id="pvmodul1-desc">Detaillierte Vektordarstellung eines PV-Moduls mit 6 mal 6 Halbzellen, feinen Busbars, Montageschrauben und sanftem Glanzband.</desc><rect width="360" height="200" fill="#fff" fill-opacity="0"/>
<defs><linearGradient id="pvmodul1-cell-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#263846"/><stop offset=".48" stop-color="#142b3b"/><stop offset="1" stop-color="#0a1c2a"/></linearGradient><linearGradient id="pvmodul1-gloss-gradient" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".48" stop-color="#fff" stop-opacity=".18"/><stop offset=".55" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<g id="pvmodul1-rahmen" aria-label="Anthrazitfarbener Rahmen"><rect x="8" y="8" width="344" height="184" rx="4" fill="#252c32" stroke="#101519" stroke-width="3"/><rect x="16" y="16" width="328" height="168" rx="2" fill="#101c25" stroke="#626e75" stroke-width="1"/></g>
<g id="pvmodul1-zellen" fill="url(#pvmodul1-cell-gradient)" stroke="#8fa2ad" stroke-width=".55" stroke-opacity=".6"><rect id="pvmodul1-zelle-1-1" x="24" y="30" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-1-2" x="76" y="30" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-1-3" x="128" y="30" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-1-4" x="180" y="30" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-1-5" x="232" y="30" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-1-6" x="284" y="30" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-2-1" x="24" y="51.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-2-2" x="76" y="51.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-2-3" x="128" y="51.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-2-4" x="180" y="51.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-2-5" x="232" y="51.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-2-6" x="284" y="51.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-3-1" x="24" y="73" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-3-2" x="76" y="73" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-3-3" x="128" y="73" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-3-4" x="180" y="73" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-3-5" x="232" y="73" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-3-6" x="284" y="73" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-4-1" x="24" y="94.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-4-2" x="76" y="94.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-4-3" x="128" y="94.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-4-4" x="180" y="94.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-4-5" x="232" y="94.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-4-6" x="284" y="94.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-5-1" x="24" y="116" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-5-2" x="76" y="116" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-5-3" x="128" y="116" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-5-4" x="180" y="116" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-5-5" x="232" y="116" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-5-6" x="284" y="116" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-6-1" x="24" y="137.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-6-2" x="76" y="137.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-6-3" x="128" y="137.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-6-4" x="180" y="137.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-6-5" x="232" y="137.5" width="50" height="19.5" rx="1.5"/><rect id="pvmodul1-zelle-6-6" x="284" y="137.5" width="50" height="19.5" rx="1.5"/><g fill="none" stroke="#cbd9de" stroke-width=".65" stroke-opacity=".5"><path d="M69 29V157 M80 29V157"/><path d="M121 29V157 M132 29V157"/><path d="M173 29V157 M184 29V157"/><path d="M225 29V157 M236 29V157"/><path d="M277 29V157 M288 29V157"/></g><g fill="none" stroke="#d6e0e4" stroke-width=".45" stroke-opacity=".35"><path d="M29 34h40"/><path d="M29 38h40"/><path d="M29 42h40"/><path d="M29 46h40"/><path d="M81 34h40"/><path d="M81 38h40"/><path d="M81 42h40"/><path d="M81 46h40"/><path d="M133 34h40"/><path d="M133 38h40"/><path d="M133 42h40"/><path d="M133 46h40"/><path d="M185 34h40"/><path d="M185 38h40"/><path d="M185 42h40"/><path d="M185 46h40"/><path d="M237 34h40"/><path d="M237 38h40"/><path d="M237 42h40"/><path d="M237 46h40"/><path d="M289 34h40"/><path d="M289 38h40"/><path d="M289 42h40"/><path d="M289 46h40"/><path d="M29 55.5h40"/><path d="M29 59.5h40"/><path d="M29 63.5h40"/><path d="M29 67.5h40"/><path d="M81 55.5h40"/><path d="M81 59.5h40"/><path d="M81 63.5h40"/><path d="M81 67.5h40"/><path d="M133 55.5h40"/><path d="M133 59.5h40"/><path d="M133 63.5h40"/><path d="M133 67.5h40"/><path d="M185 55.5h40"/><path d="M185 59.5h40"/><path d="M185 63.5h40"/><path d="M185 67.5h40"/><path d="M237 55.5h40"/><path d="M237 59.5h40"/><path d="M237 63.5h40"/><path d="M237 67.5h40"/><path d="M289 55.5h40"/><path d="M289 59.5h40"/><path d="M289 63.5h40"/><path d="M289 67.5h40"/><path d="M29 77h40"/><path d="M29 81h40"/><path d="M29 85h40"/><path d="M29 89h40"/><path d="M81 77h40"/><path d="M81 81h40"/><path d="M81 85h40"/><path d="M81 89h40"/><path d="M133 77h40"/><path d="M133 81h40"/><path d="M133 85h40"/><path d="M133 89h40"/><path d="M185 77h40"/><path d="M185 81h40"/><path d="M185 85h40"/><path d="M185 89h40"/><path d="M237 77h40"/><path d="M237 81h40"/><path d="M237 85h40"/><path d="M237 89h40"/><path d="M289 77h40"/><path d="M289 81h40"/><path d="M289 85h40"/><path d="M289 89h40"/><path d="M29 98.5h40"/><path d="M29 102.5h40"/><path d="M29 106.5h40"/><path d="M29 110.5h40"/><path d="M81 98.5h40"/><path d="M81 102.5h40"/><path d="M81 106.5h40"/><path d="M81 110.5h40"/><path d="M133 98.5h40"/><path d="M133 102.5h40"/><path d="M133 106.5h40"/><path d="M133 110.5h40"/><path d="M185 98.5h40"/><path d="M185 102.5h40"/><path d="M185 106.5h40"/><path d="M185 110.5h40"/><path d="M237 98.5h40"/><path d="M237 102.5h40"/><path d="M237 106.5h40"/><path d="M237 110.5h40"/><path d="M289 98.5h40"/><path d="M289 102.5h40"/><path d="M289 106.5h40"/><path d="M289 110.5h40"/><path d="M29 120h40"/><path d="M29 124h40"/><path d="M29 128h40"/><path d="M29 132h40"/><path d="M81 120h40"/><path d="M81 124h40"/><path d="M81 128h40"/><path d="M81 132h40"/><path d="M133 120h40"/><path d="M133 124h40"/><path d="M133 128h40"/><path d="M133 132h40"/><path d="M185 120h40"/><path d="M185 124h40"/><path d="M185 128h40"/><path d="M185 132h40"/><path d="M237 120h40"/><path d="M237 124h40"/><path d="M237 128h40"/><path d="M237 132h40"/><path d="M289 120h40"/><path d="M289 124h40"/><path d="M289 128h40"/><path d="M289 132h40"/><path d="M29 141.5h40"/><path d="M29 145.5h40"/><path d="M29 149.5h40"/><path d="M29 153.5h40"/><path d="M81 141.5h40"/><path d="M81 145.5h40"/><path d="M81 149.5h40"/><path d="M81 153.5h40"/><path d="M133 141.5h40"/><path d="M133 145.5h40"/><path d="M133 149.5h40"/><path d="M133 153.5h40"/><path d="M185 141.5h40"/><path d="M185 145.5h40"/><path d="M185 149.5h40"/><path d="M185 153.5h40"/><path d="M237 141.5h40"/><path d="M237 145.5h40"/><path d="M237 149.5h40"/><path d="M237 153.5h40"/><path d="M289 141.5h40"/><path d="M289 145.5h40"/><path d="M289 149.5h40"/><path d="M289 153.5h40"/></g></g>
<g id="pvmodul1-glanz" aria-label="Sanftes Glanzband"><path d="M20 24H340L235 176H20Z" fill="url(#pvmodul1-gloss-gradient)" opacity=".7"/></g>
<g id="pvmodul1-montageschrauben" fill="#adb6ba" stroke="#333b40" stroke-width="1"><circle cx="18" cy="18" r="4"/><circle cx="342" cy="18" r="4"/><circle cx="18" cy="182" r="4"/><circle cx="342" cy="182" r="4"/></g>
</svg>`,
betrieb_urlaub:`<svg xmlns="http://www.w3.org/2000/svg" id="betrieb-urlaub" viewBox="14 8 232 232" fill="none" role="img" aria-labelledby="bm-u-title bm-u-desc">
  <title id="bm-u-title">Urlaub mit dem Wohnmobil – Seitenansicht</title>
  <desc id="bm-u-desc">Weiß-silbernes Wohnmobil als exakte Seitenansicht nach rechts, mit dunkelrotem Seitenstreifen, zwei gleichen Rädern, Sonne und Palme auf transparentem Hintergrund.</desc>
  <defs>
    <linearGradient id="bm-u-body" x1="128" y1="100" x2="128" y2="212" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFFFFF"/>
      <stop offset="0.68" stop-color="#F3F5F5"/>
      <stop offset="1" stop-color="#CFD5D7"/>
    </linearGradient>
    <linearGradient id="bm-u-glass" x1="100" y1="124" x2="100" y2="170" gradientUnits="userSpaceOnUse">
      <stop stop-color="#39464C"/>
      <stop offset="1" stop-color="#192126"/>
    </linearGradient>
    <clipPath id="bm-u-vehicle-clip">
      <path d="M28 105H166C185 105 196 111 205 125L227 160C233 169 236 178 236 188V198C236 205 232 209 224 209H31C24 209 20 205 20 198V114C20 108 23 105 28 105Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#FFCC00" stroke-width="7">
      <path d="M70 23V15 M70 107V99 M31 61H23 M117 61H109 M42 33L36 27 M98 89L104 95 M42 89L36 95 M98 33L104 27"/>
    </g>
    <circle cx="70" cy="61" r="25" fill="#FFCC00"/>
    <path d="M203 173C215 132 213 90 189 61" stroke="#303A3D" stroke-width="12"/>
    <path d="M203 172C215 132 212 91 189 62" stroke="#D2B574" stroke-width="6"/>
    <g fill="#54A92F" stroke="#303A3D" stroke-width="3">
      <path d="M190 62C173 43 151 39 135 51C153 50 169 66 190 62Z"/>
      <path d="M190 62C166 57 143 69 139 91C153 78 177 78 190 62Z"/>
      <path d="M190 62C173 50 173 29 183 20C183 38 201 46 190 62Z"/>
      <path d="M190 62C198 37 221 33 239 44C220 45 210 63 190 62Z"/>
      <path d="M190 62C214 54 235 67 240 89C224 73 204 80 190 62Z"/>
    </g>
    <circle cx="188" cy="67" r="4.5" fill="#303A3D"/>
    <circle cx="196" cy="68" r="4" fill="#303A3D"/>

    <!-- One flat side silhouette, with no visible front face. -->
    <path d="M28 105H166C185 105 196 111 205 125L227 160C233 169 236 178 236 188V198C236 205 232 209 224 209H31C24 209 20 205 20 198V114C20 108 23 105 28 105Z" fill="url(#bm-u-body)" stroke="#303A3D" stroke-width="4"/>
    <g clip-path="url(#bm-u-vehicle-clip)">
      <path d="M20 118H148C160 118 171 121 180 127L188 139L177 135L151 127H20Z" fill="#293237"/>
      <path d="M20 130H151L174 139" stroke="#9E2A2B" stroke-width="2.5"/>
      <path d="M20 169H83L113 178H150L188 190L229 198V207L186 199L148 188H111L81 179H20Z" fill="#9E2A2B"/>
      <path d="M28 161H73L90 168" stroke="#9E2A2B" stroke-width="2.2"/>
      <path d="M20 202H234" stroke="#9BA5A8" stroke-width="2"/>
    </g>

    <!-- Roof awning and side windows. -->
    <path d="M25 103H151V109H25Z" fill="#F7F8F8" stroke="#919C9F" stroke-width="2"/>
    <path d="M37 134H77C79 134 80 136 80 138V160H34V138C34 136 35 134 37 134Z" fill="url(#bm-u-glass)" stroke="#879397" stroke-width="2.5"/>
    <path d="M40 140H73V145H40Z" fill="#6B7B83" opacity="0.55"/>
    <path d="M155 128H181C186 128 191 132 195 138L214 168H154V132C154 130 154 128 155 128Z" fill="url(#bm-u-glass)" stroke="#293238" stroke-width="3"/>
    <path d="M161 134H177C181 134 185 137 188 141L193 149L161 140Z" fill="#71828A" opacity="0.54"/>
    <path d="M151 126V171" stroke="#69767B" stroke-width="2"/>
    <path d="M214 169L226 185" stroke="#434E53" stroke-width="3"/>

    <!-- Centered side door. -->
    <path d="M100 120H125C128 120 130 122 130 126V198C130 201 128 203 125 203H100C97 203 95 201 95 198V126C95 122 97 120 100 120Z" fill="#F7F8F8" fill-opacity="0.12" stroke="#FFFFFF" stroke-width="4.5"/>
    <path d="M100 120H125C128 120 130 122 130 126V198C130 201 128 203 125 203H100C97 203 95 201 95 198V126C95 122 97 120 100 120Z" stroke="#758185" stroke-width="1.8"/>
    <path d="M104 131H121V161H104Z" fill="#20292E" stroke="#718087" stroke-width="1.8"/>
    <path d="M123 171V177" stroke="#303A3D" stroke-width="3"/>

    <!-- Side mirror and the single visible profile lamp. -->
    <path d="M190 143L194 150" stroke="#303A3D" stroke-width="3"/>
    <path d="M190 146H197C200 146 202 148 202 151V159H190Z" fill="#303A3D" stroke="#849094" stroke-width="1.5"/>
    <path d="M227 184L234 185" stroke="#F4F4DF" stroke-width="4"/>

    <!-- Identical circular wheels on one axle line. -->
    <path d="M44 209A21 21 0 0 1 86 209 M169 209A21 21 0 0 1 211 209" stroke="#FFFFFF" stroke-width="5"/>
    <circle cx="65" cy="209" r="17" fill="#1D2529" stroke="#303A3D" stroke-width="2"/>
    <circle cx="190" cy="209" r="17" fill="#1D2529" stroke="#303A3D" stroke-width="2"/>
    <circle cx="65" cy="209" r="9" fill="#3A4449" stroke="#D2D9DA" stroke-width="2"/>
    <circle cx="190" cy="209" r="9" fill="#3A4449" stroke="#D2D9DA" stroke-width="2"/>
    <path d="M65 209V201 M65 209L72.6 206.5 M65 209L69.7 215.5 M65 209L60.3 215.5 M65 209L57.4 206.5 M190 209V201 M190 209L197.6 206.5 M190 209L194.7 215.5 M190 209L185.3 215.5 M190 209L182.4 206.5" stroke="#D2D9DA" stroke-width="1.6"/>
  </g>
</svg>`,
betrieb_standby:`<svg xmlns="http://www.w3.org/2000/svg" id="betrieb-standby" viewBox="14 8 232 232" fill="none" role="img" aria-labelledby="bm-s-title bm-s-desc">
  <title id="bm-s-title">Urlaub mit dem Wohnmobil – Seitenansicht (Standby, grau)</title>
  <desc id="bm-s-desc">Weiß-silbernes Wohnmobil als exakte Seitenansicht nach rechts, mit dunkelrotem Seitenstreifen, zwei gleichen Rädern, Sonne und Palme auf transparentem Hintergrund.</desc>
  <defs>
    <linearGradient id="bm-s-body" x1="128" y1="100" x2="128" y2="212" gradientUnits="userSpaceOnUse">
      <stop stop-color="#ffffff"/>
      <stop offset="0.68" stop-color="#f5f5f5"/>
      <stop offset="1" stop-color="#d4d4d4"/>
    </linearGradient>
    <linearGradient id="bm-s-glass" x1="100" y1="124" x2="100" y2="170" gradientUnits="userSpaceOnUse">
      <stop stop-color="#444444"/>
      <stop offset="1" stop-color="#202020"/>
    </linearGradient>
    <clipPath id="bm-s-vehicle-clip">
      <path d="M28 105H166C185 105 196 111 205 125L227 160C233 169 236 178 236 188V198C236 205 232 209 224 209H31C24 209 20 205 20 198V114C20 108 23 105 28 105Z"/>
    </clipPath>
  </defs>
  <g stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#c8c8c8" stroke-width="7">
      <path d="M70 23V15 M70 107V99 M31 61H23 M117 61H109 M42 33L36 27 M98 89L104 95 M42 89L36 95 M98 33L104 27"/>
    </g>
    <circle cx="70" cy="61" r="25" fill="#c8c8c8"/>
    <path d="M203 173C215 132 213 90 189 61" stroke="#383838" stroke-width="12"/>
    <path d="M203 172C215 132 212 91 189 62" stroke="#b6b6b6" stroke-width="6"/>
    <g fill="#8e8e8e" stroke="#383838" stroke-width="3">
      <path d="M190 62C173 43 151 39 135 51C153 50 169 66 190 62Z"/>
      <path d="M190 62C166 57 143 69 139 91C153 78 177 78 190 62Z"/>
      <path d="M190 62C173 50 173 29 183 20C183 38 201 46 190 62Z"/>
      <path d="M190 62C198 37 221 33 239 44C220 45 210 63 190 62Z"/>
      <path d="M190 62C214 54 235 67 240 89C224 73 204 80 190 62Z"/>
    </g>
    <circle cx="188" cy="67" r="4.5" fill="#383838"/>
    <circle cx="196" cy="68" r="4" fill="#383838"/>

    <!-- One flat side silhouette, with no visible front face. -->
    <path d="M28 105H166C185 105 196 111 205 125L227 160C233 169 236 178 236 188V198C236 205 232 209 224 209H31C24 209 20 205 20 198V114C20 108 23 105 28 105Z" fill="url(#bm-s-body)" stroke="#383838" stroke-width="4"/>
    <g clip-path="url(#bm-s-vehicle-clip)">
      <path d="M20 118H148C160 118 171 121 180 127L188 139L177 135L151 127H20Z" fill="#303030"/>
      <path d="M20 130H151L174 139" stroke="#434343" stroke-width="2.5"/>
      <path d="M20 169H83L113 178H150L188 190L229 198V207L186 199L148 188H111L81 179H20Z" fill="#434343"/>
      <path d="M28 161H73L90 168" stroke="#434343" stroke-width="2.2"/>
      <path d="M20 202H234" stroke="#a3a3a3" stroke-width="2"/>
    </g>

    <!-- Roof awning and side windows. -->
    <path d="M25 103H151V109H25Z" fill="#f8f8f8" stroke="#9a9a9a" stroke-width="2"/>
    <path d="M37 134H77C79 134 80 136 80 138V160H34V138C34 136 35 134 37 134Z" fill="url(#bm-s-glass)" stroke="#919191" stroke-width="2.5"/>
    <path d="M40 140H73V145H40Z" fill="#787878" opacity="0.55"/>
    <path d="M155 128H181C186 128 191 132 195 138L214 168H154V132C154 130 154 128 155 128Z" fill="url(#bm-s-glass)" stroke="#313131" stroke-width="3"/>
    <path d="M161 134H177C181 134 185 137 188 141L193 149L161 140Z" fill="#7f7f7f" opacity="0.54"/>
    <path d="M151 126V171" stroke="#747474" stroke-width="2"/>
    <path d="M214 169L226 185" stroke="#4c4c4c" stroke-width="3"/>

    <!-- Centered side door. -->
    <path d="M100 120H125C128 120 130 122 130 126V198C130 201 128 203 125 203H100C97 203 95 201 95 198V126C95 122 97 120 100 120Z" fill="#f8f8f8" fill-opacity="0.12" stroke="#ffffff" stroke-width="4.5"/>
    <path d="M100 120H125C128 120 130 122 130 126V198C130 201 128 203 125 203H100C97 203 95 201 95 198V126C95 122 97 120 100 120Z" stroke="#7f7f7f" stroke-width="1.8"/>
    <path d="M104 131H121V161H104Z" fill="#272727" stroke="#7d7d7d" stroke-width="1.8"/>
    <path d="M123 171V177" stroke="#383838" stroke-width="3"/>

    <!-- Side mirror and the single visible profile lamp. -->
    <path d="M190 143L194 150" stroke="#383838" stroke-width="3"/>
    <path d="M190 146H197C200 146 202 148 202 151V159H190Z" fill="#383838" stroke="#8e8e8e" stroke-width="1.5"/>
    <path d="M227 184L234 185" stroke="#f2f2f2" stroke-width="4"/>

    <!-- Identical circular wheels on one axle line. -->
    <path d="M44 209A21 21 0 0 1 86 209 M169 209A21 21 0 0 1 211 209" stroke="#ffffff" stroke-width="5"/>
    <circle cx="65" cy="209" r="17" fill="#242424" stroke="#383838" stroke-width="2"/>
    <circle cx="190" cy="209" r="17" fill="#242424" stroke="#383838" stroke-width="2"/>
    <circle cx="65" cy="209" r="9" fill="#424242" stroke="#d8d8d8" stroke-width="2"/>
    <circle cx="190" cy="209" r="9" fill="#424242" stroke="#d8d8d8" stroke-width="2"/>
    <path d="M65 209V201 M65 209L72.6 206.5 M65 209L69.7 215.5 M65 209L60.3 215.5 M65 209L57.4 206.5 M190 209V201 M190 209L197.6 206.5 M190 209L194.7 215.5 M190 209L185.3 215.5 M190 209L182.4 206.5" stroke="#d8d8d8" stroke-width="1.6"/>
  </g>
</svg>`,
motor_dplus:`<svg xmlns="http://www.w3.org/2000/svg" id="motor-dplus-symbol" viewBox="0 0 192 192" role="img" aria-labelledby="motor-dplus-titel motor-dplus-beschreibung">
<title id="motor-dplus-titel">Motorladung D+</title>
<desc id="motor-dplus-beschreibung">Vierzylinder-Dieselmotor mit Öleinfülldeckel und Riementrieb. Ein gebogener Pfeil führt zur Starterbatterie.</desc>
<style>
#motor-dplus-symbol .motor-dplus-metall-hell{stop-color:#b8bcbd}
#motor-dplus-symbol .motor-dplus-metall-dunkel{stop-color:#8a9092}
#motor-dplus-symbol .motor-dplus-block{fill:#777e81}
#motor-dplus-symbol .motor-dplus-deckel{fill:#414649}
#motor-dplus-symbol .motor-dplus-gehaeuse{fill:#34393c}
#motor-dplus-symbol .motor-dplus-seite{fill:#24292c}
#motor-dplus-symbol #motor-dplus-pfeil{fill:#7d8b95}
#motor-dplus-symbol.aktiv .motor-dplus-metall-hell{stop-color:#b6c2c7}
#motor-dplus-symbol.aktiv .motor-dplus-metall-dunkel{stop-color:#82949e}
#motor-dplus-symbol.aktiv .motor-dplus-block{fill:#6f848f}
#motor-dplus-symbol.aktiv .motor-dplus-deckel{fill:#394952}
#motor-dplus-symbol.aktiv .motor-dplus-gehaeuse{fill:#2d3b43}
#motor-dplus-symbol.aktiv .motor-dplus-seite{fill:#1c272e}
#motor-dplus-symbol.aktiv #motor-dplus-pfeil{fill:#0061AE}
#motor-dplus-symbol.aktiv.dunkel #motor-dplus-pfeil{fill:#3FA2F2}
</style>
<defs>
<linearGradient id="motor-dplus-metall" x1="0" y1="0" x2="0" y2="1">
<stop class="motor-dplus-metall-hell" stop-color="#b8bcbd"/>
<stop offset="1" class="motor-dplus-metall-dunkel" stop-color="#8a9092"/>
</linearGradient>
<linearGradient id="motor-dplus-deckelgrau" x1="0" y1="0" x2="0" y2="1">
<stop stop-color="#aab5bb"/><stop offset="1" stop-color="#7d8b95"/>
</linearGradient>
</defs>
<g id="motor-dplus-motor" stroke="#1c272e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
<path d="M26 29 43 17H103L119 30V79L110 94 97 106H39L29 94V78H17V60H26Z" fill="#929cA1" stroke="#b9c5cb" stroke-width="6"/>
<path d="M28 43H102V92L92 105H39L29 94V77H17V60H28Z" fill="url(#motor-dplus-metall)"/>
<path class="motor-dplus-block" d="M102 43 119 30V79L102 99Z"/>
<path d="M39 88H91L92 105H39L29 94V88Z" fill="#52616a"/>
<path d="M39 94H80" fill="none" stroke="#adbac1"/>
<path d="M31 51H71M31 57H69" fill="none" stroke="#d5dfe2"/>
<path d="M38 64V80M54 64V82M70 64V80" fill="none" stroke="#63727b" stroke-width="5"/>
<path class="motor-dplus-deckel" d="M26 29 43 17H103L119 30 103 42H26Z"/>
<path d="M26 29H103L119 30 103 42H26Z" fill="#29353d"/>
<path d="M29 30H101L112 24" fill="none" stroke="#a5b3ba"/>
<path d="m57 21-5 4m18-4-5 4m18-4-5 4m18-4-5 4" fill="none" stroke="#788a95" stroke-width="3"/>
<path d="M33 24V29Q40 34 47 29V24Z" fill="#202b33"/>
<ellipse cx="40" cy="24" rx="7" ry="5" fill="#62737e"/>
<path d="M36 24H44" fill="none" stroke="#d6dfe3"/>
<path d="M75 74 94 51Q103 45 109 53 113 57 110 65L104 94Q99 105 87 104 73 102 71 89 70 81 75 74Z" fill="#202a31" stroke="#aab8c0" stroke-width="2"/>
<circle cx="102" cy="58" r="7" fill="#8d9da6"/>
<circle cx="88" cy="86" r="15" fill="#7b8d97"/>
<circle cx="88" cy="86" r="10" fill="#3b4a54"/>
<circle cx="88" cy="86" r="4" fill="#bcc8cd" stroke="none"/>
<path d="M78 78Q83 71 91 74M100 54H104" fill="none" stroke="#d3dce0"/>
</g>
<g id="motor-dplus-pfeil" fill="#7d8b95" stroke="#c1ccd2" stroke-width="2" stroke-linejoin="round">
<path d="M47 112H59V119Q59 135 73 135V126L90 141 73 156V147Q47 147 47 120Z"/>
</g>
<g id="motor-dplus-batterie" stroke="#15232c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
<path d="M97 131 107 116H169L176 127V164L165 175H97Z" fill="#34393c" stroke="#b9c5cb" stroke-width="6"/>
<path class="motor-dplus-gehaeuse" d="M97 132H164V174H97Z"/>
<path class="motor-dplus-seite" d="M164 132 176 124V164L164 174Z"/>
<path d="M98 167H164V175H95V169Z" fill="#202b33"/>
<path d="M97 123 107 115H170L176 124 165 134H94V125Z" fill="url(#motor-dplus-deckelgrau)"/>
<path d="M94 125H165L176 124 165 134H94Z" fill="#697b87"/>
<path d="M97 125H163L170 120M98 136V164M100 174H163" fill="none" stroke="#a8b8c1"/>
<path d="M119 119V111Q119 108 123 108H145Q149 108 149 111V119H143V114H125V119Z" fill="#343f46" stroke="#aebbc2"/>
<path d="M102 119V110Q107 107 112 110V119Z" fill="#b6c2c6"/>
<ellipse cx="107" cy="110" rx="5" ry="3" fill="#dde3e2"/>
<path d="M155 118V108Q161 105 167 108V118Z" fill="#9E2A2B"/>
<path d="M156 109Q161 106 166 109" fill="none" stroke="#d98c88"/>
<path d="M160 111V117M157 114H163" fill="none" stroke="#f0c7c3"/>
<path d="M107 142V160M120 142V160M133 142V160M146 142V160" fill="none" stroke="#64737b" stroke-width="2"/>
</g>
</svg>`,
garage_plug:`<svg xmlns="http://www.w3.org/2000/svg" id="garage-plug-symbol" viewBox="0 0 192 192" role="img" aria-labelledby="garage-plug-titel garage-plug-beschreibung">
<title id="garage-plug-titel">Garage 230 V (Shelly Plug M Gen3)</title>
<desc id="garage-plug-beschreibung">Schwarzer Zwischenstecker mit Schuko-Dose von vorn. Der Leuchtring um die Dose zeigt den Schaltzustand: grün = eingeschaltet, grau = aus, gestrichelt = ohne Rückmeldung.</desc>
<style>
#garage-plug-symbol .gp-korpus{fill:url(#garage-plug-korpus);stroke:#3a3f43;stroke-width:2}
#garage-plug-symbol .gp-front{fill:#26292c;stroke:#111315;stroke-width:1.5}
#garage-plug-symbol .gp-dose{fill:#0f1113;stroke:#3a3f43;stroke-width:2}
#garage-plug-symbol .gp-dose-rand{fill:none;stroke:#1a1d20;stroke-width:5}
#garage-plug-symbol .gp-loch{fill:#050607;stroke:#3a3f43;stroke-width:1.5}
#garage-plug-symbol .gp-klemme{fill:url(#garage-plug-metall);stroke:#5a6266;stroke-width:1}
#garage-plug-symbol .gp-taste{fill:#33383c;stroke:#111315;stroke-width:1.5}
#garage-plug-symbol .gp-led{fill:none;stroke:#4d5458;stroke-width:5;stroke-linecap:round}
#garage-plug-symbol .gp-led-schein{fill:none;stroke:#54A92F;stroke-width:12;opacity:0}
#garage-plug-symbol .gp-blitz{fill:#4d5458}
#garage-plug-symbol.aktiv .gp-led{stroke:#54A92F}
#garage-plug-symbol.aktiv .gp-led-schein{opacity:.28}
#garage-plug-symbol.aktiv .gp-blitz{fill:#54A92F}
#garage-plug-symbol.unbekannt .gp-led{stroke:#6c757b;stroke-dasharray:6 7}
#garage-plug-symbol.unbekannt{opacity:.55}
#garage-plug-symbol.dunkel .gp-korpus{stroke:#6b7a84}
#garage-plug-symbol.dunkel .gp-dose{stroke:#5c6a73}
#garage-plug-symbol.dunkel .gp-loch{stroke:#5c6a73}
#garage-plug-symbol.dunkel .gp-led{stroke:#5c6a73}
#garage-plug-symbol.dunkel.aktiv .gp-led{stroke:#6BC94A}
#garage-plug-symbol.dunkel.aktiv .gp-blitz{fill:#6BC94A}
</style>
<defs>
<linearGradient id="garage-plug-korpus" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#2f3336"/><stop offset=".55" stop-color="#1b1e21"/><stop offset="1" stop-color="#101214"/>
</linearGradient>
<linearGradient id="garage-plug-metall" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#c9cfd2"/><stop offset="1" stop-color="#7d868b"/>
</linearGradient>
</defs>
<g id="garage-plug-gehaeuse">
<rect class="gp-korpus" x="22" y="22" width="148" height="148" rx="30" ry="30"/>
<rect class="gp-front" x="34" y="34" width="124" height="124" rx="22" ry="22"/>
<path d="M50 40H142" fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="3" stroke-linecap="round"/>
<rect class="gp-taste" x="162" y="80" width="10" height="32" rx="4" ry="4"/>
</g>
<g id="garage-plug-dose">
<circle class="gp-led-schein" cx="96" cy="96" r="53"/>
<circle class="gp-led" cx="96" cy="96" r="53"/>
<circle class="gp-dose" cx="96" cy="96" r="42"/>
<circle class="gp-dose-rand" cx="96" cy="96" r="37"/>
<rect class="gp-klemme" x="90" y="55" width="12" height="13" rx="2" ry="2"/>
<rect class="gp-klemme" x="90" y="124" width="12" height="13" rx="2" ry="2"/>
<circle class="gp-loch" cx="78" cy="96" r="6.5"/>
<circle class="gp-loch" cx="114" cy="96" r="6.5"/>
</g>
<g id="garage-plug-blitz" aria-hidden="true">
<path class="gp-blitz" d="M99 80 89 100h7l-3 14 10-20h-7Z"/>
</g>
</svg>`
});

/* ===== src/malibu-plan-geometrie.js ===== */
/* malibu-plan-card – Geometrie (Grundriss quer und hochkant als SVG). IDs der Elemente werden von malibu-plan-card.js angesprochen.
   SPDX-License-Identifier: MIT · https://opensource.org/licenses/MIT */
window.MALIBU_PLAN_SVG_HOCH=`<svg id="Ebene_hoch" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 600 1837" data-bus="pv+bat1+bat2,mp+dc"><defs><style>/*CSS*/</style></defs><rect id="bg" y="0" width="600" height="1657" fill="#ffffff"/><g id="layer_head"><rect class="lv-tile" x="16" y="10" width="276" height="84" rx="12" ry="12"/><text class="lv-lbl" x="36" y="36" style="font-size:13px">AUFBAUBATTERIE</text><circle id="led_b_soc" class="lv-led" cx="270" cy="31" r="7" fill="#c9c9c7"/><text id="val_b_soc" class="lv-val" x="36" y="67" style="font-size:26px">–</text><text id="val_b_soc_zeit" class="lv-sub" x="277" y="67" text-anchor="end" style="font-size:14px"></text><text id="val_b_soc_sub" class="lv-sub" x="36" y="86" style="font-size:14px">–</text><rect class="lv-tile" x="308" y="10" width="276" height="84" rx="12" ry="12"/><text class="lv-lbl" x="328" y="36" style="font-size:13px">WECHSELRICHTER</text><circle id="led_b_wr" class="lv-led" cx="562" cy="31" r="7" fill="#c9c9c7"/><text id="val_b_wr" class="lv-val" x="328" y="67" style="font-size:26px">–</text><text id="val_b_wr_sub" class="lv-sub" x="328" y="86" style="font-size:14px">–</text><rect class="lv-tile" x="16" y="104" width="276" height="84" rx="12" ry="12"/><text class="lv-lbl" x="36" y="130" style="font-size:13px">VERSORGUNG</text><circle id="led_b_src" class="lv-led" cx="270" cy="125" r="7" fill="#c9c9c7"/><text id="val_b_src" class="lv-val" x="36" y="161" style="font-size:26px">–</text><text id="val_b_src_sub" class="lv-sub" x="36" y="180" style="font-size:14px">–</text><g id="kachel_start"><rect class="lv-tile" x="308" y="104" width="276" height="84" rx="12" ry="12"/><text class="lv-lbl" x="328" y="130" style="font-size:13px">STARTERBATTERIE</text><circle id="led_b_start" class="lv-led" cx="562" cy="125" r="7" fill="#c9c9c7"/><text id="val_b_start" class="lv-val" x="328" y="161" style="font-size:26px">–</text><text id="val_b_start_sub" class="lv-sub" x="328" y="180" style="font-size:14px">–</text></g></g><g id="layer_live"><svg data-part="pv1" x="165" y="196" width="270" height="150"/><text id="val_pv" class="lv-pvv" x="190" y="268" style="font-size:32px">– W</text><text id="val_pv_today" class="lv-pvv" x="410" y="316" text-anchor="end" style="font-size:20px">– kWh</text><text class="lv-pvv" x="190" y="316" style="font-size:15px;font-weight:400">heute</text><svg data-part="mppt" x="225" y="356" width="150" height="108"/><text id="val_pv_state" class="lv-sub" x="388" y="410" style="font-size:16px">–</text><svg data-part="battery1" x="40" y="528" width="240" height="166"/><svg data-part="battery2" x="320" y="528" width="240" height="166"/><svg data-part="multiplus" x="70" y="728" width="126" height="210"/><svg data-part="dc" x="450" y="738" width="80" height="80"/><text id="val_dc" class="lv-w" x="490" y="844" text-anchor="middle" style="font-size:21px">– W</text><svg data-part="ac" x="330" y="868" width="80" height="80"/><text id="val_ac" class="lv-w" x="424" y="916" text-anchor="start" style="font-size:21px">– W</text><svg data-part="cee" x="81" y="978" width="105" height="140"/><text id="val_netz" class="lv-w" x="133" y="1166" text-anchor="middle" style="font-size:21px">– W</text><text class="lv-lbl" x="432" y="1028" text-anchor="middle" style="font-size:12px">DACHLÜFTER</text><svg data-part="maxxfan" x="292" y="996" width="280" height="254"/><text id="val_mf" class="lv-sub" x="420" y="1268" text-anchor="middle" style="font-size:14px">–</text><rect class="lv-tile" x="16" y="1288" width="172" height="97" rx="13" ry="13"/><text class="lv-lbl" x="32" y="1312" style="font-size:12px">INNEN</text><circle id="led_b_innen" class="lv-led" cx="166" cy="1306" r="8" fill="#c9c9c7"/><text id="val_b_innen" class="lv-val" x="32" y="1352" style="font-size:30px">–</text><text id="val_b_innen_sub" class="lv-sub" x="32" y="1372" style="font-size:13px">–</text><rect class="lv-tile" x="198" y="1288" width="172" height="97" rx="13" ry="13"/><text class="lv-lbl" x="214" y="1312" style="font-size:12px">SCHLAFEN</text><circle id="led_b_schlaf" class="lv-led" cx="348" cy="1306" r="8" fill="#c9c9c7"/><text id="val_b_schlaf" class="lv-val" x="214" y="1352" style="font-size:30px">–</text><text id="val_b_schlaf_sub" class="lv-sub" x="214" y="1372" style="font-size:13px">–</text><rect class="lv-tile" x="380" y="1288" width="204" height="97" rx="13" ry="13"/><text class="lv-lbl" x="396" y="1312" style="font-size:12px">AUSSEN</text><circle id="led_b_aussen" class="lv-led" cx="562" cy="1306" r="8" fill="#c9c9c7"/><text id="val_b_aussen" class="lv-val" x="396" y="1352" style="font-size:30px">–</text><text id="val_b_aussen_sub" class="lv-sub" x="396" y="1372" style="font-size:13px">–</text><rect class="lv-tile" x="16" y="1578" width="568" height="84" rx="12" ry="12"/><text class="lv-lbl" x="36" y="1604" style="font-size:13px">INTERNET</text><circle id="led_b_net" class="lv-led" cx="562" cy="1599" r="7" fill="#c9c9c7"/><text id="val_b_net" class="lv-val" x="36" y="1635" style="font-size:26px">–</text><text id="val_b_net_sub" class="lv-sub" x="36" y="1654" style="font-size:14px">–</text><g id="truma_heiz_btn" role="button" tabindex="0" aria-label="Heizung bedienen" style="cursor:pointer"><title>Heizung</title><rect class="bm-rand" x="108" y="1398" width="190" height="170" rx="12" ry="12"/><svg data-part="truma_heizung" x="96" y="1398" width="208" height="170"/></g><g id="truma_ww_btn" role="button" tabindex="0" aria-label="Warmwasser bedienen" style="cursor:pointer"><title>Warmwasser</title><rect class="bm-rand" x="356" y="1396" width="122" height="176" rx="12" ry="12"/><svg data-part="truma_therme" x="340" y="1396" width="150" height="176"/></g><g id="gas_kuehl_zeile" transform="translate(0,277)"><rect class="gas-grund" x="24" y="1398" width="192" height="152" rx="12" ry="12"/><g id="gasflaschen"><defs><linearGradient id="gasMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a8a88"/><stop offset=".13" stop-color="#cdcdcb"/><stop offset=".36" stop-color="#f8f8f7"/><stop offset=".60" stop-color="#dededc"/><stop offset=".84" stop-color="#a6a6a4"/><stop offset="1" stop-color="#868684"/></linearGradient><linearGradient id="gasGloss" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#26262a" stop-opacity=".34"/><stop offset=".15" stop-color="#ffffff" stop-opacity=".05"/><stop offset=".36" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".56" stop-color="#ffffff" stop-opacity=".07"/><stop offset=".84" stop-color="#26262a" stop-opacity=".24"/><stop offset="1" stop-color="#26262a" stop-opacity=".40"/></linearGradient><linearGradient id="gasCap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d1a14"/><stop offset=".28" stop-color="#e23c31"/><stop offset=".58" stop-color="#c0261e"/><stop offset="1" stop-color="#6f1610"/></linearGradient><clipPath id="gas_clip"><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z"/></clipPath></defs><g id="gas_l_grp" transform="translate(44,1426)"><text class="gas-lbl" style="fill:#d8d8d6" x="32" y="-9" text-anchor="middle">LINKS</text><path d="M0,101h64v11c0,4-3,7-7,7H7c-4,0-7-3-7-7v-11Z" fill="url(#gasMetal)" stroke="#6f6f6d" stroke-width="1.6"/><circle cx="32" cy="114" r="2.2" fill="#55554f"/><rect x="26" y="-4" width="12" height="31" rx="3" ry="3" fill="url(#gasCap)" stroke="#5e120d" stroke-width="1"/><circle cx="29.2" cy="17" r="1.1" fill="#5e120d"/><circle cx="34.8" cy="17" r="1.1" fill="#5e120d"/><rect x="11.5" y="6" width="10" height="27" rx="4" ry="4" transform="rotate(-21 16.5 19.5)" fill="url(#gasMetal)" stroke="#75756f" stroke-width="1.3"/><rect x="42.5" y="6" width="10" height="27" rx="4" ry="4" transform="rotate(21 47.5 19.5)" fill="url(#gasMetal)" stroke="#75756f" stroke-width="1.3"/><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z" fill="url(#gasMetal)"/><rect id="gas_l_fill" clip-path="url(#gas_clip)" x="4" y="112" width="56" height="0" fill="#c9c9c7"/><rect clip-path="url(#gas_clip)" x="4" y="18" width="56" height="94" fill="url(#gasGloss)"/><path d="M5,70h54" clip-path="url(#gas_clip)" stroke="#6f6f6d" stroke-width="1.8" opacity=".45"/><path d="M5,73.4h54" clip-path="url(#gas_clip)" stroke="#ffffff" stroke-width="1.4" opacity=".5"/><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z" fill="none" stroke="#6f6f6d" stroke-width="1.8"/><path d="M6,106h52" clip-path="url(#gas_clip)" stroke="#5f5f5d" stroke-width="1.6" opacity=".45"/><text id="gas_l_val" class="gas-val" x="32" y="82" text-anchor="middle">– %</text></g><g id="gas_r_grp" transform="translate(132,1426)"><text class="gas-lbl" style="fill:#d8d8d6" x="32" y="-9" text-anchor="middle">RECHTS</text><path d="M0,101h64v11c0,4-3,7-7,7H7c-4,0-7-3-7-7v-11Z" fill="url(#gasMetal)" stroke="#6f6f6d" stroke-width="1.6"/><circle cx="32" cy="114" r="2.2" fill="#55554f"/><rect x="26" y="-4" width="12" height="31" rx="3" ry="3" fill="url(#gasCap)" stroke="#5e120d" stroke-width="1"/><circle cx="29.2" cy="17" r="1.1" fill="#5e120d"/><circle cx="34.8" cy="17" r="1.1" fill="#5e120d"/><rect x="11.5" y="6" width="10" height="27" rx="4" ry="4" transform="rotate(-21 16.5 19.5)" fill="url(#gasMetal)" stroke="#75756f" stroke-width="1.3"/><rect x="42.5" y="6" width="10" height="27" rx="4" ry="4" transform="rotate(21 47.5 19.5)" fill="url(#gasMetal)" stroke="#75756f" stroke-width="1.3"/><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z" fill="url(#gasMetal)"/><rect id="gas_r_fill" clip-path="url(#gas_clip)" x="4" y="112" width="56" height="0" fill="#c9c9c7"/><rect clip-path="url(#gas_clip)" x="4" y="18" width="56" height="94" fill="url(#gasGloss)"/><path d="M5,70h54" clip-path="url(#gas_clip)" stroke="#6f6f6d" stroke-width="1.8" opacity=".45"/><path d="M5,73.4h54" clip-path="url(#gas_clip)" stroke="#ffffff" stroke-width="1.4" opacity=".5"/><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z" fill="none" stroke="#6f6f6d" stroke-width="1.8"/><path d="M6,106h52" clip-path="url(#gas_clip)" stroke="#5f5f5d" stroke-width="1.6" opacity=".45"/><text id="gas_r_val" class="gas-val" x="32" y="82" text-anchor="middle">– %</text></g></g><g id="kuehl_grp"><rect class="kuehl-bg" x="232" y="1398" width="344" height="152" rx="12" ry="12"/><path class="kuehl-stern" transform="translate(-2,-2)" d="M380.0 1484.0L472.0 1484.0M454.5 1484.0L463.4 1494.6M454.5 1484.0L463.4 1473.4M397.5 1484.0L388.6 1473.4M397.5 1484.0L388.6 1494.6M403.0 1444.2L449.0 1523.8M440.3 1508.7L435.5 1521.7M440.3 1508.7L453.9 1511.1M411.7 1459.3L416.5 1446.3M411.7 1459.3L398.1 1456.9M449.0 1444.2L403.0 1523.8M411.7 1508.7L398.1 1511.1M411.7 1508.7L416.5 1521.7M440.3 1459.3L453.9 1456.9M440.3 1459.3L435.5 1446.3"/><text class="lv-lbl kuehl-lbl" x="250" y="1426" style="font-size:12px">KÜHLSCHRANK</text><text id="val_kuehl" class="lv-val kuehl-val" x="250" y="1494" style="font-size:36px">– °C</text></g><g transform="translate(524.25,1482) scale(1.5) translate(-505,-594)"><g id="sym_fan"><circle cx="505" cy="594" r="26" fill="#EDF1F4" stroke="#9aa0a6" stroke-width="2.5"/><g id="fan_blades" style="transform-box:fill-box;transform-origin:center"><g transform="translate(505,594)"><path d="M0 -6 C 8 -9, 14 -17, 11 -22 C 8 -27, -3 -25, -3 -8 Z" fill="#6c7c88" transform="rotate(0)"/><path d="M0 -6 C 8 -9, 14 -17, 11 -22 C 8 -27, -3 -25, -3 -8 Z" fill="#6c7c88" transform="rotate(90)"/><path d="M0 -6 C 8 -9, 14 -17, 11 -22 C 8 -27, -3 -25, -3 -8 Z" fill="#6c7c88" transform="rotate(180)"/><path d="M0 -6 C 8 -9, 14 -17, 11 -22 C 8 -27, -3 -25, -3 -8 Z" fill="#6c7c88" transform="rotate(270)"/></g></g><circle cx="505" cy="594" r="5" fill="#41505c"/></g></g></g><g id="flows"><path class="lv-track" d="M300 340 L300 369"/><path id="flow_pv" class="lv-flow" d="M300 340 L300 369"/><path class="lv-track" d="M300 446 L300 500"/><path id="flow_mppt" class="lv-flow" d="M300 446 L300 500"/><path class="lv-track" d="M300 500 L160 500 L160 543"/><path id="flow_bat1" class="lv-flow" d="M300 500 L160 500 L160 543"/><path class="lv-track" d="M300 500 L440 500 L440 543"/><path id="flow_bat2" class="lv-flow" d="M300 500 L440 500 L440 543"/><path class="lv-track" d="M300 500 L300 778"/><path id="bus_1" class="lv-flow" d="M300 500 L300 778"/><path class="lv-track" d="M300 778 L452 778"/><path id="flow_dc" class="lv-flow" d="M300 778 L452 778"/><path class="lv-track" d="M185 833 L300 833 L300 778"/><path id="flow_bat_mp" class="lv-flow" d="M185 833 L300 833 L300 778"/><path class="lv-track" d="M185 908 L332 908"/><path id="flow_ac" class="lv-flow" d="M185 908 L332 908"/><path class="lv-track" d="M133 985 L133 930"/><path id="flow_grid" class="lv-flow" d="M133 985 L133 930"/><circle class="lv-node" cx="300" cy="500" r="4.5"/><circle class="lv-node" cx="300" cy="778" r="4.5"/></g><g id="garage_btn" role="button" tabindex="0" aria-label="Garage 230 V umschalten" aria-pressed="false" style="cursor:pointer" data-state="unknown"><title>Garage 230 V</title><rect class="bm-rand" x="490" y="366" width="92" height="92" rx="15" ry="15"/><svg data-part="garage_plug" x="496" y="372" width="80" height="80"/><text id="val_garage" class="lv-w" x="536" y="478" text-anchor="middle" style="font-size:21px">–</text></g><g id="dplus_btn" role="button" tabindex="0" aria-label="Motorladung D+ umschalten" aria-pressed="false" style="cursor:pointer" data-state="off"><title>Motorladung D+</title><rect class="dp-schatten" x="41" y="380" width="92" height="92" rx="15" ry="15"/><rect class="dp-rahmen" x="41" y="377" width="92" height="92" rx="15" ry="15"/><rect class="bm-rand" x="41" y="377" width="92" height="92" rx="15" ry="15"/><svg data-part="motor_dplus" x="47" y="383" width="80" height="80"/></g><g id="betrieb_btn" role="button" tabindex="0" aria-label="Betriebsmodus umschalten" style="cursor:pointer"><title>Betriebsmodus</title><rect class="bm-rand" x="20" y="192" width="134" height="154" rx="12" ry="12"/><svg data-part="betrieb_urlaub" x="29" y="196" width="116" height="116"/><svg data-part="betrieb_standby" x="29" y="196" width="116" height="116"/><text id="val_betrieb" class="bm-lbl" x="87" y="338" text-anchor="middle" style="font-size:20px">–</text></g><g id="theme_btn" role="button" tabindex="0" aria-label="Darstellung hell oder dunkel umschalten" style="cursor:pointer"><title>Hell / Dunkel</title><circle cx="540" cy="232" r="30" fill="#000000" fill-opacity="0"/><circle class="th-hell" cx="540" cy="232" r="20"/><path class="th-dunkel" d="M554.1 217.9 A20 20 0 0 1 525.9 246.1 Z"/><path class="th-rand" d="M554.1 217.9 L525.9 246.1"/><circle class="th-rand" cx="540" cy="232" r="20"/></g></g></svg>`;
window.MALIBU_PLAN_SVG=`<svg id="Ebene_quer" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 -100 1600 770" data-bus="pv,dc,mp,bat1+bat2"><defs><style>.lv-tile{fill:#ffffff;stroke:#c9c9c7;stroke-width:1.5px} .lv-lbl{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;font-weight:700;letter-spacing:.07em;fill:#83888d} .lv-val{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;font-weight:700;fill:#2c2c2e} .lv-sub{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;fill:#7a7a7e} .lv-w{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;font-weight:700;fill:#2c2c2e} .lv-pvs{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;fill:#ffffff} .lv-pvv{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;font-weight:700;fill:#ffffff;stroke:#0a1c2a;stroke-width:4px;stroke-linejoin:round;paint-order:stroke} .lv-led{stroke:#ffffff;stroke-width:1.5px} .lv-flow{fill:none;stroke-width:3.2px;stroke-linecap:round;stroke-dasharray:6 9;stroke:#cfcfcd} .lv-track{fill:none;stroke:#dcdbd8;stroke-width:3.2px;stroke-linecap:round} .lv-node{fill:#b9bec2} .fp-run{animation:fp-move 2.6s linear infinite} .fp-rev{animation-direction:reverse} @keyframes fp-move{to{stroke-dashoffset:-75}} .fp-pulse{animation:fp-blink 2.2s ease-in-out infinite} @keyframes fp-blink{0%,100%{opacity:1}50%{opacity:.3}} .fan-spin{animation:fan-rot 1.1s linear infinite} @keyframes fan-rot{to{transform:rotate(360deg)}} @media (prefers-reduced-motion: reduce){.fp-run,.fp-pulse,.fan-spin{animation:none}} .gas-lbl{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;font-weight:700;font-size:13px;letter-spacing:.08em;fill:#5d666c} .gas-val{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;font-weight:700;font-size:20px;fill:#ffffff;stroke:#22323f;stroke-width:4px;stroke-linejoin:round;paint-order:stroke} .kuehl-bg{fill:#d6e9f8;stroke:#9cc3e4;stroke-width:1.5px} .kuehl-stern{fill:none;stroke:#ffffff;stroke-width:5px;stroke-linecap:round} .kuehl-lbl{fill:#3f6f96} .kuehl-val{fill:#123e63} .gas-grund{fill:#3f3f41} .bg-dunkel{display:none} .dunkel .bg-dunkel{display:inline} .dunkel .bg-hell{display:none} .dunkel #bg{fill:#141b20} .dunkel .lv-tile{fill:#27343d;stroke:#465761} .dunkel .lv-lbl{fill:#9fb0bb} .dunkel .lv-val{fill:#f1f4f6} .dunkel .lv-sub{fill:#b6c3cc} .dunkel .lv-w{fill:#f1f4f6;stroke:#141b20;stroke-width:3.5px;stroke-linejoin:round;paint-order:stroke} .dunkel .lv-led{stroke:#27343d} .dunkel .lv-track{stroke:#33414a} .dunkel .lv-node{fill:#71828e} .dunkel .kuehl-bg{fill:#1d4263;stroke:#3f6b82} .dunkel .kuehl-stern{stroke:#cfe3f3;opacity:.55} .dunkel .kuehl-lbl{fill:#a9cdea} .dunkel .kuehl-val{fill:#ffffff} .dunkel .gas-grund{fill:#27343d;stroke:#465761;stroke-width:1.5px} .dunkel #malibu-c-dunkel-badflaeche path{fill:#2c3942;stroke:#60707a} .dunkel #malibu-c-dunkel-klodeckel ellipse{fill:#46555e;stroke:#71828e} .dunkel .gas-lbl{fill:#d8d8d6} .th-hell{fill:#f4f6f7} .th-dunkel{fill:#1c262d} .th-rand{fill:none;stroke:#7d8b95;stroke-width:2px} .dunkel .th-rand{stroke:#8fa1ad} #theme_btn:focus-visible .th-rand{stroke:#3FA2F2;stroke-width:3.5px} #theme_btn{outline:none} .bm-rand{fill:#000000;fill-opacity:0;stroke:none} #betrieb_btn{outline:none} #betrieb_btn:focus-visible .bm-rand{stroke:#0061AE;stroke-width:3px} .dunkel #betrieb_btn:focus-visible .bm-rand{stroke:#3FA2F2} .bm-lbl{font-family:'Myriad Pro',Arial,'Liberation Sans',Helvetica,sans-serif;font-weight:700;fill:#2c2c2e} .dunkel .bm-lbl{fill:#f1f4f6} #dplus_btn{outline:none} #dplus_btn:focus-visible .bm-rand{stroke:#0061AE;stroke-width:3px} .dunkel #dplus_btn:focus-visible .bm-rand{stroke:#3FA2F2} .dp-schatten{fill:#c9c9c7} .dunkel .dp-schatten{fill:#0b1014} .dp-rahmen{fill:#ffffff;stroke:#c9c9c7;stroke-width:1.5px} .dunkel .dp-rahmen{fill:#27343d;stroke:#465761} #dplus_btn[data-state="on"] .dp-rahmen{fill:#0061AE;stroke:#0061AE} .dunkel #dplus_btn[data-state="on"] .dp-rahmen{fill:#3FA2F2;stroke:#3FA2F2} #dplus_btn[data-state="on"] #motor-dplus-symbol.aktiv #motor-dplus-pfeil{fill:#ffffff;stroke:#ffffff} #truma_heiz_btn,#truma_ww_btn{outline:none} #truma_heiz_btn:focus-visible .bm-rand,#truma_ww_btn:focus-visible .bm-rand{stroke:#0061AE;stroke-width:3px} .dunkel #truma_heiz_btn:focus-visible .bm-rand,.dunkel #truma_ww_btn:focus-visible .bm-rand{stroke:#3FA2F2} #truma_heiz_btn > svg,#truma_ww_btn > svg{pointer-events:none} #garage_btn{outline:none} #garage_btn:focus-visible .bm-rand{stroke:#0061AE;stroke-width:3px} .dunkel #garage_btn:focus-visible .bm-rand{stroke:#3FA2F2}</style></defs><rect id="bg" x="0" y="-100" width="1600" height="770" fill="#ffffff"/><g id="layer_head"><rect class="lv-tile" x="16" y="-92" width="380" height="84" rx="12" ry="12"/><text class="lv-lbl" x="36" y="-66" style="font-size:13px">AUFBAUBATTERIE</text><circle id="led_b_soc" class="lv-led" cx="374" cy="-71" r="7" fill="#c9c9c7"/><text id="val_b_soc" class="lv-val" x="36" y="-35" style="font-size:28px">–</text><text id="val_b_soc_zeit" class="lv-sub" x="381" y="-35" text-anchor="end" style="font-size:14px"></text><text id="val_b_soc_sub" class="lv-sub" x="36" y="-16" style="font-size:14px">–</text><rect class="lv-tile" x="412" y="-92" width="380" height="84" rx="12" ry="12"/><text class="lv-lbl" x="432" y="-66" style="font-size:13px">WECHSELRICHTER</text><circle id="led_b_wr" class="lv-led" cx="770" cy="-71" r="7" fill="#c9c9c7"/><text id="val_b_wr" class="lv-val" x="432" y="-35" style="font-size:28px">–</text><text id="val_b_wr_sub" class="lv-sub" x="432" y="-16" style="font-size:14px">–</text><rect class="lv-tile" x="808" y="-92" width="380" height="84" rx="12" ry="12"/><text class="lv-lbl" x="828" y="-66" style="font-size:13px">VERSORGUNG</text><circle id="led_b_src" class="lv-led" cx="1166" cy="-71" r="7" fill="#c9c9c7"/><text id="val_b_src" class="lv-val" x="828" y="-35" style="font-size:28px">–</text><text id="val_b_src_sub" class="lv-sub" x="828" y="-16" style="font-size:14px">–</text><g id="kachel_start"><rect class="lv-tile" x="1204" y="-92" width="380" height="84" rx="12" ry="12"/><text class="lv-lbl" x="1224" y="-66" style="font-size:13px">STARTERBATTERIE</text><circle id="led_b_start" class="lv-led" cx="1562" cy="-71" r="7" fill="#c9c9c7"/><text id="val_b_start" class="lv-val" x="1224" y="-35" style="font-size:28px">–</text><text id="val_b_start_sub" class="lv-sub" x="1224" y="-16" style="font-size:14px">–</text></g></g><g id="hintergrund" class="bg-hell" data-variante="b"><g id="malibu-b-klar-karosserie" ><path d="M64 45H1335C1461 45 1540 116 1540 270V330C1540 484 1461 555 1335 555H64Q36 555 36 527V73Q36 45 64 45Z" fill="#ffffff" stroke="#a0acb4" stroke-width="3" /><path d="M70 67H1333C1449 67 1518 129 1518 272V328C1518 471 1449 533 1333 533H70Q59 533 59 522V78Q59 67 70 67Z" fill="#f0f3f5" stroke="#ced6db" stroke-width="1.5" /></g><g id="malibu-b-klar-spiegel" ><path d="M1353 44 1368 22 1422 28Q1430 31 1426 40L1418 55Z" fill="#34434c" /><path d="M1353 556 1368 578 1422 572Q1430 569 1426 560L1418 545Z" fill="#34434c" /></g><g id="malibu-b-klar-fenster" ><path d="M112 53H466M98 547H459M870 53H1018" fill="none" stroke="#bed9e6" stroke-width="6" /><path d="M1374 81C1460 102 1498 171 1498 270V330C1498 429 1460 498 1374 519" fill="none" stroke="#bed9e6" stroke-width="7" /><path d="M70 88V207M70 391V510" fill="none" stroke="#bed9e6" stroke-width="5" /></g><g id="malibu-b-klar-bettunterbauten" ><rect x="79" y="80" width="469" height="178" rx="19" fill="#e3e8ec" stroke="#d2dae0" stroke-width="1.5" /><rect x="79" y="342" width="469" height="178" rx="19" fill="#e3e8ec" stroke="#d2dae0" stroke-width="1.5" /><rect x="80" y="259" width="82" height="82" rx="3" fill="#e3e8ec" stroke="#d2dae0" stroke-width="1.5" /></g><g id="malibu-b-klar-betten" ><g id="malibu-b-klar-bett-links" ><rect x="91" y="91" width="443" height="157" rx="27" fill="#ffffff" stroke="#dbe1e5" stroke-width="1.8" /><rect x="110" y="110" width="73" height="119" rx="16" fill="#ffffff" stroke="#dbe1e5" stroke-width="1.6" /><path d="M197 106V234" fill="none" stroke="#dbe1e5" stroke-width="1.4" /></g><g id="malibu-b-klar-bett-rechts" ><rect x="91" y="352" width="443" height="157" rx="27" fill="#ffffff" stroke="#dbe1e5" stroke-width="1.8" /><rect x="110" y="371" width="73" height="119" rx="16" fill="#ffffff" stroke="#dbe1e5" stroke-width="1.6" /><path d="M197 367V495" fill="none" stroke="#dbe1e5" stroke-width="1.4" /></g></g><g id="malibu-b-klar-bettstufen" ><rect x="412" y="269" width="29" height="61" rx="2" fill="#e3e8ec" stroke="#d2dae0" stroke-width="1.4" /><rect x="449" y="269" width="29" height="61" rx="2" fill="#e3e8ec" stroke="#d2dae0" stroke-width="1.4" /><rect x="486" y="269" width="29" height="61" rx="2" fill="#e3e8ec" stroke="#d2dae0" stroke-width="1.4" /></g><g id="malibu-b-klar-badflaeche" ><path d="M569 81H811V265L726 301H642L569 229Z" fill="#ffffff" stroke="#aab3b8" stroke-width="2.2" /></g><g id="malibu-b-klar-sitzbank" ><path d="M844 83H1070V139H922V243Q922 257 908 257H857Q844 257 844 243Z" fill="#e3e8ec" stroke="#d2dae0" stroke-width="1.5" /><rect x="853" y="91" width="208" height="43" rx="9" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="1.6" /><rect x="853" y="143" width="60" height="104" rx="9" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="1.6" /></g><g id="malibu-b-klar-tisch" ><path d="M897 115H1045Q1065 115 1065 137V195Q1065 214 1045 214H897Q879 214 879 195V137Q879 115 897 115Z" fill="#e6ebee" stroke="#d2dae0" stroke-width="2" /></g><g id="malibu-b-klar-kuehlschrank" ><rect x="571" y="424" width="93" height="97" rx="5" fill="#e3e8ec" stroke="#d2dae0" stroke-width="1.5" /><rect x="581" y="435" width="72" height="73" rx="4" fill="#e6ebee" stroke="#ced6db" stroke-width="1.3" /><path d="M588 443H644" fill="none" stroke="#a0acb4" stroke-width="2" /></g><g id="malibu-b-klar-kueche" ><rect x="677" y="424" width="287" height="97" rx="7" fill="#e3e8ec" stroke="#d2dae0" stroke-width="1.5" /><rect x="684" y="429" width="273" height="80" rx="7" fill="#e6ebee" stroke="#d2dae0" stroke-width="1.3" /><ellipse cx="742" cy="469" rx="39" ry="31" fill="#dde5ea" stroke="#a0acb4" stroke-width="1.6"/><circle cx="742" cy="469" r="3" fill="#a0acb4"/><path d="M771 454v-17q0-8-7-8h-6" fill="none" stroke="#a0acb4" stroke-width="3" stroke-linecap="round"/><rect x="801" y="443" width="135" height="53" rx="6" fill="#dbe3e8" stroke="#a0acb4" stroke-width="1.5" /><circle cx="823" cy="460" r="10" fill="none" stroke="#a0acb4" stroke-width="1.5"/><circle cx="826" cy="482" r="8" fill="none" stroke="#a0acb4" stroke-width="1.5"/><circle cx="898" cy="470" r="15" fill="none" stroke="#a0acb4" stroke-width="1.5"/></g><g id="malibu-b-klar-fahrersitz" data-direction="forward"><rect x="1197" y="124" width="120" height="111" rx="27" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="2" /><rect x="1182" y="114" width="35" height="130" rx="13" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="2" /><rect x="1178" y="144" width="29" height="69" rx="10" fill="#ffffff" stroke="#bbc7d1" stroke-width="1.5" /><rect x="1208" y="109" width="92" height="13" rx="6" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="1.5" /><rect x="1208" y="237" width="92" height="13" rx="6" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="1.5" /><path d="M1231 138H1287Q1300 138 1300 155V205Q1300 221 1287 221H1231" fill="none" stroke="#dbe1e5" stroke-width="1.4" /></g><g id="malibu-b-klar-beifahrersitz" data-direction="forward"><rect x="1197" y="368" width="120" height="111" rx="27" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="2" /><rect x="1182" y="358" width="35" height="130" rx="13" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="2" /><rect x="1178" y="388" width="29" height="69" rx="10" fill="#ffffff" stroke="#bbc7d1" stroke-width="1.5" /><rect x="1208" y="353" width="92" height="13" rx="6" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="1.5" /><rect x="1208" y="481" width="92" height="13" rx="6" fill="#e4eaf0" stroke="#bbc7d1" stroke-width="1.5" /><path d="M1231 382H1287Q1300 382 1300 399V449Q1300 465 1287 465H1231" fill="none" stroke="#dbe1e5" stroke-width="1.4" /></g><g id="malibu-b-klar-armaturenbrett" ><path d="M1378 106Q1459 140 1473 230V370Q1459 460 1378 494L1389 508Q1500 475 1500 332V268Q1500 125 1389 92Z" fill="#dbe3e8" /></g><g id="malibu-b-klar-lenkrad" ><circle cx="1404" cy="179" r="25" fill="none" stroke="#a0acb4" stroke-width="4"/><circle cx="1404" cy="179" r="7" fill="#dbe3e8" stroke="#a0acb4" stroke-width="2"/><path d="M1404 186v16m-6-27-16-8m28 8 15-8" fill="none" stroke="#a0acb4" stroke-width="3" /></g><g id="malibu-b-klar-fahrertuer" data-state="closed"><path d="M1129 48H1313M1129 59H1313" fill="none" stroke="#a0acb4" stroke-width="1.5" /><path d="M1131 48v11M1311 48v11M1147 62h25" fill="none" stroke="#a0acb4" stroke-width="2.5" /></g><g id="malibu-b-klar-aufbautuer" data-state="closed"><path d="M987 542H1114M987 552H1114" fill="none" stroke="#a0acb4" stroke-width="1.5" /><path d="M988 542v10M1113 542v10M1080 537h23" fill="none" stroke="#a0acb4" stroke-width="2.5" /></g></g><g id="hintergrund_dunkel" class="bg-dunkel" data-variante="c"><g id="malibu-c-dunkel-karosserie" ><path d="M64 45H1335C1461 45 1540 116 1540 270V330C1540 484 1461 555 1335 555H64Q36 555 36 527V73Q36 45 64 45Z" fill="#46555e" stroke="#71828e" stroke-width="3" /><path d="M70 67H1333C1449 67 1518 129 1518 272V328C1518 471 1449 533 1333 533H70Q59 533 59 522V78Q59 67 70 67Z" fill="#202c34" stroke="#465761" stroke-width="1.5" /></g><g id="malibu-c-dunkel-spiegel" ><path d="M1353 44 1368 22 1422 28Q1430 31 1426 40L1418 55Z" fill="#34434c" /><path d="M1353 556 1368 578 1422 572Q1430 569 1426 560L1418 545Z" fill="#34434c" /></g><g id="malibu-c-dunkel-fenster" ><path d="M112 53H466M98 547H459M870 53H1018" fill="none" stroke="#3f6b82" stroke-width="6" /><path d="M1374 81C1460 102 1498 171 1498 270V330C1498 429 1460 498 1374 519" fill="none" stroke="#3f6b82" stroke-width="7" /><path d="M70 88V207M70 391V510" fill="none" stroke="#3f6b82" stroke-width="5" /></g><g id="malibu-c-dunkel-bettunterbauten" ><rect x="79" y="80" width="469" height="178" rx="19" fill="#35434c" stroke="#43535e" stroke-width="1.5" /><rect x="79" y="342" width="469" height="178" rx="19" fill="#35434c" stroke="#43535e" stroke-width="1.5" /><rect x="80" y="259" width="82" height="82" rx="3" fill="#35434c" stroke="#43535e" stroke-width="1.5" /></g><g id="malibu-c-dunkel-betten" ><g id="malibu-c-dunkel-bett-links" ><rect x="91" y="91" width="443" height="157" rx="27" fill="#4a5861" stroke="#60707a" stroke-width="1.8" /><rect x="110" y="110" width="73" height="119" rx="16" fill="#4a5861" stroke="#60707a" stroke-width="1.6" /><path d="M197 106V234" fill="none" stroke="#60707a" stroke-width="1.4" /></g><g id="malibu-c-dunkel-bett-rechts" ><rect x="91" y="352" width="443" height="157" rx="27" fill="#4a5861" stroke="#60707a" stroke-width="1.8" /><rect x="110" y="371" width="73" height="119" rx="16" fill="#4a5861" stroke="#60707a" stroke-width="1.6" /><path d="M197 367V495" fill="none" stroke="#60707a" stroke-width="1.4" /></g></g><g id="malibu-c-dunkel-bettstufen" ><rect x="412" y="269" width="29" height="61" rx="2" fill="#35434c" stroke="#43535e" stroke-width="1.4" /><rect x="449" y="269" width="29" height="61" rx="2" fill="#35434c" stroke="#43535e" stroke-width="1.4" /><rect x="486" y="269" width="29" height="61" rx="2" fill="#35434c" stroke="#43535e" stroke-width="1.4" /></g><g id="malibu-c-dunkel-badflaeche" ><path d="M569 81H811V265L726 301H642L569 229Z" fill="#ffffff" stroke="#aab3b8" stroke-width="2.2" /></g><g id="malibu-c-dunkel-sitzbank" ><path d="M844 83H1070V139H922V243Q922 257 908 257H857Q844 257 844 243Z" fill="#35434c" stroke="#43535e" stroke-width="1.5" /><rect x="853" y="91" width="208" height="43" rx="9" fill="#52616c" stroke="#758590" stroke-width="1.6" /><rect x="853" y="143" width="60" height="104" rx="9" fill="#52616c" stroke="#758590" stroke-width="1.6" /></g><g id="malibu-c-dunkel-tisch" ><path d="M897 115H1045Q1065 115 1065 137V195Q1065 214 1045 214H897Q879 214 879 195V137Q879 115 897 115Z" fill="#42525d" stroke="#43535e" stroke-width="2" /></g><g id="malibu-c-dunkel-kuehlschrank" ><rect x="571" y="424" width="93" height="97" rx="5" fill="#35434c" stroke="#43535e" stroke-width="1.5" /><rect x="581" y="435" width="72" height="73" rx="4" fill="#42525d" stroke="#465761" stroke-width="1.3" /><path d="M588 443H644" fill="none" stroke="#71828e" stroke-width="2" /></g><g id="malibu-c-dunkel-kueche" ><rect x="677" y="424" width="287" height="97" rx="7" fill="#35434c" stroke="#43535e" stroke-width="1.5" /><rect x="684" y="429" width="273" height="80" rx="7" fill="#42525d" stroke="#43535e" stroke-width="1.3" /><ellipse cx="742" cy="469" rx="39" ry="31" fill="#34434d" stroke="#71828e" stroke-width="1.6"/><circle cx="742" cy="469" r="3" fill="#71828e"/><path d="M771 454v-17q0-8-7-8h-6" fill="none" stroke="#71828e" stroke-width="3" stroke-linecap="round"/><rect x="801" y="443" width="135" height="53" rx="6" fill="#344550" stroke="#71828e" stroke-width="1.5" /><circle cx="823" cy="460" r="10" fill="none" stroke="#71828e" stroke-width="1.5"/><circle cx="826" cy="482" r="8" fill="none" stroke="#71828e" stroke-width="1.5"/><circle cx="898" cy="470" r="15" fill="none" stroke="#71828e" stroke-width="1.5"/></g><g id="malibu-c-dunkel-fahrersitz" data-direction="forward"><rect x="1197" y="124" width="120" height="111" rx="27" fill="#52616c" stroke="#758590" stroke-width="2" /><rect x="1182" y="114" width="35" height="130" rx="13" fill="#52616c" stroke="#758590" stroke-width="2" /><rect x="1178" y="144" width="29" height="69" rx="10" fill="#4a5861" stroke="#758590" stroke-width="1.5" /><rect x="1208" y="109" width="92" height="13" rx="6" fill="#52616c" stroke="#758590" stroke-width="1.5" /><rect x="1208" y="237" width="92" height="13" rx="6" fill="#52616c" stroke="#758590" stroke-width="1.5" /><path d="M1231 138H1287Q1300 138 1300 155V205Q1300 221 1287 221H1231" fill="none" stroke="#60707a" stroke-width="1.4" /></g><g id="malibu-c-dunkel-beifahrersitz" data-direction="forward"><rect x="1197" y="368" width="120" height="111" rx="27" fill="#52616c" stroke="#758590" stroke-width="2" /><rect x="1182" y="358" width="35" height="130" rx="13" fill="#52616c" stroke="#758590" stroke-width="2" /><rect x="1178" y="388" width="29" height="69" rx="10" fill="#4a5861" stroke="#758590" stroke-width="1.5" /><rect x="1208" y="353" width="92" height="13" rx="6" fill="#52616c" stroke="#758590" stroke-width="1.5" /><rect x="1208" y="481" width="92" height="13" rx="6" fill="#52616c" stroke="#758590" stroke-width="1.5" /><path d="M1231 382H1287Q1300 382 1300 399V449Q1300 465 1287 465H1231" fill="none" stroke="#60707a" stroke-width="1.4" /></g><g id="malibu-c-dunkel-armaturenbrett" ><path d="M1378 106Q1459 140 1473 230V370Q1459 460 1378 494L1389 508Q1500 475 1500 332V268Q1500 125 1389 92Z" fill="#344550" /></g><g id="malibu-c-dunkel-lenkrad" ><circle cx="1404" cy="179" r="25" fill="none" stroke="#71828e" stroke-width="4"/><circle cx="1404" cy="179" r="7" fill="#344550" stroke="#71828e" stroke-width="2"/><path d="M1404 186v16m-6-27-16-8m28 8 15-8" fill="none" stroke="#71828e" stroke-width="3" /></g><g id="malibu-c-dunkel-fahrertuer" data-state="closed"><path d="M1129 48H1313M1129 59H1313" fill="none" stroke="#71828e" stroke-width="1.5" /><path d="M1131 48v11M1311 48v11M1147 62h25" fill="none" stroke="#71828e" stroke-width="2.5" /></g><g id="malibu-c-dunkel-aufbautuer" data-state="closed"><path d="M987 542H1114M987 552H1114" fill="none" stroke="#71828e" stroke-width="1.5" /><path d="M988 542v10M1113 542v10M1080 537h23" fill="none" stroke="#71828e" stroke-width="2.5" /></g></g><g id="layer_live"><svg data-part="pv1" x="105" y="95" width="270" height="150"/><svg data-part="pv2" x="105" y="356" width="270" height="150"/><text id="val_pv" class="lv-pvv" x="128" y="172" style="font-size:34px">– W</text><text id="val_pv_state" class="lv-pvv" x="128" y="204" style="font-size:17px;font-weight:400">–</text><text id="val_pv_today" class="lv-pvv" x="128" y="440" style="font-size:27px">– kWh</text><text class="lv-pvv" x="128" y="466" style="font-size:15px;font-weight:400">heute</text><rect class="lv-tile" x="166" y="260" width="130" height="80" rx="11" ry="11"/><text class="lv-lbl" x="180" y="281" style="font-size:11px">SCHLAFEN</text><circle id="led_b_schlaf" class="lv-led" cx="278" cy="276" r="7" fill="#c9c9c7"/><text id="val_b_schlaf" class="lv-val" x="180" y="313" style="font-size:27px">–</text><text id="val_b_schlaf_sub" class="lv-sub" x="180" y="331" style="font-size:12.5px">–</text><g transform="translate(-42.5,0)"><rect class="lv-tile" x="1205" y="262" width="170" height="80" rx="11" ry="11"/><text class="lv-lbl" x="1219" y="283" style="font-size:11px">INNEN</text><circle id="led_b_innen" class="lv-led" cx="1357" cy="278" r="7" fill="#c9c9c7"/><text id="val_b_innen" class="lv-val" x="1219" y="315" style="font-size:27px">–</text><text id="val_b_innen_sub" class="lv-sub" x="1219" y="333" style="font-size:12.5px">–</text></g><rect class="lv-tile" x="60" y="575" width="200" height="80" rx="11" ry="11"/><text class="lv-lbl" x="74" y="596" style="font-size:11px">AUSSEN</text><circle id="led_b_aussen" class="lv-led" cx="242" cy="591" r="7" fill="#c9c9c7"/><text id="val_b_aussen" class="lv-val" x="74" y="628" style="font-size:27px">–</text><text id="val_b_aussen_sub" class="lv-sub" x="74" y="646" style="font-size:12.5px">–</text><rect class="lv-tile" x="272" y="575" width="260" height="80" rx="11" ry="11"/><text class="lv-lbl" x="286" y="596" style="font-size:11px">INTERNET</text><circle id="led_b_net" class="lv-led" cx="514" cy="591" r="7" fill="#c9c9c7"/><text id="val_b_net" class="lv-val" x="286" y="628" style="font-size:27px">–</text><text id="val_b_net_sub" class="lv-sub" x="286" y="646" style="font-size:12.5px">–</text><rect class="lv-tile" x="574" y="427" width="87" height="42" rx="7" ry="7"/><text class="lv-lbl" x="580" y="441" style="font-size:8.5px">KÜHLSCHRANK</text><text id="val_kuehl" class="lv-val" x="580" y="462" style="font-size:17px">– °C</text><g transform="translate(617,496) scale(0.82) translate(-505,-594)"><g id="sym_fan"><circle cx="505" cy="594" r="26" fill="#EDF1F4" stroke="#9aa0a6" stroke-width="2.5"/><g id="fan_blades" style="transform-box:fill-box;transform-origin:center"><g transform="translate(505,594)"><path d="M0 -6 C 8 -9, 14 -17, 11 -22 C 8 -27, -3 -25, -3 -8 Z" fill="#6c7c88" transform="rotate(0)"/><path d="M0 -6 C 8 -9, 14 -17, 11 -22 C 8 -27, -3 -25, -3 -8 Z" fill="#6c7c88" transform="rotate(90)"/><path d="M0 -6 C 8 -9, 14 -17, 11 -22 C 8 -27, -3 -25, -3 -8 Z" fill="#6c7c88" transform="rotate(180)"/><path d="M0 -6 C 8 -9, 14 -17, 11 -22 C 8 -27, -3 -25, -3 -8 Z" fill="#6c7c88" transform="rotate(270)"/></g></g><circle cx="505" cy="594" r="5" fill="#41505c"/></g></g><g id="gasflaschen"><defs><linearGradient id="gasMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a8a88"/><stop offset=".13" stop-color="#cdcdcb"/><stop offset=".36" stop-color="#f8f8f7"/><stop offset=".60" stop-color="#dededc"/><stop offset=".84" stop-color="#a6a6a4"/><stop offset="1" stop-color="#868684"/></linearGradient><linearGradient id="gasGloss" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#26262a" stop-opacity=".34"/><stop offset=".15" stop-color="#ffffff" stop-opacity=".05"/><stop offset=".36" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".56" stop-color="#ffffff" stop-opacity=".07"/><stop offset=".84" stop-color="#26262a" stop-opacity=".24"/><stop offset="1" stop-color="#26262a" stop-opacity=".40"/></linearGradient><linearGradient id="gasCap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d1a14"/><stop offset=".28" stop-color="#e23c31"/><stop offset=".58" stop-color="#c0261e"/><stop offset="1" stop-color="#6f1610"/></linearGradient><clipPath id="gas_clip"><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z"/></clipPath></defs><g id="gas_l_grp" transform="translate(575,106)"><text class="gas-lbl" x="32" y="-9" text-anchor="middle">LINKS</text><path d="M0,101h64v11c0,4-3,7-7,7H7c-4,0-7-3-7-7v-11Z" fill="url(#gasMetal)" stroke="#6f6f6d" stroke-width="1.6"/><circle cx="32" cy="114" r="2.2" fill="#55554f"/><rect x="26" y="-4" width="12" height="31" rx="3" ry="3" fill="url(#gasCap)" stroke="#5e120d" stroke-width="1"/><circle cx="29.2" cy="17" r="1.1" fill="#5e120d"/><circle cx="34.8" cy="17" r="1.1" fill="#5e120d"/><rect x="11.5" y="6" width="10" height="27" rx="4" ry="4" transform="rotate(-21 16.5 19.5)" fill="url(#gasMetal)" stroke="#75756f" stroke-width="1.3"/><rect x="42.5" y="6" width="10" height="27" rx="4" ry="4" transform="rotate(21 47.5 19.5)" fill="url(#gasMetal)" stroke="#75756f" stroke-width="1.3"/><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z" fill="url(#gasMetal)"/><rect id="gas_l_fill" clip-path="url(#gas_clip)" x="4" y="112" width="56" height="0" fill="#c9c9c7"/><rect clip-path="url(#gas_clip)" x="4" y="18" width="56" height="94" fill="url(#gasGloss)"/><path d="M5,70h54" clip-path="url(#gas_clip)" stroke="#6f6f6d" stroke-width="1.8" opacity=".45"/><path d="M5,73.4h54" clip-path="url(#gas_clip)" stroke="#ffffff" stroke-width="1.4" opacity=".5"/><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z" fill="none" stroke="#6f6f6d" stroke-width="1.8"/><path d="M6,106h52" clip-path="url(#gas_clip)" stroke="#5f5f5d" stroke-width="1.6" opacity=".45"/><text id="gas_l_val" class="gas-val" x="32" y="82" text-anchor="middle">– %</text></g><g id="gas_r_grp" transform="translate(652,122)"><text class="gas-lbl" x="32" y="-9" text-anchor="middle">RECHTS</text><path d="M0,101h64v11c0,4-3,7-7,7H7c-4,0-7-3-7-7v-11Z" fill="url(#gasMetal)" stroke="#6f6f6d" stroke-width="1.6"/><circle cx="32" cy="114" r="2.2" fill="#55554f"/><rect x="26" y="-4" width="12" height="31" rx="3" ry="3" fill="url(#gasCap)" stroke="#5e120d" stroke-width="1"/><circle cx="29.2" cy="17" r="1.1" fill="#5e120d"/><circle cx="34.8" cy="17" r="1.1" fill="#5e120d"/><rect x="11.5" y="6" width="10" height="27" rx="4" ry="4" transform="rotate(-21 16.5 19.5)" fill="url(#gasMetal)" stroke="#75756f" stroke-width="1.3"/><rect x="42.5" y="6" width="10" height="27" rx="4" ry="4" transform="rotate(21 47.5 19.5)" fill="url(#gasMetal)" stroke="#75756f" stroke-width="1.3"/><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z" fill="url(#gasMetal)"/><rect id="gas_r_fill" clip-path="url(#gas_clip)" x="4" y="112" width="56" height="0" fill="#c9c9c7"/><rect clip-path="url(#gas_clip)" x="4" y="18" width="56" height="94" fill="url(#gasGloss)"/><path d="M5,70h54" clip-path="url(#gas_clip)" stroke="#6f6f6d" stroke-width="1.8" opacity=".45"/><path d="M5,73.4h54" clip-path="url(#gas_clip)" stroke="#ffffff" stroke-width="1.4" opacity=".5"/><path d="M4,44c0-16,11-26,28-26s28,10,28,26v60c0,5-4,8-9,8H13c-5,0-9-3-9-8V44Z" fill="none" stroke="#6f6f6d" stroke-width="1.8"/><path d="M6,106h52" clip-path="url(#gas_clip)" stroke="#5f5f5d" stroke-width="1.6" opacity=".45"/><text id="gas_r_val" class="gas-val" x="32" y="82" text-anchor="middle">– %</text></g></g><svg data-part="maxxfan" x="612" y="222" width="205" height="186"/><svg data-part="mppt" x="300" y="261" width="110" height="79"/><svg data-part="dc" x="880" y="340" width="44" height="44"/><svg data-part="multiplus" x="1070" y="418" width="66" height="110"/><svg data-part="ac" x="1000" y="450" width="44" height="44"/><svg data-part="battery1" x="1192" y="135" width="130" height="90"/><svg data-part="battery2" x="1192" y="379" width="130" height="90"/><svg data-part="cee" x="1070" y="560" width="66" height="88"/><text id="val_netz" class="lv-w" x="1150" y="612" text-anchor="start" style="font-size:22px">– W</text><text id="val_dc" class="lv-w" x="902" y="330" text-anchor="middle" style="font-size:22px">– W</text><text id="val_ac" class="lv-w" x="1022" y="517" text-anchor="middle" style="font-size:22px">– W</text><g id="flows"><path class="lv-track" d="M240 243 L240 252 L355 252 L355 271"/><path id="flow_pv" class="lv-flow" d="M240 243 L240 252 L355 252 L355 271"/><path class="lv-track" d="M240 358 L240 349 L355 349 L355 327"/><path id="flow_pv2" class="lv-flow" d="M240 358 L240 349 L355 349 L355 327"/><path class="lv-track" d="M401 300 L558 300 L558 413"/><path id="flow_mppt" class="lv-flow" d="M401 300 L558 300 L558 413"/><path class="lv-track" d="M558 413 L902 413"/><path id="bus_1" class="lv-flow" d="M558 413 L902 413"/><path class="lv-track" d="M902 413 L902 384"/><path id="flow_dc" class="lv-flow" d="M902 413 L902 384"/><path class="lv-track" d="M902 413 L1103 413"/><path id="bus_2" class="lv-flow" d="M902 413 L1103 413"/><path class="lv-track" d="M1103 420 L1103 413"/><path id="flow_bat_mp" class="lv-flow" d="M1103 420 L1103 413"/><path class="lv-track" d="M1103 413 L1150 413"/><path id="bus_3" class="lv-flow" d="M1103 413 L1150 413"/><path class="lv-track" d="M1150 413 L1150 180 L1200 180"/><path id="flow_bat1" class="lv-flow" d="M1150 413 L1150 180 L1200 180"/><path class="lv-track" d="M1150 413 L1150 434 L1200 434"/><path id="flow_bat2" class="lv-flow" d="M1150 413 L1150 434 L1200 434"/><path class="lv-track" d="M1076 472 L1043 472"/><path id="flow_ac" class="lv-flow" d="M1076 472 L1043 472"/><path class="lv-track" d="M1103 564 L1103 523"/><path id="flow_grid" class="lv-flow" d="M1103 564 L1103 523"/><circle class="lv-node" cx="558" cy="413" r="4.5"/><circle class="lv-node" cx="902" cy="413" r="4.5"/><circle class="lv-node" cx="1103" cy="413" r="4.5"/><circle class="lv-node" cx="1150" cy="413" r="4.5"/></g><g id="garage_btn" role="button" tabindex="0" aria-label="Garage 230 V umschalten" aria-pressed="false" style="cursor:pointer" data-state="unknown"><title>Garage 230 V</title><rect class="bm-rand" x="430" y="382" width="84" height="100" rx="15" ry="15"/><text class="lv-lbl" x="472" y="405" text-anchor="middle" style="font-size:12px">GARAGE</text><svg data-part="garage_plug" x="436" y="404" width="72" height="72"/><text id="val_garage" class="lv-w" x="472" y="489" text-anchor="middle" style="font-size:20px">–</text></g><g id="dplus_btn" role="button" tabindex="0" aria-label="Motorladung D+ umschalten" aria-pressed="false" style="cursor:pointer" data-state="off"><title>Motorladung D+</title><rect class="dp-schatten" x="1356.75" y="259" width="92" height="92" rx="15" ry="15"/><rect class="dp-rahmen" x="1356.75" y="256" width="92" height="92" rx="15" ry="15"/><rect class="bm-rand" x="1356.75" y="256" width="92" height="92" rx="15" ry="15"/><svg data-part="motor_dplus" x="1362.75" y="262" width="80" height="80"/></g><g id="betrieb_btn" role="button" tabindex="0" aria-label="Betriebsmodus umschalten" style="cursor:pointer"><title>Betriebsmodus</title><rect class="bm-rand" x="1502" y="484" width="92" height="110" rx="12" ry="12"/><svg data-part="betrieb_urlaub" x="1511" y="488" width="74" height="74"/><svg data-part="betrieb_standby" x="1511" y="488" width="74" height="74"/><text id="val_betrieb" class="bm-lbl" x="1548" y="586" text-anchor="middle" style="font-size:19px">–</text></g><g id="theme_btn" role="button" tabindex="0" aria-label="Darstellung hell oder dunkel umschalten" style="cursor:pointer"><title>Hell / Dunkel</title><circle cx="1548" cy="58" r="32" fill="#000000" fill-opacity="0"/><circle class="th-hell" cx="1548" cy="58" r="22"/><path class="th-dunkel" d="M1563.6 42.4 A22 22 0 0 1 1532.4 73.6 Z"/><path class="th-rand" d="M1563.6 42.4 L1532.4 73.6"/><circle class="th-rand" cx="1548" cy="58" r="22"/></g></g><g id="truma_heiz_btn" role="button" tabindex="0" aria-label="Heizung bedienen" style="cursor:pointer"><title>Heizung</title><rect class="bm-rand" x="957" y="262" width="162" height="143" rx="12" ry="12"/><svg data-part="truma_heizung" x="944" y="260" width="185" height="151.4"/></g><g id="truma_ww_btn" role="button" tabindex="0" aria-label="Warmwasser bedienen" style="cursor:pointer"><title>Warmwasser</title><rect class="bm-rand" x="720" y="118" width="86" height="114" rx="10" ry="10"/><svg data-part="truma_therme" x="707" y="114" width="106" height="125"/></g></svg>`;

/* ===== src/malibu-truma.js ===== */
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

/* ===== src/malibu-plan-card.js ===== */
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
