const gallery = document.getElementById('achievements-gallery');
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
if (gallery) gallery.innerHTML = achievementsData.map((item, index) => `
  <figure class="achievement-card reveal in${item.originalImage ? ' achievement-original' : ''}" data-d="${(index % 4) * 80}">
    <img loading="lazy" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" onerror="this.onerror=null;this.src='images/cvda-hero-children.png'">
    <figcaption>
      <span class="achievement-year">${escapeHtml(item.year)}</span>
      <h2>${escapeHtml(item.title)}</h2>
      <p>${escapeHtml(item.description)}</p>
      <span class="achievement-source">${escapeHtml(item.source || '')}</span>
    </figcaption>
  </figure>`).join('');