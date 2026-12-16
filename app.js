const films = window.FILMS || [];
const grid = document.querySelector('#films'), search = document.querySelector('#search'), count = document.querySelector('#count'), empty = document.querySelector('#empty');
let area = '';
function render() {
  const q = search.value.trim().toLocaleLowerCase();
  const visible = films.filter(f => (!area || f.area === area) && (!q || [f.zh,f.en,f.culture,f.tags,f.hook].join(' ').toLocaleLowerCase().includes(q)));
  grid.replaceChildren();
  for (const f of visible) {
    const el = document.createElement('article');
    el.className = 'film-card';
    el.innerHTML = `<a class="card-link" href="film.html?id=${f.id}"><div class="card-image"><img src="assets/${f.id}/poster.webp" alt="${f.zh}片頭海報" loading="lazy"><span class="card-number">${f.id}</span><span class="card-area">${f.area}</span></div><div class="card-body"><p class="card-culture">靈感年代：${f.era} <span>·</span> ${f.culture} <span>·</span> ${f.tags}</p><h3>${f.zh}</h3><p class="card-en">${f.en}</p><p class="card-hook">${f.hook}</p><span class="card-cta">探索作品 <span aria-hidden="true">↗</span></span></div></a>`;
    grid.append(el);
  }
  count.textContent = `顯示 ${visible.length} / ${films.length} 部作品`;
  empty.hidden = visible.length !== 0;
}
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  area = btn.dataset.area;
  document.querySelectorAll('.filter').forEach(x => { x.classList.toggle('active', x === btn); x.setAttribute('aria-pressed', String(x === btn)); });
  render();
}));
search.addEventListener('input', render); render();
