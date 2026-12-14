const coverage = [
  { code: 'AA', name: 'Addis Ababa', places: 'Addis Ababa City', projects: [
    { name: 'HIV/AIDS prevention and OVC support', period: '2008–2009; 2012–2013', detail: 'Reports describe HIV prevention activity in Addis Ababa and condom distribution along the South East Corridor.' },
    { name: 'Women’s livelihood support', period: '2007–2008', detail: 'The annual report documents livelihood support for women affected by HIV.' }
  ]},
  { code: 'BG', name: 'Benishangul-Gumuz', places: 'Benishangul-Gumuz; Guba', projects: [
    { name: 'Reaching Every Child in Humanitarian Settings', period: '2023–2024', detail: 'CVDA’s annual report lists immunization activities in Benishangul-Gumuz.' }
  ]},
  { code: 'CE', name: 'Central Ethiopia', places: 'Gurage Zone; Gumer and Cheha woredas', projects: [
    { name: 'Community Score Card / social accountability', period: '2022–2024', detail: 'CVDA reports document community scorecard work in Gurage Zone.' }
  ]},
  { code: 'OR', name: 'Oromia', places: 'Ada Berga; Muger River; West Guji', projects: [
    { name: 'Environment and watershed management', period: '2008–2010', detail: 'Reports record watershed rehabilitation and 920 km of vetiver hedges planted in Oromia.' },
    { name: 'Community nutrition and immunization', period: '2023–2024', detail: 'Nutrition and immunization activities are documented in Oromia.' }
  ]},
  { code: 'SE', name: 'South Ethiopia', places: 'Gedeo Zone; Gamo; South Omo; Konso', projects: [
    { name: 'Community Score Card / social accountability', period: '2022–2024', detail: 'Reports describe health and nutrition accountability work in Gedeo Zone.' },
    { name: 'Community health and nutrition', period: '2022–2023', detail: 'Reported target areas include Gedeo, Gamo, Konso, and South Omo.' }
  ]},
  { code: 'SI', name: 'Sidama', places: 'Hawassa; Sidama Region', projects: [
    { name: 'Family-focused HIV prevention, care and treatment', period: '2020–2023', detail: 'CVDA reports document the FFHPCT project in Hawassa.' },
    { name: 'Community reading camps', period: '2020–2021', detail: '190 reading camps were reopened and volunteer community literacy leaders were trained.' }
  ]},
  { code: 'SO', name: 'Somali', places: 'Somali Region', projects: [
    { name: 'STEP UP livelihoods', period: '2025–2026', detail: 'A recent CVDA report records the launch of livelihoods programming in the Somali Region.' }
  ]},
  { code: 'SW', name: 'South West Ethiopia', places: 'Bonga cluster; Kaffa Zone', projects: [
    { name: 'Maternal and child health mapping', period: '2025–2026', detail: 'Recent reports document support for vulnerable children and pregnant women across the Bonga cluster.' }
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