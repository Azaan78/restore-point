'use strict';

// Restore Point catalogue page. Talks to the API through the same origin (nginx proxies /api).

const state = { worlds: [], products: [], world: null };

const money = (pence) => `£${(pence / 100).toFixed(2)}`;

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} returned ${res.status}`);
  return res.json();
}

function render() {
  const nav = document.getElementById('worlds');
  const grid = document.getElementById('products');
  nav.replaceChildren();
  grid.replaceChildren();

  const all = document.createElement('button');
  all.className = 'pill';
  all.textContent = 'All';
  all.setAttribute('aria-pressed', String(state.world === null));
  all.addEventListener('click', () => select(null));
  nav.appendChild(all);

  for (const w of state.worlds) {
    const b = document.createElement('button');
    b.className = 'pill';
    b.textContent = w.name;
    b.setAttribute('aria-pressed', String(state.world === w.slug));
    b.addEventListener('click', () => select(w.slug));
    nav.appendChild(b);
  }

  const names = new Map(state.worlds.map((w) => [w.id, w.name]));
  for (const p of state.products) {
    const card = document.createElement('article');
    card.className = 'card';

    const title = document.createElement('h2');
    title.textContent = p.name;
    const world = document.createElement('p');
    world.className = 'world';
    world.textContent = names.get(p.worldId) || '';
    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = money(p.pricePence);

    card.append(title, world, price);
    grid.appendChild(card);
  }
}

async function select(slug) {
  state.world = slug;
  const status = document.getElementById('status');
  try {
    const query = slug ? `?world=${encodeURIComponent(slug)}` : '';
    state.products = await getJson(`/api/products${query}`);
    status.textContent = state.products.length ? '' : 'Nothing in this world yet.';
    render();
  } catch {
    status.textContent = 'Could not reach the archive. Try again in a moment.';
  }
}

async function start() {
  try {
    state.worlds = await getJson('/api/worlds');
  } catch {
    document.getElementById('status').textContent =
      'Could not reach the archive. Try again in a moment.';
    return;
  }
  await select(null);
}

start();
