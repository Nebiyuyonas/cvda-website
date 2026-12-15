const coverage = [
  { code: 'AA', name: 'Addis Ababa', places: 'Addis Ababa City; Gullele Sub-City; Dil Betegel School / Shero Meda', projects: [
    { name: 'HIV/AIDS prevention and OVC support', period: '2008–2009; 2012–2013; 2015–2018', detail: 'FFHPCT, TransACTION, and MULU key population activities.' },
    { name: 'Women’s livelihood support', period: '2007–2008; 2015–2016', detail: 'Urban gardens, poultry, savings groups (VSLA).' }
  ]},
  { code: 'AF', name: 'Afar', places: 'Chifra Woreda; Zone 5; Gewane and Gelalo (Zone 3)', projects: [
    { name: 'MdM Afar RMNCH / SRH', period: '2017–2018', detail: 'Chifra Woreda maternal and child health, nutrition, and livelihoods.' },
    { name: 'WASH promotion', period: '2016–2017', detail: 'Gewane and Gelalo woredas in Afar Zone 3.' }
  ]},
  { code: 'AM', name: 'Amhara', places: 'Dessie and Kalu, South Wollo Zone', projects: [
    { name: 'Promotion of Safer Migration', period: '2021–2023', detail: 'CVDA promoted safer migration in Dessie and Kalu, South Wollo Zone.' }
  ]},
  { code: 'BG', name: 'Benishangul-Gumuz', places: 'Kamash and Metekel zones; Guba; Blue Nile–Guba road corridor', projects: [
    { name: 'GAVI-REACH', period: '2017–2018', detail: '12,861 Penta-1 infants reached; 24 cold-chain units maintained.' },
    { name: 'HIV prevention (Blue Nile–Guba road)', period: '2008–2009', detail: 'Reached 5,000 road construction workers and corridor communities.' }
  ]},
  { code: 'CE', name: 'Central Ethiopia', places: 'Gurage Zone (Meskan, Enor/Ener)', projects: [
    { name: 'Community Score Card / Social Accountability', period: '2021–2024', detail: 'NPI EXPAND / Palladium community score-card activities.' }
  ]},
  { code: 'OR', name: 'Oromia', places: 'West Shoa (Ada Berga, Muger); West Guji (Bule Hora, Gelana); East Shewa; West Arsi', projects: [
    { name: 'Environment and watershed management', period: '2008–2010', detail: '920 km of vetiver hedges and 8 hectares of enclosed land in Ada Berga / Muger.' },
    { name: 'GAVI-REACH immunization', period: '2017–2018', detail: '12,876 zero-dose children vaccinated in West Guji.' },
    { name: 'Feed the Future nutrition', period: '2015–2016', detail: 'FHI 360 nutrition activity in East Shewa and West Arsi.' }
  ]},
  { code: 'SI', name: 'Sidama', places: 'Hawassa; Wondo Genet; Yirgalem; Chuko; Aleta Wondo', projects: [
    { name: 'FFHPCT', period: '2012–2018', detail: 'Family-focused HIV prevention, care, and treatment in Hawassa.' },
    { name: 'Cholera Response', period: '2022–2023', detail: 'ECHO / IRC rapid response across Aleta Wendo, Bona, Dara, Melga, Wendo Genet.' },
    { name: 'READ II Education', period: '2018–2021', detail: '190 community reading camps reopened.' }
  ]},
  { code: 'SO', name: 'Somali', places: 'Somali Region; target woredas to be confirmed', projects: [
    { name: 'STEP UP livelihoods', period: '2025–2026', detail: 'Start-up phase in the Somali Region with PSI.' }
  ]},
  { code: 'SE', name: 'South Ethiopia', places: 'Gedeo Zone; Wolaita (Sodo / Wolaita Sodo); South Omo; Gamo / Gamo Gofa (Arba Minch); Konso', projects: [
    { name: 'Community Score Card / Social Accountability', period: '2021–2024', detail: 'NPI EXPAND / Palladium in Gedeo.' },
    { name: 'WFP TPM and Nutrition', period: '2015–2017', detail: 'TPM coverage in Wolayta, South Omo, Konso, Gedeo.' }
  ]},
  { code: 'SW', name: 'South West Ethiopia', places: 'Kaffa Zone; Bonga cluster (Decha, Chena, Metu, Ale, Alge Sachi, Bonga Town)', projects: [
    { name: 'RISE MNCH-N', period: '2017–2018', detail: 'Reached 3,027 pregnant women and 35,428 children across six woredas.' }
  ]}
];

const regions = new Map(coverage.map(region => [region.code, region]));
const shapeLayer = document.getElementById('region-shapes');
const list = document.getElementById('reach-list');
const esc = text => String(text).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

function selectRegion(code) {
  const info = regions.get(code);
  const region = window.cvdaRegionNames?.get(code);
  document.getElementById('reach-title').textContent = info?.name || region || code;
  document.getElementById('reach-summary').textContent = info
    ? `Places documented: ${info.places}. Project information below comes from CVDA report material.`
    : 'This region is shown for geographic context. No project location is listed for it in the report data on this site.';
  document.getElementById('reach-projects').innerHTML = info
    ? info.projects.map(project => `<article class="reach-project"><strong>${esc(project.name)}</strong><span>${esc(project.period)}</span><p>${esc(project.detail)}</p></article>`).join('')
    : '<p>No report-based project details are listed for this region.</p>';
  document.querySelectorAll('[data-region-code]').forEach(item => item.setAttribute('aria-pressed', item.dataset.regionCode === code));
}

list.innerHTML = coverage.map(region => `<button class="reach-choice" type="button" data-region-code="${region.code}" aria-pressed="false"><strong>${esc(region.name)}</strong><span>${esc(region.places)}</span></button>`).join('');
list.addEventListener('click', event => { const button = event.target.closest('[data-region-code]'); if (button) selectRegion(button.dataset.regionCode); });
selectRegion('SI');

try {
  const { ETHIOPIAN_REGIONS, ETHIOPIA_GEOMETRY, ETHIOPIA_RENDER_ORDER } = await import('https://esm.sh/ethiopia-regions-map@0.2.0');
  window.cvdaRegionNames = new Map(ETHIOPIAN_REGIONS.map(region => [region.code, region.name]));
  const ns = 'http://www.w3.org/2000/svg';
  const codes = ETHIOPIA_RENDER_ORDER?.length ? ETHIOPIA_RENDER_ORDER : ETHIOPIAN_REGIONS.map(region => region.code);
  codes.forEach(code => {
    const region = ETHIOPIAN_REGIONS.find(item => item.code === code);
    const geometry = ETHIOPIA_GEOMETRY[code];
    if (!region || !geometry) return;
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', geometry.d);
    path.setAttribute('class', `ethiopia-region${regions.has(code) ? ' is-covered' : ''}`);
    path.setAttribute('data-region-code', code);
    path.setAttribute('tabindex', '0');
    path.setAttribute('role', 'button');
    path.setAttribute('aria-label', `${region.name}${regions.has(code) ? ', CVDA report locations available' : ', no report location listed on this site'}`);
    path.setAttribute('aria-pressed', 'false');
    const title = document.createElementNS(ns, 'title'); title.textContent = region.name; path.append(title);
    const choose = () => selectRegion(code);
    path.addEventListener('pointerenter', choose);
    path.addEventListener('focus', choose);
    path.addEventListener('click', choose);
    path.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(); } });
    shapeLayer.append(path);
  });
} catch (error) {
  shapeLayer.innerHTML = '<text x="500" y="380" text-anchor="middle" font-size="24" fill="#1F4D45">Map boundaries could not load. Select a region below.</text>';
}

document.getElementById('yr').textContent = new Date().getFullYear();