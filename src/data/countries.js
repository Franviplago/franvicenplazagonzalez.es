// What appears when a country is sealed: a landmark drawn as a line icon + the clients Fran worked for.
const svg = body => `<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}<path d="M6 74h108" opacity=".35"/></svg>`;

const ICONS = {
  windmill: svg('<path d="M52 74l4-40h8l4 40z"/><path d="M50 34h20l-10-10z"/><path d="M60 30L36 12M60 30l22-20M60 30l20 22M60 30L40 50"/><circle cx="60" cy="30" r="3"/><path d="M57 74v-10h6v10"/>'),
  tram: svg('<rect x="34" y="28" width="52" height="34" rx="6"/><path d="M34 44h52M46 28v16M60 28v16M74 28v16"/><path d="M60 28V14M52 14h16"/><circle cx="46" cy="66" r="4"/><circle cx="74" cy="66" r="4"/>'),
  gate: svg('<path d="M24 30h72M28 30v44M40 30v44M54 30v44M66 30v44M80 30v44M92 30v44"/><path d="M22 24h76v6H22z"/><path d="M50 24l6-10h8l6 10"/><path d="M56 14l4-4 4 4"/>'),
  matterhorn: svg('<path d="M14 74l30-34 10 8 16-36 34 62"/><path d="M62 30l6 6 6-4" opacity=".7"/><path d="M8 74l20-18 10 8"/>'),
  wheel: svg('<circle cx="60" cy="38" r="26"/><circle cx="60" cy="38" r="3"/><path d="M60 12v52M34 38h52M42 20l36 36M78 20L42 56"/><path d="M50 64l10 10 10-10"/>'),
  castle: svg('<path d="M10 74c10-14 22-18 38-18h28c16 0 26 6 34 18"/><path d="M38 56V38h12v-6h6v6h8v-6h6v6h12v18"/><path d="M38 38v-6h4v6M76 38v-6h4v6"/><path d="M58 56v-8h4v8"/>'),
  parthenon: svg('<path d="M20 30l40-16 40 16z"/><path d="M18 30h84v5H18z"/><path d="M26 35v32M38 35v32M50 35v32M62 35v32M74 35v32M86 35v32M98 35v32" opacity=".9"/><path d="M16 67h88v7H16z"/>'),
  balloon: svg('<path d="M60 12c14 0 22 10 22 22 0 12-12 20-16 26h-12c-4-6-16-14-16-26 0-12 8-22 22-22z"/><path d="M54 60v8h12v-8"/><path d="M60 12c-6 8-6 40 0 48M60 12c6 8 6 40 0 48"/><circle cx="26" cy="30" r="7"/><path d="M24 37v6h4v-6"/><circle cx="96" cy="22" r="6"/><path d="M94 28v5h4v-5"/>'),
  liberty: svg('<path d="M60 74V58"/><path d="M48 74l4-16h16l4 16"/><path d="M54 58l2-22h8l2 22"/><circle cx="60" cy="30" r="5"/><path d="M52 24l8-8 8 8M56 22l4-10 4 10"/><path d="M64 34l10-14"/><path d="M72 14l4 4-4 4-4-4z"/>'),
  pyramid: svg('<path d="M16 74l14-12h60l14 12"/><path d="M30 62l10-12h40l10 12"/><path d="M40 50l8-12h24l8 12"/><path d="M48 38v-10h24v10"/><path d="M56 74V40h8v34" opacity=".8"/>'),
  canal: svg('<path d="M8 60h104"/><path d="M8 68c8 4 16 4 24 0s16-4 24 0 16 4 24 0 16-4 24 0"/><path d="M28 60l6-12h48l6 12"/><path d="M40 48v-10h28v10M50 38v-8h10"/><path d="M8 40v20M112 40v20"/>'),
  sugarloaf: svg('<path d="M10 74c6-20 14-34 24-34 10 0 12 34 12 34"/><path d="M46 74c4-30 14-52 30-52 16 0 24 30 28 52"/><path d="M34 40L76 22"/><rect x="52" y="30" width="6" height="5" rx="1"/>'),
  obelisk: svg('<path d="M54 74l2-54 4-8 4 8 2 54z"/><path d="M48 74h24"/><path d="M57 40h6" opacity=".6"/><path d="M20 74V54h12v20M88 74V50h12v24" opacity=".6"/>'),
  wall: svg('<path d="M4 58c14-10 22-20 36-20s20 14 34 14 24-14 42-20"/><path d="M4 66c14-10 22-20 36-20s20 14 34 14 24-14 42-20"/><path d="M38 38v-6h6v6M76 52v-6h6v6M100 36v-6h6v6"/>'),
  stupa: svg('<path d="M18 74h84M24 74v-8h72v8M32 66v-8h56v8M40 58v-8h40v8"/><path d="M46 50c0-10 6-16 14-16s14 6 14 16"/><path d="M60 34V20"/><circle cx="60" cy="18" r="2"/>'),
  taj: svg('<path d="M40 74V44h40v30"/><path d="M44 44c0-12 7-20 16-26 9 6 16 14 16 26"/><path d="M60 18v-6"/><circle cx="60" cy="11" r="1.5"/><path d="M54 74V58c0-4 3-7 6-7s6 3 6 7v16"/><path d="M22 74V34M98 74V34"/><path d="M19 34h6M95 34h6M22 34c0-4 1-6 0-8M98 34c0-4-1-6 0-8" opacity=".8"/><path d="M32 74V52h8M88 74V52h-8"/>'),
  palm: svg('<path d="M60 74c2-14 4-28 2-44"/><path d="M62 30c-8-8-20-8-28-2M62 30c8-10 20-10 28-4M62 30c-2-10-10-16-18-16M62 30c4-10 14-14 22-12"/><path d="M20 74c10-6 24-8 40-8s30 2 40 8"/><circle cx="60" cy="34" r="2.5"/>')
};

export const COUNTRY_INFO = {
  ES: { landmark: 'Molinos de La Mancha', icon: ICONS.windmill, clients: ['Alter', 'Cinfa'] },
  PT: { landmark: 'Elétrico de Lisboa', icon: ICONS.tram, clients: ['Bial'] },
  DE: { landmark: 'Brandenburger Tor', icon: ICONS.gate, clients: ['Kukident', 'Bayer'] },
  CH: { landmark: 'Matterhorn', icon: ICONS.matterhorn, clients: ['Ferring', 'Konnapharma'] },
  AT: { landmark: 'Wiener Riesenrad', icon: ICONS.wheel, clients: ['Sandoz'] },
  GB: { landmark: 'Edinburgh Castle', icon: ICONS.castle, clients: ['Aspar'] },
  GR: { landmark: 'Parthenon', icon: ICONS.parthenon, clients: ['Elpen', 'Rontis'] },
  TR: { landmark: 'Kapadokya', icon: ICONS.balloon, clients: ['Sanofi'] },
  US: { landmark: 'Statue of Liberty', icon: ICONS.liberty, clients: ['GSK'] },
  MX: { landmark: 'Chichén Itzá', icon: ICONS.pyramid, clients: ['Bayer', 'Progela', 'Takeda'] },
  PA: { landmark: 'Canal de Panamá', icon: ICONS.canal, clients: ['GSK'] },
  BR: { landmark: 'Pão de Açúcar', icon: ICONS.sugarloaf, clients: ['Brainfarma'] },
  AR: { landmark: 'Obelisco de Buenos Aires', icon: ICONS.obelisk, clients: ['Bagó', 'Bernabó'] },
  IN: { landmark: 'Taj Mahal', icon: ICONS.taj, clients: ['Ajanta'] },
  CN: { landmark: '长城 · Great Wall', icon: ICONS.wall, clients: ['Chengde'] },
  ID: { landmark: 'Borobudur', icon: ICONS.stupa, clients: ['Konimex', 'Supra'] },
  FJ: { landmark: 'Fiji Islands', icon: ICONS.palm, clients: ['Douglas'] }
};
