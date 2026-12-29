const app = window.Telegram?.WebApp;
const status = document.getElementById('status');
const tabs = [...document.querySelectorAll('[role="tab"]')];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function select(tab) {
  for (const t of tabs) {
    const active = t === tab;
    t.setAttribute('aria-selected', active);
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.id.replace('-tab', '-panel')).hidden = !active;
  }
  window.scrollTo(0, 0);
}

for (const tab of tabs) {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const other = tabs.find((t) => t !== tab);
    select(other);
    other.focus();
  });
}

// Havola Mini App'ning o'rnida emas, brauzerda ochilsin.
document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link || !app?.initData) return;
  e.preventDefault();
  app.openLink(link.href);
});

function historyItem(fact, i) {
  const li = el('li');
  li.append(el('span', 'number', i + 1), el('span', '', fact));
  return li;
}

const pageTitle = (art) => decodeURIComponent(art.link.split('/wiki/')[1]).replaceAll('_', ' ');

function showImage(box, src, alt) {
  const img = el('img');
  img.loading = 'lazy';
  img.alt = alt;
  img.onerror = () => { box.textContent = 'Rasm yuklanmadi'; };
  img.src = src;
  box.replaceChildren(img);
}

function externalLink(href, text) {
  const a = el('a', '', text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

function artItem(art, i) {
  const li = el('li');
  const box = el('div', 'picture', 'Rasm yuklanmoqda…');
  if (art.photo) showImage(box, art.photo, art.title);
  else if (art.preview) box.replaceChildren(externalLink(art.preview, "Rasmni muzey sahifasida ko'rish"));
  else box.dataset.page = pageTitle(art);

  const body = el('div', 'body');
  body.append(el('h2', '', `${i + 1}. ${art.title}`));
  if (art.uz) body.append(el('p', 'uz', art.uz));
  body.append(
    el('p', 'meta', `${art.author}, ${art.year}`),
    el('p', 'text', art.text),
    externalLink(art.link, 'Wikipedia'),
  );
  li.append(box, body);
  return li;
}

/** Botdagi kabi, rasmlar Wikipedia sahifalarining o'zidan olinadi: bitta so'rovda 50 tagacha. */
async function loadWikipediaImages() {
  const boxes = [...document.querySelectorAll('.picture[data-page]')];
  for (let i = 0; i < boxes.length; i += 50) {
    const part = boxes.slice(i, i + 50);
    const found = new Map();
    try {
      const params = new URLSearchParams({
        action: 'query', format: 'json', formatversion: 2, origin: '*',
        prop: 'pageimages', piprop: 'thumbnail', pithumbsize: 640, pilicense: 'any', pilimit: 50,
        titles: part.map((b) => b.dataset.page).join('|'),
      });
      const res = await fetch(`https://en.wikipedia.org/w/api.php?${params}`);
      for (const page of (await res.json()).query.pages) found.set(page.title, page.thumbnail?.source);
    } catch (e) {
      console.error(e);
    }
    for (const box of part) {
      const src = found.get(box.dataset.page);
      if (src) showImage(box, src, box.dataset.page);
      else box.textContent = 'Rasm topilmadi';
    }
  }
}

function render({ history, art }) {
  document.getElementById('history').append(...history.map(historyItem));
  document.getElementById('art').append(...art.map(artItem));
  document.querySelector('#history-tab .count').textContent = history.length;
  document.querySelector('#art-tab .count').textContent = art.length;
  status.hidden = true;
  loadWikipediaImages();
}

function syncTheme() {
  document.documentElement.style.colorScheme = app.colorScheme;
}

if (app?.initData) {
  app.ready();
  app.expand();
  syncTheme();
  app.onEvent('themeChanged', syncTheme);
  app.Serverless.call('facts', {}, (err, result) => {
    if (err) status.textContent = err.type === 'ENDPOINT_ERROR' ? err.message : "Ma'lumotlarni yuklab bo'lmadi. Sahifani qayta oching.";
    else render(result);
  });
} else {
  status.textContent = "Bu sahifani Telegram'da, botga /facts yozib oching.";
}
