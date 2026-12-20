const coverage = [
  { code: 'AA', name: 'Addis Ababa', places: 'Gullele and Kolfe sub-cities', projects: [
    { name: 'Organic urban gardening', period: '2006/07; 2011/12', detail: 'Gardening projects supported women and children affected by HIV in Gullele.' },
    { name: 'Family-focused HIV services', period: '2020–2026', detail: 'HIV prevention, care and treatment activities in Gullele.' },
    { name: 'Productive urban farm', period: '2016–2018', detail: 'The French Embassy-supported project developed an urban garden initiative in Gullele.' }
  ]},
  { code: 'AF', name: 'Afar', places: 'Chifra; Zone 5; Gewane and Gelalo (Zone 3); Ide-lela', projects: [
    { name: 'Integrated family planning and health', period: '2025–2026', detail: 'MdM Germany supported family planning, maternal and child health, and nutrition in Chifra.' },
    { name: 'WASH promotion', period: '2016–2017; 2018–2020', detail: 'Water, sanitation and hygiene promotion in Gewane and Gelalo.' },
    { name: 'Functional adult education', period: '2014–2016', detail: 'Integrated adult education in Afar.' },
    { name: 'Maternal and neonatal health', period: '2016–2018', detail: 'Reproductive, maternal and neonatal health services in Zone 5.' }
  ]},
  { code: 'BG', name: 'Benishangul-Gumuz', places: 'Kamashi and Metekel zones; Guba; Blue Nile–Guba road corridor', projects: [
    { name: 'REACH immunization', period: '2023–2026', detail: 'IRC-supported immunization in humanitarian settings across Kamashi and Metekel.' },
    { name: 'HIV prevention (Blue Nile–Guba road)', period: '2008–2010', detail: 'The profile lists 5,000 beneficiaries for prevention, care and support along the road corridor.' }
  ]},
  { code: 'CE', name: 'Central Ethiopia', places: 'Gurage and Silte zones', projects: [
    { name: 'Community Score Card / Social Accountability', period: '2022–2024', detail: 'NPI-EXPAND/Palladium community scorecard activities in Gurage.' },
    { name: 'Growth through Nutrition', period: '2018–2021', detail: 'Nutrition communication in Gurage and Silte zones.' }
  ]},
  { code: 'OR', name: 'Oromia', places: 'West Shewa (Ada Berga, Muger); East Shewa; West Arsi; Guji; West Guji; Borena; Illubabor', projects: [
    { name: 'Watershed management', period: '2011–2013', detail: 'Multipurpose watershed management in the Muger River catchment with Sida/SLUF support.' },
    { name: 'REACH immunization', period: '2023–2026', detail: 'Immunization in humanitarian settings in West Guji.' },
    { name: 'Feed the Future nutrition', period: '2024–2025', detail: 'FHI 360 community nutrition activity in East Shewa and West Arsi.' },
    { name: 'Reach Impact, Saturation and Epidemic Control', period: '2025–2026', detail: 'Jhpiego-supported activity in Illubabor Zone.' }
  ]},
  { code: 'SI', name: 'Sidama', places: 'Hawassa; Wondo Genet; Yirgalem; Chuko; Aletawondo; Boricha; Dara; other READ II woredas', projects: [
    { name: 'Family-focused HIV services', period: '2020–2026', detail: 'HIV prevention, care and treatment in Hawassa.' },
    { name: 'Cholera response', period: '2023–2024', detail: 'IRC-supported response in Sidama woredas.' },
    { name: 'READ II education', period: '2019–2021', detail: 'Reading and writing support across 265 schools in nine woredas.' }
  ]},
  { code: 'SO', name: 'Somali', places: 'Fafan and Erer zones; Harshim, Goljano, Harawa, Kebribaya, Hamaro, Yohob and Fiq', projects: [
    { name: 'STEP UP livelihoods', period: '2025–2026', detail: 'CVDA completed start-up with PSI and planned field implementation for the next reporting period.' }
  ]},
  { code: 'SE', name: 'South Ethiopia', places: 'Gedeo Zone; Wolaita; South Omo; Gofa', projects: [
    { name: 'Community Score Card / Social Accountability', period: '2022–2024', detail: 'NPI-EXPAND/Palladium in Gedeo.' },
    { name: 'WFP third-party monitoring', period: '2022–2023', detail: 'Monitoring of food distribution points in Gedeo, South Omo, Gofa and Wolaita.' },
    { name: 'Growth through Nutrition', period: '2018–2021', detail: 'Nutrition communication in Bule and Gedeb, Gedeo.' }
  ]},
  { code: 'SW', name: 'South West Ethiopia', places: 'Dawro and Kaffa zones; Bonga, Decha and Chena', projects: [
    { name: 'RISE MNCH-N', period: '2025–2026', detail: 'Annual reporting describes household mapping and maternal and child health support in the Bonga cluster.' }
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
    ? `Areas of work: ${info.places}.`
    : 'Explore opportunities for future collaboration in this region.';
  document.getElementById('reach-projects').innerHTML = info
    ? info.projects.map(project => `<article class="reach-project"><strong>${esc(project.name)}</strong><span>${esc(project.period)}</span><p>${esc(project.detail)}</p></article>`).join('')
    : '<article class="reach-project"><strong>Future engagement</strong><p>Discuss community priorities and potential partnerships with CVDA.</p><a href="partner.html">Partner with us</a></article>';
  document.querySelectorAll('[data-region-code]').forEach(item => item.setAttribute('aria-pressed', item.dataset.regionCode === code));
}

list.innerHTML = coverage.map(region => `<button class="reach-choice" type="button" data-region-code="${region.code}" aria-pressed="false"><strong>${esc(region.name)}</strong><span>${esc(region.places)}</span></button>`).join('');
list.addEventListener('click', event => { const button = event.target.closest('[data-region-code]'); if (button) selectRegion(button.dataset.regionCode); });
selectRegion('SI');

try {
  const { ETHIOPIAN_REGIONS, ETHIOPIA_GEOMETRY, ETHIOPIA_RENDER_ORDER } = await import('https://esm.sh/ethiopia-regions-map@0.2.0');
  window.cvdaRegionNames = new Map(ETHIOPIAN_REGIONS.map(region => [region.code, region.name]));
  list.innerHTML = ETHIOPIAN_REGIONS.map(region => `<button class="reach-choice" type="button" data-region-code="${esc(region.code)}" aria-pressed="${region.code === 'SI'}"><strong>${esc(region.name)}</strong><span>${esc(regions.get(region.code)?.places || 'Future engagement opportunities')}</span></button>`).join('');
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
    path.setAttribute('aria-label', `${region.name}${regions.has(code) ? ', CVDA project locations available' : ', future engagement opportunities'}`);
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
