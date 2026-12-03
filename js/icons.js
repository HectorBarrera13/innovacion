/* ============================================================
   Raíz Fresca · Íconos SVG de línea fina (estilo Lucide)
   Uso: icon("droplet") o icon("droplet", 22)
   Heredan el color del contenedor vía currentColor.
   ============================================================ */

const RF_ICONS = {
  /* navegación */
  layers:   `<path d="m12 2.8 8.4 4.2-8.4 4.2-8.4-4.2Z"/><path d="m3.6 12 8.4 4.2 8.4-4.2"/><path d="m3.6 16.4 8.4 4.2 8.4-4.2"/>`,
  table:    `<path d="M3 9h18"/><path d="M4 9v10M20 9v10"/><path d="M3 9 5 4h14l2 5"/><path d="M8 19v-5h8v5"/>`,
  minus:    `<path d="M5 12h14"/>`,
  plus:     `<path d="M12 5v14M5 12h14"/>`,
  x:        `<path d="m6 6 12 12M18 6 6 18"/>`,
  info:     `<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.6v.6"/>`,
  "check-circle": `<circle cx="12" cy="12" r="9"/><path d="m8.2 12.2 2.6 2.6 5-5.4"/>`,
  "alert-triangle": `<path d="M12 3.4 21 19H3Z"/><path d="M12 9.6v4.2"/><path d="M12 16.6v.5"/>`,
  "chevron-left": `<path d="m14.5 5.5-6 6.5 6 6.5"/>`,
  "chevron-right": `<path d="m9.5 5.5 6 6.5-6 6.5"/>`,
  "wifi-off": `<path d="M3 3l18 18"/><path d="M8.6 15.4a5 5 0 0 1 6.8 0"/><path d="M5 12a10 10 0 0 1 3.4-2.3"/><path d="M12 8.6c2.6 0 5 .9 6.9 2.4"/><circle cx="12" cy="19" r="1"/>`,
  "map-pin":  `<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/>`,

  sun:      `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,
  sprout:   `<path d="M7 20h10"/><path d="M12 20v-9"/><path d="M12 11C12 6.5 8.5 4.5 4.5 4.5c0 4.5 3.5 6.5 7.5 6.5Z"/><path d="M12 9.5C12 6 14.5 4 18.5 4c0 3.5-2.5 5.5-6.5 5.5Z"/>`,
  stethoscope: `<path d="M5 2v5a5 5 0 0 0 10 0V2"/><path d="M5 2h2M13 2h2"/><path d="M10 17v-5"/><path d="M10 17a5 5 0 0 0 10 0v-3"/><circle cx="20" cy="11" r="2"/>`,
  globe:    `<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a15 15 0 0 1 4 9.5 15 15 0 0 1-4 9.5 15 15 0 0 1-4-9.5 15 15 0 0 1 4-9.5Z"/>`,
  user:     `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
  home:     `<path d="m3 10.5 9-7 9 7"/><path d="M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"/><path d="M10 21v-6h4v6"/>`,
  window:   `<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18M4 12h16"/>`,
  tree:     `<path d="M12 22v-5"/><path d="M12 17a6 6 0 0 0 4.5-10A6.5 6.5 0 0 0 12 2a6.5 6.5 0 0 0-4.5 5A6 6 0 0 0 12 17Z"/>`,
  building: `<rect x="5" y="2.5" width="14" height="19" rx="1"/><path d="M9 6.5h2M13 6.5h2M9 10.5h2M13 10.5h2M9 14.5h2M13 14.5h2"/><path d="M10 21.5v-3h4v3"/>`,
  map:      `<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2Z"/><path d="M9 4v14M15 6v14"/>`,
  "map-pin":`<path d="M20 10.5c0 5.5-8 11.5-8 11.5S4 16 4 10.5a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10.5" r="3"/>`,

  /* acciones / contenido */
  droplet:  `<path d="M12 2.7c3.5 4 6.5 7 6.5 11.1a6.5 6.5 0 1 1-13 0C5.5 9.7 8.5 6.7 12 2.7Z"/>`,
  flask:    `<path d="M10 2.5v6L4.7 17.8a2 2 0 0 0 1.7 3h11.2a2 2 0 0 0 1.7-3L14 8.5v-6"/><path d="M8.5 2.5h7"/><path d="M7 14h10"/>`,
  umbrella: `<path d="M12 12v6.5a2.2 2.2 0 0 0 4.4 0"/><path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5h-19A9.5 9.5 0 0 1 12 2.5Z"/>`,
  search:   `<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>`,
  camera:   `<path d="M14.5 3.5h-5L8.1 6H3.5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h17a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-4.6Z"/><circle cx="12" cy="13" r="3.6"/>`,
  calendar: `<rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18"/>`,
  clipboard:`<rect width="8" height="4" x="8" y="2.5" rx="1"/><path d="M16 4.5h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h2"/>`,
  compass:  `<circle cx="12" cy="12" r="10"/><path d="m16.4 7.6-2.2 6.6-6.6 2.2 2.2-6.6Z"/>`,
  clock:    `<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2"/>`,
  wallet:   `<path d="M19 7V5.5a1.5 1.5 0 0 0-1.5-1.5H5A2 2 0 0 0 3 6v12a2 2 0 0 0 2 2h14a1.5 1.5 0 0 0 1.5-1.5V8.5A1.5 1.5 0 0 0 19 7Z"/><path d="M3 7h16"/><path d="M16 12.5h.01"/>`,
  book:     `<path d="M12 6.5C10.5 5 8.5 4.5 4 4.5v13c4.5 0 6.5.5 8 2 1.5-1.5 3.5-2 8-2v-13c-4.5 0-6.5.5-8 2Z"/><path d="M12 6.5v13"/>`,
  basket:   `<path d="M5 11h14l-1.4 8.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8Z"/><path d="m8 11 3-7M16 11l-3-7"/><path d="M6.5 7h11"/>`,
  truck:    `<path d="M3 5.5h11v11H3z"/><path d="M14 9h4l3.5 3.5v4H14z"/><circle cx="7.5" cy="18.5" r="2"/><circle cx="17.5" cy="18.5" r="2"/>`,
  share:    `<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>`,
  "chevron-left": `<path d="m15 5-7 7 7 7"/>`,
  "chevron-right": `<path d="m9 5 7 7-7 7"/>`,
  arrow:    `<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>`,
  recycle:  `<path d="M7 19H4.8a2 2 0 0 1-1.7-3l1.4-2.3"/><path d="m9.5 4.5 1.4 2.4"/><path d="M14.6 19h4.9a2 2 0 0 0 1.7-3l-1.4-2.3"/><path d="M12.8 19l2.6-4.5"/><path d="M19 8.5l-1.7-2.8a2 2 0 0 0-3.5 0L12.3 8.7"/><path d="m6.6 12.2-2.6.1 1.3-2.3"/><path d="m8.7 8.6 1.8-3.1 1.9 3.2"/>`,
  shield:   `<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m8.8 11.7 2.2 2.2 4.2-4.2"/>`,
  pin:      `<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" fill="none"/><circle cx="12" cy="10" r="2.5"/>`,
  leaf:     `<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12.6 12 13 7"/>`,
  root:     `<path d="M12 3v7"/><path d="M12 10c-2.5 0-3.5 2-4 4.5S6.5 20 5 21"/><path d="M12 10c2.5 0 3.5 2 4 4.5s1.5 5.5 3 6.5"/><path d="M12 10c-.8 2.5-.5 4.5 0 6.5s1 3.5 .5 6"/>`,
  stem:     `<path d="M12 21V6"/><path d="M12 10c0-3 2-5 5.5-5.5C17.5 8 15.5 10 12 10Z"/><path d="M12 14c0-2.5-1.8-4.2-4.8-4.6C7.2 13 9 14.6 12 14Z"/>`,
  "wifi-off": `<path d="m3 3 18 18"/><path d="M9.5 16.5a3.5 3.5 0 0 1 5 0"/><path d="M6.5 13.2a8 8 0 0 1 3.2-1.9"/><path d="M17.6 13.3a8 8 0 0 0-2.4-1.7"/><path d="M3.5 9.7a13 13 0 0 1 4-2.4"/><path d="M12 4c3.2 0 6.2 1.1 8.6 2.9"/><path d="M10.5 20a1.5 1.5 0 0 1 3 0"/>`,
  sparkle:  `<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 16.5 19.7 18.3 21.5 19l-1.8.7L19 21.5l-.7-1.8L16.5 19l1.8-.7Z"/>`,
  sparkles: `<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M18 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z"/><path d="m6 15 .7 1.5L8.2 17l-1.5.7L6 19.2l-.7-1.5L3.8 17l1.5-.5Z"/>`,
  refresh:  `<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>`,
  "trending-up": `<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>`,
  ruler:    `<path d="M21.3 8.7 15.3 2.7a1 1 0 0 0-1.4 0L2.7 13.9a1 1 0 0 0 0 1.4l6 6a1 1 0 0 0 1.4 0l11.2-11.2a1 1 0 0 0 0-1.4Z"/><path d="m7.5 10.5 2 2m-3 3 2 2m2.5-6.5 2 2m-3 3 2 2"/>`,
  thermometer: `<path d="M14 14.8V5a2.5 2.5 0 0 0-5 0v9.8a4.5 4.5 0 1 0 5 0Z"/><path d="M11.5 16.5v-7a1 1 0 0 1 2 0v7"/>`,
  check:    `<path d="M20 6 9 17l-5-5"/>`,
  "check-circle": `<circle cx="12" cy="12" r="10"/><path d="m7.8 12.3 2.8 2.8 5.6-5.6"/>`,
  "alert-triangle": `<path d="M10.3 3.9 2.5 17.4a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9.5v4"/><path d="M12 17h.01"/>`,
  "x-circle": `<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>`,
  "info":   `<circle cx="12" cy="12" r="10"/><path d="M12 16v-4.5"/><path d="M12 8h.01"/>`
};

function icon(name, size = 20) {
  const body = RF_ICONS[name];
  if (!body) return "";
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true">${body}</svg>`;
}

/* Ilustración de marca: contenedor + brote (versión grande del logo) */
function logoPlant(size = 120, dark = false) {
  const pot = dark ? "#2A3A28" : "#1F2A1E";
  const potLine = dark ? "#4A6247" : "#2F6B40";
  const shadow = dark ? "none" : "#EBE2CF";
  return `<svg class="logo-plant" width="${size}" viewBox="0 0 120 120" aria-hidden="true">
    ${shadow === "none" ? "" : `<ellipse cx="60" cy="106" rx="34" ry="5" fill="${shadow}"/>`}
    <path d="M38 66h44l-4 36a6 6 0 0 1-6 5.2H48a6 6 0 0 1-6-5.2Z" fill="${pot}"/>
    <path d="M40 72h40" stroke="${potLine}" stroke-width="3"/>
    <path d="M60 66V36" stroke="#3E8A55" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M60 46C60 30 49 24 35 24c0 16 11 22 25 22Z" fill="#2F6B40"/>
    <path d="M60 40c0-13 10-19 23-19 0 13-10 19-23 19Z" fill="#3E8A55"/>
    <circle cx="60" cy="30" r="4" fill="#E0A030"/>
  </svg>`;
}
