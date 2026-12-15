const gallery = document.getElementById('achievements-gallery');
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
if (gallery) gallery.innerHTML = achievementsData.map((item, index) => `
  <figure class="achievement-card reveal in${item.originalImage ? ' achievement-original' : ''}" data-d="${(index % 4) * 80}">
    <img loading="lazy" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}">
    <figcaption>
<p class="achievement-period">${escapeHtml(item.period)}</p>
<h2>${escapeHtml(item.title)}</h2>
      <p>${escapeHtml(item.description)}</p>
    </figcaption>
  </figure>`).join('');


