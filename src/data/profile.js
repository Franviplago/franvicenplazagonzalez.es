export const profile = {
  name: 'Francisco Vicente Plaza González',
  short: 'F. PLAZA',
  roleLine: 'Automation Software Engineer × AI Integration',
  email: 'franvi@hotmail.com',
  web: 'https://franvicenplazagonzalez.es',
  photo: 'img/fran-portrait.jpg',
  linkedin: 'https://www.linkedin.com/in/francisco-vicente-plaza-gonzalez-13a93b105',
  countries: {
    europe: ['ES', 'PT', 'DE', 'CH', 'AT', 'GB', 'GR', 'TR'],
    americas: ['US', 'MX', 'PA', 'BR', 'AR'],
    asia: ['IN', 'CN', 'ID'],
    oceania: ['FJ']
  },
  // lat/lon for the globe
  geo: {
    ES: [40.4, -3.7], PT: [38.7, -9.1], DE: [49.0, 8.4], CH: [46.9, 7.4], AT: [48.2, 16.4], GB: [55.9, -3.2], GR: [37.98, 23.7], TR: [39.9, 32.9],
    US: [39.8, -98.6], MX: [19.4, -99.1], PA: [8.98, -79.5], BR: [-15.8, -47.9], AR: [-34.6, -58.4],
    IN: [19.1, 72.9], CN: [31.2, 121.5], ID: [-6.2, 106.8], FJ: [-18.1, 178.4]
  },
  jobs: [
    { id: 'insece', from: '11/2026', to: null, org: 'Insece S.L.', place: 'Albacete' },
    { id: 'romaco', from: '01/2015', to: '10/2026', org: 'Romaco Pharmatechnik GmbH', place: 'Karlsruhe' },
    { id: 'edinburgh', from: '2013', to: '2014', org: 'Edinburgh', place: 'UK' },
    { id: 'teacher', from: '11/2008', to: '06/2012', org: 'Consejería de Educación CLM', place: 'Albacete' },
    { id: 'site', from: '02/2008', to: '11/2008', org: 'SEMI-MAESSA', place: 'Madrid' },
    { id: 'tunnel', from: '10/2007', to: '02/2008', org: 'ACCIONA', place: 'Albacete' }
  ],
  education: [
    { id: 'ai-master', from: '2026', to: '06/2027', org: 'Visual Business School · UTAMED' },
    { id: 'med', from: '2010', to: '2011', org: 'UCLM' },
    { id: 'eng', from: '2005', to: '2008', org: 'Universitat Politècnica de València' },
    { id: 'ts', from: '2003', to: '2005', org: 'CIPFP José Viguer · Valencia' }
  ],
  machines: {
    blister: ['N 760', 'N 920', 'N 921', 'N 950', 'N 960', 'Unity'],
    sealing: ['HM 230', 'HM 350', 'HM 500', 'HM 600', 'HM 750']
  },
  languages: [
    { id: 'es', level: 'native' },
    { id: 'en', level: 'fluent' },
    { id: 'de', level: 'B2' }
  ],
  stack: {
    automation: ['Schneider Machine Expert', 'LMC Motion', 'SoMachine', 'CODESYS', 'TIA Portal', 'Panasonic FPWIN', 'Lenze i500'],
    hmi: ['zenon SCADA', 'Beijer X2 · iX Developer', 'Web HMI'],
    field: ['Modbus TCP', 'Industrial Ethernet', 'VFD', 'Solar inverters', 'Irrigation pivots'],
    ai: ['AI agents', 'Process automation']
  }
};
