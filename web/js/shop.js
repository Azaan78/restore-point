// Lookbook picture for each gallery room
window.__galImg = {
  aqua: 'a/8d5ced33eae5.jpg',
  lounge: 'a/1268532f99ea.jpg',
  archive: 'a/43fbab10fda0.jpg',
  desert: 'a/25035b67364c.jpg',
  forest: 'a/a5ea318f4f9b.jpg',
  coast: 'a/7cae7f104a76.jpg',
};

/* Version B add-on: in-room shop drawer. Reads window.__rp / window.__pz from the main bundle. */
(() => {
  const $ = (s) => document.querySelector(s);
  const RP = () => window.__rp || {};
  const studios = () => RP().studios || [];
  const prods = () => RP().prods || [];
  const stn = () => RP().stn || {};
  const nameOf = (id) => (studios().find((s) => s.id === id) || {}).name || stn()[id] || id;

  const esc = (s) =>
    String(s).replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );

  // Shop drawer: the elements and filter choices it keeps between renders
  let tab,
    dw,
    body,
    hdrB,
    hdrS,
    filt,
    grid,
    cur = null,
    fRoom = 'all',
    fCat = 'all',
    fSize = 'all',
    fSort = 'feat',
    built = false;

  /* shared helpers (also used by features.js / shop.js) */
  const U = (window.__rpU = {
    sizesFor: (cat) =>
      /Footwear/.test(cat || '')
        ? ['UK 4', 'UK 5', 'UK 6', 'UK 7']
        : /Tops|Jackets|Trousers|Denim|Skirts/.test(cat || '')
          ? ['S', 'M', 'L', 'XL']
          : ['One size'],
    ALLSIZES: ['S', 'M', 'L', 'XL', 'UK 4', 'UK 5', 'UK 6', 'UK 7', 'One size'],
    hasPrice: () => prods().some((p) => Number(p.price) > 0),
    sortOpts() {
      const o = [
        ['feat', 'Featured'],
        ['az', 'Name A\u2013Z'],
        ['za', 'Name Z\u2013A'],
        ['type', 'Type'],
        ['room', 'Room'],
      ];

      if (U.hasPrice()) o.push(['plow', 'Price low\u2013high'], ['phigh', 'Price high\u2013low']);
      return o;
    },
    sort(list, m) {
      const a = list.slice(),
        ix = new Map(prods().map((p, i) => [p.id, i]));

      const ri = (id) => {
        const i = studios().findIndex((s) => s.id === id);
        return i < 0 ? 99 : i;
      };

      const nm = (x, y) => x.name.localeCompare(y.name);
      if (m === 'az') a.sort(nm);
      else if (m === 'za') a.sort((x, y) => -nm(x, y));
      else if (m === 'type') a.sort((x, y) => (x.cat || '').localeCompare(y.cat || '') || nm(x, y));
      else if (m === 'room') a.sort((x, y) => ri(x.st) - ri(y.st) || nm(x, y));
      else if (m === 'plow') a.sort((x, y) => (Number(x.price) || 1e9) - (Number(y.price) || 1e9));
      else if (m === 'phigh') a.sort((x, y) => (Number(y.price) || 0) - (Number(x.price) || 0));
      else a.sort((x, y) => ix.get(x.id) - ix.get(y.id));
      return a;
    },
  });

  /* the Themes / Catalogue split screen is shown again after boot (Version 2) */

  function build() {
    if (built) return;
    built = true;

    // Build the drawer tab and panel once and add them to the page
    document.body.insertAdjacentHTML(
      'beforeend',
      `
 <button id="dw-tab" type="button" aria-label="Open shop" aria-expanded="false"><i>&#9650;</i><span>Scroll to shop</span></button>
 <section id="dw" role="dialog" aria-label="Shop" aria-hidden="true">
  <div class="dw-bar"><div class="dw-tabs"></div><button type="button" class="dw-x" data-dwx aria-label="Close">&times;</button></div>
  <div class="dw-b"><div class="dw-lead"></div><div class="dw-wrap"><div class="dw-t"><b></b><small></small></div><div class="dw-f" hidden></div><div class="dw-g"></div></div></div>
 </section>`,
    );

    tab = $('#dw-tab');
    dw = $('#dw');
    hdrB = dw.querySelector('.dw-t b');
    hdrS = dw.querySelector('.dw-t small');
    filt = dw.querySelector('.dw-f');
    body = dw.querySelector('.dw-b');
    grid = dw.querySelector('.dw-g');
    tab.addEventListener('click', open);

    // Re-draw the products when the sort or size filter changes
    dw.addEventListener('change', (e) => {
      const t = e.target;

      if (t.matches && t.matches('[data-fsort]')) {
        fSort = t.value;
        render();
      } else if (t.matches && t.matches('[data-fsize]')) {
        fSize = t.value;
        render();
      }
    });

    ['wheel', 'touchstart', 'touchmove', 'pointerdown'].forEach((t) =>
      dw.addEventListener(t, (e) => e.stopPropagation(), { passive: true }),
    );

    // One click handler for every control inside the drawer
    dw.addEventListener('click', (e) => {
      if (e.target.closest('[data-dwx]')) {
        close();
        return;
      }

      const fr = e.target.closest('[data-fr]');

      if (fr) {
        fRoom = fr.dataset.fr;
        render();
        return;
      }

      const fc = e.target.closest('[data-fc]');

      if (fc) {
        fCat = fc.dataset.fc;
        render();
        return;
      }

      if (e.target.closest('[data-fclear]')) {
        fRoom = 'all';
        fCat = 'all';
        fSize = 'all';
        fSort = 'feat';
        render();
        return;
      }

      const nx = e.target.closest('[data-next]');

      if (nx) {
        goRoom(nx.dataset.next);
        return;
      }

      if (e.target.closest('[data-store]')) {
        goRoom(STORE);
        return;
      }

      const p = e.target.closest('[data-pid]');

      if (p) {
        const id = p.dataset.pid;
        close();

        setTimeout(() => {
          window.__pz && window.__pz.card(id);
        }, 180);
      }
    });

    // while open: keys never reach the studio scene; Escape closes the drawer
    addEventListener(
      'keydown',
      (e) => {
        if (!document.body.classList.contains('dw-open')) return;

        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopImmediatePropagation();
          close();
          return;
        }

        if (e.key === 'Tab') return;

        if (e.key === 'Enter' || e.key === ' ') {
          const t = e.target;
          if (t && t.closest && t.closest('#dw')) return;
        }

        e.stopImmediatePropagation();
      },
      true,
    );
  }

  // Return the room the visitor is standing in, or null if they are not inside one
  function roomNow() {
    const rp = RP();
    if (!rp.ctx) return null;
    const x = rp.ctx();
    if (!x.live || !x.openIdx || !x.entered) return null;
    if ((window.__rvE || 0) < 0.9) return null;
    const b = document.body.classList;
    if (b.contains('clo') || b.contains('cat') || b.contains('pz')) return null;
    const s = studios()[x.openIdx - 1] || null;
    return s && count(s.id) ? s : null;
  }

  /* placeholder theme tagging: a piece shows in its own room plus any room whose theme list includes its type */
  const STORE = 'space';
  const GALLERY = ['aqua', 'lounge', 'archive', 'desert', 'forest', 'coast'];

  function forRoom(id) {
    return id === STORE ? prods() : prods().filter((p) => p.st === id);
  }

  function count(id) {
    return forRoom(id).length;
  }

  function thumb(p) {
    const im = p.imgs && p.imgs[0];
    if (typeof im === 'string' && im) return `<img alt="" loading="lazy" src="${im}">`;
    const sv = document.querySelector(`#cl-items .ci[data-p="${p.id}"] svg`);
    return sv ? sv.outerHTML : '';
  }

  function tile(p, showRoom) {
    return `<button type="button" class="dw-p" data-pid="${esc(p.id)}"><span class="im">${thumb(p)}</span><b>${esc(p.name)}</b><small>${esc(p.cat || '')}</small>${showRoom ? `<span class="rm">${esc(nameOf(p.st))}</span>` : ''}</button>`;
  }

  // Draw the drawer contents for the current room or for The Store
  function render() {
    if (!cur) return;
    const isStore = cur.id === STORE;
    const bar = dw.querySelector('.dw-tabs');

    bar.innerHTML = isStore
      ? '<span class="dw-lab on">The Store &middot; every piece</span>'
      : `<span class="dw-lab on">${esc(cur.name)}</span><button type="button" data-store>The Store &rarr;</button>`;

    body.querySelectorAll('.dw-n').forEach((n) => n.remove());

    if (!isStore) {
      const mine = forRoom(cur.id);
      hdrB.textContent = cur.name;

      hdrS.textContent = mine.length
        ? `${mine.length} piece${mine.length > 1 ? 's' : ''} picked for this room`
        : 'Nothing in this room yet';

      filt.hidden = true;

      grid.innerHTML = mine.length
        ? mine.map((p) => tile(p, false)).join('')
        : `<div class="dw-e" style="grid-column:1/-1">This room has no pieces in the prototype yet.<br><button type="button" data-store>Browse the whole store</button></div>`;

      const list = studios(),
        i = list.findIndex((s) => s.id === cur.id);

      let nx = null;

      for (let k = 1; k < list.length; k++) {
        const s = list[(i + k) % list.length];

        if (s.id !== STORE && count(s.id)) {
          nx = s;
          break;
        }
      }

      let h = '<div class="dw-n">';
      if (nx)
        h += `<button type="button" data-next="${nx.id}">Next room: ${esc(nx.name)} &rarr;</button>`;
      h += `<button type="button" class="alt" data-store>Want everything? Visit The Store</button></div>`;
      body.querySelector('.dw-wrap').insertAdjacentHTML('beforeend', h);
    } else {
      hdrB.textContent = 'The Store';
      const all = prods();

      const rooms = [...new Set(all.map((p) => p.st))],
        cats = [
          ...new Set(all.filter((p) => fRoom === 'all' || p.st === fRoom).map((p) => p.cat)),
        ].filter(Boolean);

      if (fCat !== 'all' && !cats.includes(fCat)) fCat = 'all';

      const list = U.sort(
        all.filter(
          (p) =>
            (fRoom === 'all' || p.st === fRoom) &&
            (fCat === 'all' || p.cat === fCat) &&
            (fSize === 'all' || U.sizesFor(p.cat).includes(fSize)),
        ),
        fSort,
      );

      hdrS.textContent = `${list.length} of ${all.length} pieces`;
      const filtered = fRoom !== 'all' || fCat !== 'all' || fSize !== 'all' || fSort !== 'feat';
      filt.hidden = false;

      filt.innerHTML = `<div class="dw-row"><em>Room</em><button type="button" data-fr="all" class="${fRoom === 'all' ? 'on' : ''}">All</button>${rooms.map((r) => `<button type="button" data-fr="${esc(r)}" class="${fRoom === r ? 'on' : ''}">${esc(nameOf(r))}</button>`).join('')}</div><div class="dw-row"><em>Type</em><button type="button" data-fc="all" class="${fCat === 'all' ? 'on' : ''}">All</button>${cats.map((c) => `<button type="button" data-fc="${esc(c)}" class="${fCat === c ? 'on' : ''}">${esc(c)}</button>`).join('')}</div><div class="dw-row dw-sel"><label>Size <select data-fsize><option value="all">All sizes</option>${U.ALLSIZES.map((z) => `<option value="${z}"${fSize === z ? ' selected' : ''}>${z}</option>`).join('')}</select></label><label>Sort <select data-fsort>${U.sortOpts()
        .map(([v, l]) => `<option value="${v}"${fSort === v ? ' selected' : ''}>${l}</option>`)
        .join(
          '',
        )}</select></label>${filtered ? '<button type="button" data-fclear class="clr">Clear filters</button>' : ''}</div>`;

      grid.innerHTML = list.length
        ? list.map((p) => tile(p, true)).join('')
        : '<div class="dw-e" style="grid-column:1/-1">Nothing matches those filters.</div>';
    }
  }

  // Mouse wheel: scrolling down in a room slides the shop open
  addEventListener(
    'wheel',
    (e) => {
      const o = document.body.classList.contains('dw-open');

      if (!o) {
        if (cur && e.deltaY > 8) {
          e.stopPropagation();
          e.preventDefault();
          open();
        }

        return;
      }

      if (e.target.closest && e.target.closest('.dw-b') && e.deltaY < -8 && body.scrollTop <= 0) {
        close();
      }
    },
    { capture: true, passive: false },
  );

  let ty = null;

  addEventListener(
    'touchstart',
    (e) => {
      ty = e.touches[0].clientY;
    },
    { capture: true, passive: true },
  );

  // Touch screens: swiping up in a room does the same job
  addEventListener(
    'touchmove',
    (e) => {
      if (ty === null || !cur) return;
      const d = ty - e.touches[0].clientY;
      const o = document.body.classList.contains('dw-open');

      if (!o && d > 40) {
        ty = null;
        open();
      } else if (o && d < -60 && body.scrollTop <= 0) {
        ty = null;
        close();
      }
    },
    { capture: true, passive: true },
  );

  // Open the drawer with all filters reset
  function open() {
    if (!cur) return;
    fRoom = 'all';
    fCat = 'all';
    fSize = 'all';
    fSort = 'feat';
    render();
    body.scrollTop = 0;
    document.body.classList.add('dw-open');
    body.scrollTo({ top: Math.round(innerHeight * 0.26), behavior: 'smooth' });
    dw.setAttribute('aria-hidden', 'false');
    tab.setAttribute('aria-expanded', 'true');
  }

  function close() {
    document.body.classList.remove('dw-open');

    if (dw) {
      dw.setAttribute('aria-hidden', 'true');
      tab.setAttribute('aria-expanded', 'false');
    }
  }

  function key(k) {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
  }

  // Leave the drawer and travel to another room
  function goRoom(id) {
    close();

    if (GALLERY.includes(id)) {
      window.__galUntil = performance.now() + 3500;
      document.body.classList.add('dw-gal');
    }

    window.__setJr &&
      window.__setJr(GALLERY.includes(id) ? studios().length : studios().length - GALLERY.length);

    const i = studios().findIndex((s) => s.id === id);
    if (i < 0) return;
    window.__setYe && window.__setYe(i + 1);
    window.__setRn && window.__setRn(i + 1);
    const a = $(`#list a[data-go="${i + 1}"]`);
    a && a.click();
    const t0 = performance.now();

    const step = () => {
      const x = RP().ctx && RP().ctx();
      if (x && x.openIdx === i + 1 && x.entered) return;
      if (performance.now() - t0 > 9000) return;
      if (x && !x.entered && performance.now() - t0 > 700 && (performance.now() - t0) % 1600 < 400)
        key('Enter');
      setTimeout(step, 400);
    };

    setTimeout(step, 600);
  }

  // Keep the drawer, tabs and Lookbook in step with the 3D scene
  setInterval(() => {
    build();

    // Highlight the current room in the studio list
    {
      const x = RP().ctx && RP().ctx();

      const sid =
        x && x.live && x.openIdx && x.entered ? (studios()[x.openIdx - 1] || {}).id : null;

      document.querySelectorAll('.inner').forEach((n) => {
        const b = n.querySelector('[data-open]');
        n.classList.toggle('dw-cur', !!sid && !!b && b.dataset.open === sid);
      });
    }

    // Reset the scroll position after leaving a gallery room
    {
      const x = RP().ctx && RP().ctx();
      const oi = (x && x.openIdx) || 0;
      const n = studios().length - GALLERY.length;

      if (window.__gOn && x && !x.entered) {
        window.__gOn = false;
        window.__setJr && window.__setJr(n);
        const a = $('#list a[data-go="' + n + '"]');
        a && a.click();
      }

      if (oi > n && x && x.entered) window.__gOn = true;
    }

    // Track gallery rooms and open the Lookbook when its room is reached
    {
      const x = RP().ctx && RP().ctx();

      const en = !!(
        x &&
        x.live &&
        x.openIdx &&
        (x.entered || document.body.classList.contains('inroom'))
      );

      const sid = en ? (studios()[x.openIdx - 1] || {}).id : null;

      document.body.classList.toggle(
        'dw-gal',
        (!!x && x.openIdx > studios().length - GALLERY.length) ||
          performance.now() < (window.__galUntil || 0),
      );

      const pg = !!document.querySelector('#studio.open[data-style="lookbook"]');

      if (
        (pg || sid === 'lookbook') &&
        !document.body.classList.contains('lb-open') &&
        !window.__lbSeen
      ) {
        window.__lbSeen = true;
        const c = document.querySelector('[data-close]');
        if (pg && c) c.click();
        else
          document.body.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
          );
      }

      if (!en && !pg) window.__lbSeen = false;
    }

    // Fill the Lookbook tile with room thumbnails the first time it appears
    {
      const bg = $('#s-lookbook .bg');

      if (bg && !bg.querySelector('.lbm') && window.__galImg && window.__lbSoon) {
        const g = window.__galImg;

        const nm = {
          aqua: 'Aquarium',
          lounge: 'Social Lounge',
          archive: 'The Archive',
          desert: 'Desert Window',
          forest: 'Forest Window',
          coast: 'Coastal Window',
        };

        const live = ['aqua', 'lounge', 'archive', 'desert', 'forest', 'coast']
          .map(
            (k) =>
              '<i data-lbgo="' +
              k +
              '" role="button" tabindex="0" aria-label="' +
              nm[k] +
              '" style="background-image:url(' +
              g[k] +
              ')"><em>' +
              nm[k] +
              '<small>Step inside</small></em></i>',
          )
          .join('');

        const soon = window.__lbSoon
          .map((x) => '<i class="s"><em>' + x[0] + '<small>Coming soon</small></em></i>')
          .join('');

        bg.innerHTML =
          '<div class="lbm"><div class="lbm-h"><b>Lookbook</b><span class="on" role="button" data-lbt="rooms">Rooms</span><span role="button" data-lbt="models">Models</span></div><div class="lbm-pane" data-p="rooms"><div class="lbm-g">' +
          live +
          soon +
          '</div></div><div class="lbm-pane" data-p="models" hidden><div class="lbm-g"><i class="s"><em>Outfit shots<small>Coming soon</small></em></i></div></div></div>';
      }
    }

    // Update the drawer tab when the visitor changes room
    const r = roomNow();

    if (r !== cur) {
      cur = r;
      if (!r) close();
      else if (document.body.classList.contains('dw-open')) render();
    }

    if (r) {
      const n = count(r.id);
      tab.querySelector('span').textContent = n ? `Scroll to shop \u00b7 ${n}` : 'Browse the shop';
      tab.classList.add('show');
    } else tab.classList.remove('show');
  }, 250);

  /* one chat button; Jay and Mia appear on hover */
  (function () {
    let fab, t;
    const cw = () => $('#cw');

    const fan = (on) => {
      const c = cw();
      if (!c) return;
      clearTimeout(t);
      if (on) c.classList.add('fan');
      else t = setTimeout(() => c.classList.remove('fan'), 500);
    };

    const iv = setInterval(() => {
      const c = cw();
      if (!c || fab) return;
      fab = document.createElement('button');
      fab.id = 'cw-fab';
      fab.type = 'button';
      fab.setAttribute('aria-label', 'Chat with Jay or Mia');

      fab.innerHTML =
        '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>';

      c.after(fab);
      fab.addEventListener('pointerenter', () => fan(true));
      fab.addEventListener('click', () => fan(!c.classList.contains('fan')));
      fab.addEventListener('focus', () => fan(true));
      c.addEventListener('pointerenter', () => fan(true), true);
      c.addEventListener('pointerleave', () => fan(false));
      fab.addEventListener('pointerleave', () => fan(false));
      clearInterval(iv);
    }, 300);
  })();

  /* retag each room intro so chips match the grid; Space Station becomes the all-products store */
  setInterval(() => {
    if (!prods().length) return;

    document.querySelectorAll('.inner [data-open]').forEach((btn) => {
      const inner = btn.closest('.inner'),
        id = btn.dataset.open;

      if (!inner || inner.dataset.dwt) return;
      inner.dataset.dwt = '1';

      const ul = inner.querySelector('.cats'),
        bl = inner.querySelector('.blurb'),
        ey = inner.querySelector('.eyebrow');

      if (id === STORE) {
        if (ey)
          ey.innerHTML = ey.innerHTML.replace(
            /(Studio \d+) \/ \d+.*/,
            '$1 / 0' + (studios().length - GALLERY.length) + ' &nbsp; Every piece',
          );
        if (bl)
          bl.textContent =
            'Every piece in one room. Drift through the whole collection, then filter by room or type.';
        if (ul)
          ul.innerHTML =
            '<li>All rooms</li><li>All types</li><li>' + prods().length + ' pieces</li>';
      } else if (id === 'lookbook') {
        if (ey)
          ey.innerHTML = ey.innerHTML.replace(
            /Studio \d+ \/ \d+/,
            'Studio 0' +
              (studios().length - GALLERY.length) +
              ' / 0' +
              (studios().length - GALLERY.length),
          );
        if (ul) ul.innerHTML = '<li>Rooms</li><li>Models</li>';
        if (bl) bl.textContent = 'Every room and outfit in one place. Pick a scene to step inside.';
      } else if (GALLERY.includes(id)) {
        if (ey) ey.innerHTML = ey.innerHTML.replace(/Studio \d+ \/ \d+/, 'Gallery &nbsp;');
        if (ul) ul.innerHTML = '<li>Gallery</li><li>No shop yet</li>';
      } else if (ul) {
        if (ey)
          ey.innerHTML = ey.innerHTML.replace(
            /\/ \d+/,
            '/ 0' + (studios().length - GALLERY.length),
          );

        const cats = [
          ...new Set(
            forRoom(id)
              .map((p) => p.cat)
              .filter(Boolean),
          ),
        ].slice(0, 4);

        if (cats.length) ul.innerHTML = cats.map((c) => '<li>' + esc(c) + '</li>').join('');
      }
    });
  }, 500);

  /* Closet: signed-in only; no real orders yet, so it shows an empty state */
  (function () {
    let el;

    function build() {
      if (el) return;

      document.body.insertAdjacentHTML(
        'beforeend',
        '<div id="cl-empty" aria-hidden="true"><div class="ce-card"><h2>Your closet</h2><p>Everything you buy lives here, with your order history. You haven\u2019t bought anything yet.</p><div class="ce-b"><button type="button" data-ce="store">Browse the store</button><button type="button" class="g" data-ce="x">Close</button></div></div></div>',
      );

      el = document.getElementById('cl-empty');

      ['wheel', 'pointerdown', 'keydown'].forEach((t) =>
        el.addEventListener(t, (e) => e.stopPropagation(), { passive: true }),
      );

      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-ce]');
        if (!b) return;
        const x = document.querySelector('[data-clx]');
        x && x.click();
        if (b.dataset.ce === 'store') setTimeout(() => goRoom(STORE), 700);
      });
    }

    setInterval(() => {
      build();

      const on =
        document.body.classList.contains('clo') && document.body.classList.contains('has-acct');

      el.classList.toggle('on', on);
      el.setAttribute('aria-hidden', on ? 'false' : 'true');
    }, 200);
  })();

  /* Lookbook gallery: scenes without a shop yet, plus a Models tab for later */
  (function () {
    let el;
    const SOON = [];
    window.__lbSoon = SOON;

    // Build the full-screen Lookbook overlay
    function build() {
      if (el) return;
      const img = window.__galImg || {};

      const rooms = GALLERY.map((id) => {
        const s = studios().find((x) => x.id === id);
        if (!s) return '';
        return `<button type="button" class="lb-t" data-lbroom="${id}"><span class="lb-im">${img[id] ? `<img alt="" src="${img[id]}">` : ''}</span><b>${esc(s.name)}</b><small>${esc(s.blurb || '')}</small><i>Step inside</i></button>`;
      }).join('');

      const soon = SOON.map(
        ([n, t]) =>
          `<div class="lb-t soon"><span class="lb-im"></span><b>${esc(n)}</b><small>${esc(t)}</small><i>Coming soon</i></div>`,
      ).join('');

      document.body.insertAdjacentHTML(
        'beforeend',
        `<section id="lb" role="dialog" aria-label="Lookbook" aria-hidden="true"><div class="lb-bar"><b>Lookbook</b><div class="lb-tabs"><button type="button" class="on" data-lbtab="rooms">Rooms</button><button type="button" data-lbtab="models">Models</button></div><button type="button" class="lb-x" data-lbx aria-label="Close">&times;</button></div><div class="lb-b"><div class="lb-pane" data-pane="rooms"><p class="lb-lead">Scenes to explore. No shop in these rooms yet. Pieces live in the shopping rooms and The Store.</p><div class="lb-g">${rooms}${soon}</div></div><div class="lb-pane" data-pane="models" hidden><p class="lb-lead">Outfits on Jay, Mia and the rest of the crew, with every piece tappable. Coming soon.</p><div class="lb-g"><div class="lb-t soon"><span class="lb-im"></span><b>Outfit shots</b><small>Characters wearing real pieces from the shop</small><i>Coming soon</i></div></div></div></div></section>`,
      );

      el = document.getElementById('lb');

      ['wheel', 'touchstart', 'touchmove', 'pointerdown'].forEach((t) =>
        el.addEventListener(t, (e) => e.stopPropagation(), { passive: true }),
      );

      // Clicks inside the Lookbook: close, switch tab or enter a room
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-lbx]')) {
          shut();
          return;
        }

        const t = e.target.closest('[data-lbtab]');

        if (t) {
          el.querySelectorAll('[data-lbtab]').forEach((b) => b.classList.toggle('on', b === t));

          el.querySelectorAll('.lb-pane').forEach(
            (p) => (p.hidden = p.dataset.pane !== t.dataset.lbtab),
          );

          return;
        }

        const r = e.target.closest('[data-lbroom]');

        if (r) {
          const id = r.dataset.lbroom;
          const inLb = lbRoom();
          shut();
          setTimeout(() => goRoom(id), inLb ? 2200 : 250);
        }
      });

      // Keyboard controls for opening and leaving the Lookbook
      addEventListener(
        'keydown',
        (e) => {
          if (document.body.classList.contains('mdl-open')) return;

          if (!document.body.classList.contains('lb-open')) {
            const x = RP().ctx && RP().ctx();
            const li = studios().findIndex((s) => s.id === 'lookbook') + 1;

            if (
              e.key === 'Enter' &&
              x &&
              x.live &&
              li &&
              x.openIdx === li &&
              !x.entered &&
              !document.body.classList.contains('cat') &&
              !document.body.classList.contains('clo') &&
              !(e.target && e.target.closest && e.target.closest('#tr,#cw,#chat,input,textarea'))
            ) {
              e.preventDefault();
              e.stopImmediatePropagation();
            }

            return;
          }

          if (e.key === 'Escape') {
            e.preventDefault();
            e.stopImmediatePropagation();
            shut();
            return;
          }

          if (e.key === 'Tab') return;
          if (!(e.target && e.target.closest && e.target.closest('#lb')))
            e.stopImmediatePropagation();
        },
        true,
      );
    }

    const lbPage = () => !!document.querySelector('#studio.open[data-style="lookbook"]');

    // True when the visitor is viewing the Lookbook room or page
    const lbRoom = () => {
      if (lbPage()) return true;
      const x = RP().ctx && RP().ctx();
      return !!(
        x &&
        x.live &&
        x.openIdx &&
        (x.entered || document.body.classList.contains('inroom')) &&
        (studios()[x.openIdx - 1] || {}).id === 'lookbook'
      );
    };

    // True when the visitor is inside any 3D room
    const sceneRoom = () => {
      const x = RP().ctx && RP().ctx();
      return !!(
        x &&
        x.live &&
        x.openIdx &&
        x.entered &&
        (studios()[x.openIdx - 1] || {}).id !== 'lookbook'
      );
    };

    // Show the Lookbook overlay
    function show() {
      build();
      close();
      el.scrollTop = 0;
      el.classList.toggle('lt', !sceneRoom());
      document.body.classList.add('lb-open');
      el.setAttribute('aria-hidden', 'false');
    }

    // Hide the Lookbook overlay and step back out of its room
    function shut() {
      const was = document.body.classList.contains('lb-open');
      document.body.classList.remove('lb-open');
      el && el.setAttribute('aria-hidden', 'true');
      if (was && lbRoom())
        setTimeout(() => {
          const c = document.querySelector('[data-close]');
          if (lbPage() && c) c.click();
          else
            document.body.dispatchEvent(
              new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
            );
        }, 60);
    }

    // Add the Store link to the top navigation once the page is ready
    setInterval(() => {
      if (!el && studios().length && window.__galImg) build();
      const nav = $('#topnav');

      if (nav && !nav.querySelector('[data-storenav]')) {
        const c = nav.querySelector('[data-catopen]');
        const a = document.createElement('a');
        a.href = '#';
        a.setAttribute('data-storenav', '');
        a.textContent = 'The Store';
        c ? c.before(a) : nav.appendChild(a);
      }

      if (nav && !nav.querySelector('[data-lookbook]')) {
        const c = nav.querySelector('[data-catopen]');
        const a = document.createElement('a');
        a.href = '#';
        a.setAttribute('data-lookbook', '');
        a.textContent = 'Lookbook';
        c ? c.after(a) : nav.appendChild(a);
      }
    }, 400);

    // Handle the Lookbook tabs shown outside the overlay
    document.addEventListener(
      'click',
      (e) => {
        const tb = e.target.closest && e.target.closest('[data-lbt]');

        if (tb) {
          e.preventDefault();
          e.stopPropagation();
          const m = tb.closest('.lbm');
          m.querySelectorAll('[data-lbt]').forEach((b) => b.classList.toggle('on', b === tb));

          m.querySelectorAll('.lbm-pane').forEach(
            (q) => (q.hidden = q.dataset.p !== tb.dataset.lbt),
          );

          return;
        }

        const go = e.target.closest && e.target.closest('[data-lbgo]');

        if (go) {
          e.preventDefault();
          e.stopPropagation();
          goRoom(go.dataset.lbgo);
          return;
        }

        const lbo = e.target.closest && e.target.closest('[data-open="lookbook"]');

        if (lbo) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        const s = e.target.closest && e.target.closest('[data-storenav]');

        if (s) {
          e.preventDefault();
          e.stopPropagation();
          shut();
          goRoom(STORE);
          return;
        }

        const a = e.target.closest && e.target.closest('[data-lookbook]');

        if (a) {
          e.preventDefault();
          e.stopPropagation();
          show();
        }
      },
      true,
    );

    window.__lb = { show, shut };
  })();

  window.__dw = {
    goRoom,
    open,
    close,
    state: () => ({ open: document.body.classList.contains('dw-open'), room: cur && cur.id }),
  };
})();

/* Guide tour (spotlight walkthrough) + visual-only account card. Reads window.__rp, window.__dw, window.__chat. */
(() => {
  const $ = (s) => document.querySelector(s);

  // Local storage that fails quietly in private browsing
  const LS = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {
        /* ignore */
      }
    },
    del(k) {
      try {
        localStorage.removeItem(k);
      } catch {
        /* ignore */
      }
    },
  };

  const esc = (s) =>
    String(s).replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );

  const G = { jay: { name: 'Jay', acc: '#7fd8ff' }, mia: { name: 'Mia', acc: '#ff8fd0' } };
  let guide = LS.get('rp-guide');
  if (!G[guide]) guide = Math.random() < 0.5 ? 'jay' : 'mia';

  const face = (id) => {
    const i = document.querySelector(`#cw .cw-c[data-pick="${id}"] img`);
    return i ? i.src : '';
  };

  const faceHTML = (id) => `<span class="tr-face"><img alt="" src="${face(id)}"></span>`;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const ctx = () => (window.__rp && window.__rp.ctx && window.__rp.ctx()) || {};

  const user = () => {
    try {
      return JSON.parse(LS.get('rp-user') || 'null');
    } catch {
      return null;
    }
  };

  const bootUp = () => {
    const b = $('#boot');
    return b && !b.classList.contains('gone') && !document.body.classList.contains('live');
  };

  const goOn = () =>
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));

  /* ---------------- account card (visual only) ---------------- */
  let lg,
    toast,
    lgMode = 'in';

  // Build the sign in and create account card
  function buildLogin() {
    if (lg) return;

    // Markup for the account card
    document.body.insertAdjacentHTML(
      'beforeend',
      `
 <div id="lg" role="dialog" aria-modal="true" aria-label="Account"><div class="lg-card">
  <button class="lg-x" type="button" data-lgx aria-label="Close">&times;</button>
  <h2>Restore Point</h2><p class="lg-s">Sign in to save your closet and bag.</p>
  <div class="lg-tabs"><button type="button" data-m="in" class="on">Sign in</button><button type="button" data-m="up">Create account</button></div>
  <form novalidate>
   <input type="text" name="nm" placeholder="First name" autocomplete="given-name" hidden>
   <input type="email" name="em" placeholder="Email" autocomplete="email">
   <input type="password" name="pw" placeholder="Password" autocomplete="current-password">
   <p class="lg-err" role="alert"></p>
   <button class="lg-go" type="submit">Sign in</button>
  </form>
  <div class="lg-or">or</div>
  <div class="lg-soc"><button type="button" data-soc="Google">Google</button><button type="button" data-soc="Apple">Apple</button></div>
  <button class="lg-guest" type="button" data-guest>Continue as guest</button>
  <p class="lg-note">Prototype: accounts aren't connected to a server yet, so nothing is stored beyond this device.</p>
 </div></div><div id="lg-toast" role="status"></div>`,
    );

    lg = $('#lg');
    toast = $('#lg-toast');
    const f = lg.querySelector('form');

    // Stop key, pointer and wheel events reaching the scene behind the card
    ['keydown', 'keyup', 'pointerdown', 'pointerup', 'mousedown', 'touchstart', 'wheel'].forEach(
      (t) =>
        lg.addEventListener(
          t,
          (e) => {
            if (t === 'keydown' && e.key === 'Escape') {
              e.preventDefault();
              closeLogin();
            }

            e.stopPropagation();
          },
          { passive: t === 'wheel' || t === 'touchstart' },
        ),
    );

    // Clicks on the card: close, switch mode or continue as a guest
    lg.addEventListener('click', (e) => {
      e.stopPropagation();

      if (e.target === lg || e.target.closest('[data-lgx]')) {
        closeLogin();
        return;
      }

      const m = e.target.closest('[data-m]');

      if (m) {
        setMode(m.dataset.m);
        return;
      }

      const s = e.target.closest('[data-soc]');

      if (s) {
        err(s.dataset.soc + ' sign-in isn\u2019t connected in the prototype yet.');
        return;
      }

      if (e.target.closest('[data-guest]')) {
        closeLogin();
        say('Browsing as a guest');
        if (bootUp()) goOn();
      }
    });

    // Check the form before signing in (demo only, nothing is sent to a server)
    f.addEventListener('submit', (e) => {
      e.preventDefault();

      const em = f.em.value.trim(),
        pw = f.pw.value,
        nm = f.nm.value.trim();

      if (lgMode === 'up' && !nm) return err('Add your first name.');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return err('That email doesn\u2019t look right.');
      if (pw.length < 6) return err('Password needs at least 6 characters.');

      const name =
        lgMode === 'up'
          ? nm
          : em
              .split('@')[0]
              .replace(/[._-]+/g, ' ')
              .replace(/^./, (c) => c.toUpperCase());

      LS.set('rp-user', JSON.stringify({ name, email: em }));
      if (lgMode === 'in' && !pendingTour && !LS.get('rp-seen')) LS.set('rp-seen', 'known');
      f.pw.value = '';
      closeLogin();
      acct();
      say(lgMode === 'up' ? `Account created, ${name} (prototype)` : `Welcome back, ${name}`);
      if (bootUp()) goOn();
    });
  }

  function err(t) {
    lg.querySelector('.lg-err').textContent = t;
  }

  // Switch the form between sign in and create account
  function setMode(m) {
    lgMode = m;
    const f = lg.querySelector('form');
    lg.querySelectorAll('[data-m]').forEach((b) => b.classList.toggle('on', b.dataset.m === m));
    f.nm.hidden = m !== 'up';
    f.pw.autocomplete = m === 'up' ? 'new-password' : 'current-password';
    f.querySelector('.lg-go').textContent = m === 'up' ? 'Create account' : 'Sign in';
    err('');
  }

  // Show the account card and focus the first field
  function openLogin(m) {
    buildLogin();
    setMode(m || 'in');
    lg.classList.add('on');

    setTimeout(() => {
      const f = lg.querySelector('form');
      (lgMode === 'up' ? f.nm : f.em).focus();
    }, 60);
  }

  function closeLogin() {
    if (lg) lg.classList.remove('on');
  }

  function say(t) {
    buildLogin();
    toast.textContent = t;
    toast.classList.add('on');
    clearTimeout(say.t);
    say.t = setTimeout(() => toast.classList.remove('on'), 2600);
  }

  // Show the signed-in name, or a sign in link, in the header
  function acct() {
    const tl = $('#tl');
    if (!tl) return;
    let a = $('#acct');

    if (!a) {
      a = document.createElement('span');
      a.id = 'acct';
      a.setAttribute('role', 'button');
      a.tabIndex = 0;
      tl.appendChild(a);

      const act = () => {
        const u = user();
        if (u) {
          LS.del('rp-user');
          acct();
          say('Signed out');
        } else openLogin('in');
      };

      a.addEventListener('click', (e) => {
        e.preventDefault();
        act();
      });

      a.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.stopPropagation();
          act();
        }
      });
    }

    document.body.classList.toggle('has-acct', !!user());
    const u = user();
    a.textContent = u ? `Hi, ${u.name} \u00b7 Sign out` : 'Guest \u00b7 Sign in';
  }

  /* sign-in link on the spinning-logo boot screen */
  function bootLink() {
    const b = $('#boot'),
      p = $('#press');

    if (!b || !p || $('#bootlogin')) return;

    p.insertAdjacentHTML(
      'afterend',
      '<div id="bootlogin"><button type="button">Sign in or create account</button><span>or press any key to browse as a guest</span></div>',
    );

    const w = $('#bootlogin');
    ['pointerdown', 'keydown'].forEach((t) => w.addEventListener(t, (e) => e.stopPropagation()));

    w.querySelector('button').addEventListener('click', (e) => {
      e.stopPropagation();
      openLogin('in');
    });
  }

  /* ---------------- guide on the spinning-logo screen ---------------- */
  let pendingTour = false,
    answered = false,
    bg = null,
    asked = false,
    bgDone = false;

  // Offer a guide on the loading screen
  function bootGuide() {
    const b = $('#boot');

    if (!bootUp()) {
      asked = false;
      return;
    }

    if (asked || !b || !b.classList.contains('showlogo') || !face('jay') || !face('mia')) return;
    asked = true;
    bgDone = false;

    {
      const old = $('#bootguide');
      old && old.remove();
    }

    const one = (id, side) => {
      const g = G[id];
      return `<div class="bg-c ${side}" data-who="${id}" style="--acc:${g.acc}"><div class="bg-fig"><img alt="" src="${face(id)}"></div>
  <div class="bg-bub" role="dialog" aria-label="${g.name}"><b>${g.name}</b><p>Hey, I\u2019m ${g.name}! Fancy a quick tour?</p>
  <div class="bg-b"><button type="button" class="tr-b" data-q="yes">Yes, show me around</button><button type="button" class="tr-b g" data-q="no">No, I\u2019ll browse</button></div></div></div>`;
    };

    b.insertAdjacentHTML(
      'beforeend',
      `<div id="bootguide">${one('jay', 'l')}${one('mia', 'r')}</div>`,
    );

    bg = $('#bootguide');
    b.classList.add('qpend');
    ['pointerdown', 'keydown'].forEach((t) => bg.addEventListener(t, (e) => e.stopPropagation()));

    bg.addEventListener('click', (e) => {
      const q = e.target.closest('[data-q]');
      if (q) answer(q.dataset.q, q.closest('.bg-c').dataset.who);
    });

    setTimeout(() => {
      const y = bg && bg.querySelector(`.bg-c[data-who="${guide}"] [data-q=yes]`);
      y && y.focus({ preventScroll: true });
    }, 700);
  }

  // Record which guide was picked, or that the tour was declined
  function answer(a, who) {
    if (bgDone || !bg) return;
    bgDone = true;
    answered = true;
    who = G[who] ? who : guide;
    const g = G[who];

    bg.querySelectorAll('.bg-c').forEach((c) => {
      if (c.dataset.who !== who || (a === 'no' && false)) return;
    });

    const mine = bg.querySelector(`.bg-c[data-who="${who}"]`),
      other = bg.querySelector(`.bg-c:not([data-who="${who}"])`),
      bub = mine.querySelector('.bg-bub');

    if (a === 'yes') {
      guide = who;
      LS.set('rp-guide', who);
      pendingTour = true;
      bub.innerHTML = `<b>${g.name}</b><p>Nice. Follow me!</p>`;
      other && other.classList.add('gone');
    } else {
      LS.set('rp-seen', 'known');
      bub.innerHTML = `<b>${g.name}</b><p>All good. Shout in the chat button if you need me.</p>`;
      other && other.classList.add('gone');
    }

    setTimeout(() => {
      const b = $('#boot');
      b && b.classList.remove('qpend');
      bg.classList.add('out');
      setTimeout(() => bg && bg.remove(), 600);
    }, 1500);
  }

  // until the question is answered, the logo screen can't be dismissed (Enter means yes)
  ['keydown', 'pointerdown'].forEach((t) =>
    addEventListener(
      t,
      (e) => {
        const b = $('#boot');
        if (!b || !b.classList.contains('qpend') || bgDone) return;
        if (e.target.closest && e.target.closest('#bootguide')) return;
        e.stopImmediatePropagation();

        if (t === 'keydown' && e.key === 'Enter') {
          answer('yes');
          return;
        }

        if (bg) {
          bg.classList.remove('nudge');
          void bg.offsetWidth;
          bg.classList.add('nudge');
        }
      },
      true,
    ),
  );

  /* ---------------- guide tour ---------------- */
  let tr,
    spot,
    card,
    idx = 0,
    steps = [],
    running = false,
    busy = false;

  // Screen position of an element, only if it is actually visible
  const rectOf = (sel) => {
    const e = typeof sel === 'function' ? sel() : $(sel);
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return r.width > 4 &&
      r.height > 4 &&
      r.bottom > 0 &&
      r.right > 0 &&
      r.top < innerHeight &&
      r.left < innerWidth
      ? r
      : null;
  };

  const inRoom = () => {
    const c = ctx();
    return !!(c.openIdx && c.entered);
  };

  // Travel to a room and wait until the visitor has arrived
  async function enterRoom(id) {
    if (!window.__dw) return;
    window.__dw.goRoom(id);
    const t0 = performance.now();

    while (performance.now() - t0 < 14000) {
      await wait(300);
      const c = ctx();
      if (c.openIdx && c.entered && $('#dw-tab.show')) break;
    }

    await wait(500);
  }

  // Close the catalogue or closet overlay if one is open
  async function closeOv() {
    const bd = document.body.classList;
    if (!(bd.contains('cat') || bd.contains('clo'))) return;
    const c = document.querySelector(bd.contains('clo') ? '[data-clx]' : '[data-catx]');
    if (c) c.click();
    await wait(500);

    if (bd.contains('cat') || bd.contains('clo')) {
      window.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }),
      );

      await wait(700);
    }
  }

  // Open an overlay and wait for it to appear
  async function openOv(sel, cls) {
    await closeOv();
    const e = $(sel);
    if (e) e.click();
    const t0 = performance.now();
    while (performance.now() - t0 < 4000 && !document.body.classList.contains(cls)) await wait(150);
    await wait(900);
  }

  // Build the list of tour steps to suit where the visitor is
  function mkSteps() {
    const g = G[guide].name,
      mia = guide === 'mia';

    const room = inRoom(),
      acc = !!user();

    const s = [];

    s.push({
      t: `Hey, it's ${g}! Let's take a lap. Nothing long, I promise.`,
      btn: 'Go',
      pos: 'br',
      dim: true,
    });

    // Steps used when the tour starts outside a room
    if (!room) {
      const sp = document.querySelector('#split.on');

      if (sp) {
        s.push({
          t: 'Two ways in. This one is Shop by theme: six worlds you can step inside, each with its own look and music.',
          target: '#split .sp-t',
          pos: 'br',
        });

        s.push({
          t: 'And this is Shop the catalogue: every piece in one place, by season or type.',
          target: '#split .sp-c',
          pos: 'bl',
        });

        s.push({
          t: 'Let\u2019s start with the themes.',
          btn: 'Take me in',
          pos: 'br',
          act: async () => {
            const b = document.querySelector('#split [data-split="theme"]');
            b && b.click();
            const t0 = performance.now();
            while (performance.now() - t0 < 4000 && document.querySelector('#split.on'))
              await wait(150);
            await wait(900);
          },
        });
      }

      s.push({
        t: 'These are the rooms. Six themed ones, The Store with the lot, then the Lookbook. Tap one, or just scroll.',
        target: '#list',
        pos: 'mr',
        pre: closeOv,
      });

      s.push({
        t: 'The Catalogue button lives up here whenever you want every piece by season or type.',
        target: '#topnav [data-catopen]',
        pos: 'tr',
      });

      if (acc) {
        s.push({
          t: 'Your Closet. Everything you buy lives here.',
          target: '#topnav [data-closet]',
          pos: 'tr',
          btn: 'Open it',
          pre: closeOv,
          act: () => openOv('[data-closet]', 'clo'),
        });

        s.push({
          t: 'Nothing in there yet. Your orders land here after your first buy.',
          pos: 'bl',
          spot: false,
        });
      }

      s.push({
        t: 'Right, let\u2019s go inside one.',
        btn: 'Take me in',
        pos: 'br',
        pre: closeOv,
        act: async () => {
          await enterRoom('day');
        },
      });
    }

    s.push({
      t: 'Every room has its own look and its own soundtrack.',
      target: '.inner',
      pos: 'mr',
      pre: closeOv,
    });

    // Tour step: open the shop drawer
    s.push({
      t: 'Scroll and the clothes slide up. Tap any piece to take a closer look.',
      pos: 'bl',
      btn: 'Next',
      pre: async () => {
        window.__dw.open();
        await wait(1200);
      },
    });

    // Tour step: offer The Store, which lists every piece
    s.push({
      t: 'Rooms only show what suits their vibe. Want the full wardrobe? Try The Store.',
      pos: 'bl',
      btn: 'Take me there',
      pre: async () => {
        window.__dw.close();
        await wait(500);
      },
      act: async () => {
        window.__dw.goRoom('space');
        const t0 = performance.now();

        while (performance.now() - t0 < 14000) {
          await wait(300);
          const c = ctx();
          if (c.entered && window.__dw.state().room === 'space') break;
        }

        await wait(600);
        window.__dw.open();
        await wait(1200);
      },
    });

    s.push({
      t: 'This is everything. Filter by room, type or size, and sort it how you like.',
      pos: 'bl',
    });

    // Tour step: how to leave a room
    s.push({
      t: 'Esc or Back gets you out of a room. Tap the logo any time to go home.',
      target: '#logo',
      pos: 'tl',
      pre: async () => {
        window.__dw.close();
        await wait(900);
      },
    });

    // Final tour step
    s.push({
      end: true,
      pos: 'br',
      dim: true,
      t: acc
        ? `That's the tour! I'm in the chat button if you get stuck.`
        : mia
          ? `That's the tour! I'm in the chat button if you need me. Want an account so your orders have a closet to live in?`
          : `That's the tour! I'm in the chat button if you get stuck. Want an account so your orders have a closet to live in?`,
    });

    return s;
  }

  // Create the tour spotlight and speech bubble
  function buildTour() {
    if (tr) return;

    document.body.insertAdjacentHTML(
      'beforeend',
      '<div id="tr" role="dialog" aria-label="Guide tour"><div id="tr-spot"></div><div class="tr-card" id="tr-card"></div></div>',
    );

    tr = $('#tr');
    spot = $('#tr-spot');
    card = $('#tr-card');

    ['wheel', 'touchmove'].forEach((t) =>
      tr.addEventListener(
        t,
        (e) => {
          e.preventDefault();
          e.stopPropagation();
        },
        { passive: false },
      ),
    );

    ['pointerdown', 'click'].forEach((t) => tr.addEventListener(t, (e) => e.stopPropagation()));

    card.addEventListener('click', (e) => {
      const a = e.target.closest('[data-a]');
      if (!a || busy) return;
      const k = a.dataset.a;
      if (k === 'next') next();
      else if (k === 'skip') end('skipped');
      else if (k === 'acct') {
        end('toured');
        setTimeout(() => openLogin('up'), 250);
      } else if (k === 'later') end('toured');
    });

    addEventListener(
      'keydown',
      (e) => {
        if (!running || !e.isTrusted) return;

        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopImmediatePropagation();
          end('skipped');
          return;
        }

        if (
          (e.key === 'Enter' || e.key === 'ArrowRight' || e.key === ' ') &&
          !busy &&
          !(steps[idx] && steps[idx].end)
        ) {
          e.preventDefault();
          e.stopImmediatePropagation();
          next();
          return;
        }

        if (e.key !== 'Tab') e.stopImmediatePropagation();
      },
      true,
    );

    addEventListener('resize', () => {
      if (running) place();
    });
  }

  // Start the tour with the chosen guide
  function start(who) {
    if (running) return;
    if (who && G[who]) guide = who;
    LS.set('rp-guide', guide);
    closeLogin();
    hideAsk();

    if (window.__chat && window.__chat.close)
      try {
        window.__chat.close();
      } catch {
        /* ignore */
      }

    buildTour();
    steps = mkSteps();
    idx = 0;
    running = true;
    busy = false;
    card.classList.add('rise');
    setTimeout(() => card.classList.remove('rise'), 900);
    document.body.classList.add('tr-on');
    card.style.setProperty('--acc', G[guide].acc);
    show();
  }

  // Run the action for this step and move to the next one
  async function next() {
    const s = steps[idx];
    busy = true;
    render();

    try {
      if (s && s.act) await s.act();
    } catch {
      /* ignore */
    }

    busy = false;
    idx++;
    if (idx >= steps.length) return end('toured');
    show();
  }

  // Finish or abandon the tour
  function end(flag) {
    running = false;
    document.body.classList.remove('tr-on');

    if (window.__dw)
      try {
        window.__dw.close();
      } catch {
        /* ignore */
      }

    LS.set('rp-seen', flag === 'skipped' ? 'known' : 'toured');
  }

  // Prepare and display the current step
  async function show() {
    const s = steps[idx];
    render();

    if (s && s.pre) {
      busy = true;
      render();

      try {
        await s.pre();
      } catch {
        /* ignore */
      }

      busy = false;
      if (!running) return;
      render();
    }

    await wait(450);
    if (running) place();
  }

  // Draw the guide and their message
  function render() {
    const s = steps[idx];
    if (!s) return;
    const g = G[guide];
    const last = !!s.end;

    card.innerHTML = `<div class="tr-fig"><img alt="" src="${face(guide)}"></div><div class="tr-bub"><div class="tr-t"><b>${esc(g.name)}</b>${esc(s.t)}</div>
 <div class="tr-bt">${last ? (user() ? '<button type="button" class="tr-b" data-a="later">Done</button>' : '<button type="button" class="tr-b" data-a="acct">Create an account</button><button type="button" class="tr-b g" data-a="later">Maybe later</button>') : `<button type="button" class="tr-b" data-a="next"${busy ? ' disabled' : ''}>${busy ? '\u2026' : esc(s.btn || 'Next')}</button><span class="sp">${idx + 1}/${steps.length}</span><button type="button" class="tr-b g" data-a="skip">Skip</button>`}</div></div>`;

    card.dataset.side = (s.pos || 'br').slice(-1) === 'l' ? 'l' : 'r';
    place();
  }

  // Place the bubble next to its target without leaving the screen
  function place() {
    const s = steps[idx];
    if (!s || !card) return;
    const r = s.target && s.spot !== false ? rectOf(s.target) : null;

    const cw = card.offsetWidth || 360,
      ch = card.offsetHeight || 170,
      m = 14;

    const pos = s.pos || 'br',
      v = pos[0],
      h = pos[1];

    tr.classList.toggle('nospot', !r);

    if (r) {
      tr.classList.remove('dim');
      const pad = 8;
      spot.style.left = r.left - pad + 'px';
      spot.style.top = r.top - pad + 'px';
      spot.style.width = r.width + pad * 2 + 'px';
      spot.style.height = r.height + pad * 2 + 'px';
    } else {
      tr.classList.toggle('dim', !!s.dim);
      spot.style.left = spot.style.top = '50%';
      spot.style.width = spot.style.height = '0px';
    }

    const tgt = s.target ? rectOf(s.target) : null;
    let x = h === 'l' ? m : innerWidth - cw - m;

    let y =
      v === 't'
        ? tgt
          ? tgt.bottom + 20
          : m
        : v === 'b'
          ? innerHeight - ch - m
          : Math.max(
              m,
              Math.min(
                innerHeight - ch - m,
                (tgt ? tgt.top + tgt.height / 2 : innerHeight / 2) - ch / 2,
              ),
            );

    if (v === 't' && y + ch > innerHeight - m) y = innerHeight - ch - m;
    card.style.left = Math.round(Math.max(m, x)) + 'px';
    card.style.top = Math.round(Math.max(m, y)) + 'px';
  }

  /* ---------------- "Shopped here before?" ---------------- */
  let ask;

  function buildAsk() {
    if (ask) return;

    document.body.insertAdjacentHTML(
      'beforeend',
      '<div id="tr-ask" role="dialog" aria-label="Guide"></div>',
    );

    ask = $('#tr-ask');

    ['pointerdown', 'keydown', 'wheel'].forEach((t) =>
      ask.addEventListener(t, (e) => e.stopPropagation(), { passive: true }),
    );

    ask.addEventListener('click', (e) => {
      const a = e.target.closest('[data-a]');
      if (!a) return;

      if (a.dataset.a === 'no') {
        start();
      } else if (a.dataset.a === 'yes') {
        LS.set('rp-seen', 'known');
        ask.innerHTML = `<div class="tr-top">${faceHTML(guide)}<div class="tr-t"><b>${G[guide].name}</b>Great, enjoy! I'm in the chat button if you ever need me.</div></div>`;
        setTimeout(hideAsk, 2600);
      }
    });
  }

  // Ask whether the visitor wants a tour
  function showAsk() {
    buildAsk();
    const g = G[guide];
    ask.style.setProperty('--acc', g.acc);
    ask.innerHTML = `<div class="tr-top">${faceHTML(guide)}<div class="tr-t"><b>${g.name}</b>Shopped here before?</div></div><div class="tr-bt"><button type="button" class="tr-b" data-a="yes">Yes, I\u2019m good</button><button type="button" class="tr-b g" data-a="no">No, show me around</button></div>`;
    document.body.classList.add('tr-ask');
    const f = $('#cw-fab');
    f && f.classList.add('pulse');
  }

  function hideAsk() {
    document.body.classList.remove('tr-ask');
    const f = $('#cw-fab');
    f && f.classList.remove('pulse');
  }

  /* ---------------- wiring ---------------- */
  let askTimer = 0;

  setInterval(() => {
    acct();
    bootLink();
    bootGuide();

    if (pendingTour && document.body.classList.contains('live') && !bootUp() && !running) {
      pendingTour = false;
      setTimeout(() => start(), 1400);
    }

    // chat panel gets a "Show me around" button
    const b = $('#chat .ch-b');

    if (b && !b.querySelector('[data-tour]')) {
      const t = document.createElement('button');
      t.type = 'button';
      t.dataset.tour = '1';
      t.textContent = 'Tour';
      t.title = 'Show me around';

      t.addEventListener('click', () => {
        const n = ($('#chat .ch-t') || {}).textContent || '';
        start(/mia/i.test(n) ? 'mia' : /jay/i.test(n) ? 'jay' : undefined);
      });

      b.insertBefore(t, b.firstChild);
    }

    const live = document.body.classList.contains('live') && !bootUp();

    if (
      live &&
      !LS.get('rp-seen') &&
      !answered &&
      !pendingTour &&
      !running &&
      !document.body.classList.contains('tr-ask') &&
      !(lg && lg.classList.contains('on')) &&
      $('#cw-fab') &&
      face(guide)
    ) {
      askTimer += 500;
      if (askTimer >= 3500) showAsk();
    }
  }, 500);

  // Functions that other scripts can call to control the tour
  window.__tour = {
    start,
    openLogin,
    reset: () => {
      LS.del('rp-seen');
      LS.del('rp-user');
      askTimer = 0;
    },
  };
})();

/* Version B add-on 3: search, wishlist, size guide, phone menu, boot skip. Reads window.__rp / window.__pz / window.__dw. */
(() => {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];

  const RP = () => window.__rp || {};
  const prods = () => RP().prods || [];
  const studios = () => RP().studios || [];

  const nameOf = (id) => {
    const s = studios().find((x) => x.id === id);
    return (s && s.name) || (RP().stn || {})[id] || id;
  };

  const esc = (s) =>
    String(s).replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );

  // Local storage that fails quietly, used by search and wishlist
  const LS = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {
        /* ignore */
      }
    },
  };

  const byId = (id) => prods().find((p) => p.id === id);
  const ctx = () => (RP().ctx && RP().ctx()) || {};
  const GALLERY = ['aqua', 'lounge', 'archive', 'desert', 'forest', 'coast'];

  /* ---------------- wishlist state ---------------- */
  let wish = [];

  try {
    wish = JSON.parse(LS.get('rp-wish') || '[]');
    if (!Array.isArray(wish)) wish = [];
  } catch {
    wish = [];
  }

  const has = (id) => wish.includes(id);

  function saveWish() {
    LS.set('rp-wish', JSON.stringify(wish));
    paintWish();
  }

  // Add or remove a piece from the wishlist
  function toggleWish(id) {
    const p = byId(id);
    if (!p) return;

    if (has(id)) {
      wish = wish.filter((x) => x !== id);
      toast('Removed from your wishlist');
    } else {
      wish.unshift(id);
      toast('Saved to your wishlist');
    }

    saveWish();
    if (wl && document.body.classList.contains('wl-open')) renderWish();
  }

  // Update every heart button to match the wishlist
  function paintWish() {
    $$('[data-wish]:not(.pp-wish)').forEach((b) => {
      const on = has(b.dataset.wish);
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? '\u2665' : '\u2661';
    });

    $$('[data-wlcount]').forEach((n) => {
      n.textContent = wish.length ? ` (${wish.length})` : '';
    });
  }

  let toastT;

  // Show a short pop-up message
  function toast(msg) {
    let t = $('#rp-toast');

    if (!t) {
      document.body.insertAdjacentHTML(
        'beforeend',
        '<div id="rp-toast" role="status" aria-live="polite"></div>',
      );

      t = $('#rp-toast');
    }

    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('on'), 1900);
  }

  function thumb(p) {
    const im = p.imgs && p.imgs[0];
    if (typeof im === 'string' && im) return `<img alt="" loading="lazy" src="${im}">`;
    const sv = document.querySelector(`#cl-items .ci[data-p="${p.id}"] svg`);
    return sv ? sv.outerHTML : '';
  }

  const heart = (id) =>
    `<span class="wl-h${has(id) ? ' on' : ''}" data-wish="${esc(id)}" role="button" tabindex="0" aria-label="Save to wishlist" aria-pressed="${has(id)}">${has(id) ? '\u2665' : '\u2661'}</span>`;

  /* ---------------- open a product from anywhere ---------------- */
  function openProduct(id) {
    const p = byId(id);
    if (!p) return;
    closeAll();
    const x = ctx();
    const cur = x.live && x.openIdx && x.entered ? (studios()[x.openIdx - 1] || {}).id : null;

    const show = () => {
      try {
        window.__pz && window.__pz.card(id);
      } catch {
        /* ignore */
      }
    };

    if (
      cur === p.st ||
      (cur &&
        !GALLERY.includes(cur) &&
        cur !== 'lookbook' &&
        document.body.classList.contains('inroom') &&
        cur === p.st)
    ) {
      setTimeout(show, 200);
      return;
    }

    window.__dw && window.__dw.goRoom(p.st);
    const t0 = performance.now();

    const wait = () => {
      const y = ctx();
      const now = y.live && y.openIdx && y.entered ? (studios()[y.openIdx - 1] || {}).id : null;

      if (now === p.st && (window.__rvE || 1) >= 0.9) {
        setTimeout(show, 900);
        return;
      }

      if (performance.now() - t0 > 14000) {
        show();
        return;
      }

      setTimeout(wait, 350);
    };

    setTimeout(wait, 900);
  }

  /* ---------------- overlays shell ---------------- */
  let sr,
    wl,
    sg,
    shared = null;

  const shareBase = () => location.href.split('#')[0];
  const shareCode = (ids) => ids.join('.');
  const shareLink = (ids) => shareBase() + '#wl=' + shareCode(ids);

  function parseShare(str) {
    str = String(str || '').trim();
    const m = /wl=([^&\s]+)/.exec(str);
    const raw = m ? decodeURIComponent(m[1]) : str;
    return raw.split(/[.,\s]+/).filter((id) => id && byId(id));
  }

  // Copy text to the clipboard and report the result
  function copyText(t, ok) {
    try {
      navigator.clipboard.writeText(t).then(
        () => toast(ok),
        () => toast('Could not copy'),
      );
    } catch {
      toast('Could not copy');
    }
  }

  // Words shoppers might type, mapped to the words used in the catalogue
  const SYN = {
    jeans: 'denim',
    jean: 'denim',
    pants: 'trousers',
    pant: 'trousers',
    cargo: 'trousers',
    shoes: 'footwear',
    shoe: 'footwear',
    boots: 'footwear',
    boot: 'footwear',
    hat: 'headwear',
    hats: 'headwear',
    beanie: 'headwear',
    cap: 'headwear',
    bag: 'bags',
    purse: 'bags',
    watch: 'watches',
    camera: 'retro tech',
    phone: 'retro tech',
    tech: 'retro tech',
    gadget: 'retro tech',
    coat: 'jackets',
    jacket: 'jackets',
    top: 'tops',
    shirt: 'tops',
    tee: 'tops',
    skirt: 'skirts',
    belt: 'accessories',
    charm: 'accessories',
  };

  function hay(p) {
    const c = (p.cat || '').toLowerCase();
    return `${p.name} ${p.cat || ''} ${nameOf(p.st)} ${Object.entries(SYN)
      .filter(([, v]) => v === c)
      .map(([k]) => k)
      .join(' ')}`.toLowerCase();
  }

  function norm(w) {
    return w.replace(/[^a-z0-9]/g, '');
  }

  // Find products that match the search words and category
  function runSearch(q, cat) {
    const toks = q.toLowerCase().split(/\s+/).map(norm).filter(Boolean);
    let list = prods().filter((p) => !cat || p.cat === cat);

    if (toks.length) {
      list = list.filter((p) => {
        const words = hay(p)
          .split(/[^a-z0-9]+/)
          .filter(Boolean);

        const c = (p.cat || '').toLowerCase();
        return toks.every((t) => {
          const s = t.replace(/s$/, '');
          if (words.some((w) => w.startsWith(t) || w === s || w === s + 's')) return true;
          const m = SYN[t] || SYN[s];
          return m ? c.includes(m) : false;
        });
      });

      list.sort((a, b) => {
        const an = a.name.toLowerCase().startsWith(toks[0]) ? 0 : 1,
          bn = b.name.toLowerCase().startsWith(toks[0]) ? 0 : 1;

        return an - bn;
      });
    }

    const rooms = toks.length
      ? studios()
          .filter(
            (s) => s.id !== 'space' && toks.every((t) => (s.name || '').toLowerCase().includes(t)),
          )
          .slice(0, 3)
      : [];

    return { list, rooms };
  }

  // Build the search screen
  function buildSearch() {
    if (sr) return;

    document.body.insertAdjacentHTML(
      'beforeend',
      `<section id="sr" role="dialog" aria-label="Search" aria-hidden="true"><div class="ov-bar"><label class="sr-box"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg><input type="search" id="sr-in" placeholder="Search pieces, types or rooms" autocomplete="off" aria-label="Search"></label><button type="button" class="ov-x" data-ovx aria-label="Close search">&times;</button></div><div class="ov-b"><div class="sr-chips"></div><div class="sr-tools"></div><div class="sr-rooms"></div><p class="sr-n" aria-live="polite"></p><div class="sr-g"></div></div></section>`,
    );

    sr = $('#sr');
    const inp = $('#sr-in');

    let cat = '',
      fRoom = '',
      fSize = '',
      fSort = 'feat',
      fSaved = false;

    const U = window.__rpU;

    // Room, size and sort drop-downs
    const tools = () => {
      const t = sr.querySelector('.sr-tools');

      if (!t.firstChild) {
        const rooms = [...new Set(prods().map((p) => p.st))];

        t.innerHTML = `<label>Room <select data-tr><option value="">All rooms</option>${rooms.map((r) => `<option value="${esc(r)}">${esc(nameOf(r))}</option>`).join('')}</select></label><label>Size <select data-tz><option value="">All sizes</option>${U.ALLSIZES.map((z) => `<option value="${z}">${z}</option>`).join('')}</select></label><label>Sort <select data-ts>${U.sortOpts()
          .map(([v, l]) => `<option value="${v}">${l}</option>`)
          .join(
            '',
          )}</select></label><button type="button" data-tsaved>&hearts; Saved only</button><button type="button" data-tclr class="g">Clear</button>`;
      }

      t.querySelector('[data-tr]').value = fRoom;
      t.querySelector('[data-tz]').value = fSize;
      t.querySelector('[data-ts]').value = fSort;
      t.querySelector('[data-tsaved]').classList.toggle('on', fSaved);

      t.querySelector('[data-tclr]').hidden = !(
        cat ||
        fRoom ||
        fSize ||
        fSaved ||
        fSort !== 'feat' ||
        inp.value
      );
    };

    // Category filter buttons
    const chips = () => {
      const cats = [
        ...new Set(
          prods()
            .map((p) => p.cat)
            .filter(Boolean),
        ),
      ];

      sr.querySelector('.sr-chips').innerHTML =
        `<button type="button" data-sc="" class="${cat ? '' : 'on'}">All</button>` +
        cats
          .map(
            (c) =>
              `<button type="button" data-sc="${esc(c)}" class="${cat === c ? 'on' : ''}">${esc(c)}</button>`,
          )
          .join('');
    };

    // Show the filtered results
    const paint = () => {
      let { list, rooms } = runSearch(inp.value, cat);
      chips();
      if (fRoom) list = list.filter((p) => p.st === fRoom);
      if (fSize) list = list.filter((p) => U.sizesFor(p.cat).includes(fSize));
      if (fSaved) list = list.filter((p) => has(p.id));
      if (fSort !== 'feat') list = U.sort(list, fSort);
      tools();
      const flt = !!(cat || fRoom || fSize || fSaved);

      sr.querySelector('.sr-rooms').innerHTML = rooms
        .map(
          (s) =>
            `<button type="button" data-srroom="${esc(s.id)}">Go to ${esc(s.name)} &rarr;</button>`,
        )
        .join('');

      sr.querySelector('.sr-n').textContent =
        inp.value || flt
          ? `${list.length} result${list.length === 1 ? '' : 's'}`
          : `All ${list.length} pieces`;

      sr.querySelector('.sr-g').innerHTML = list.length
        ? list
            .map(
              (p) =>
                `<div class="sr-p"><button type="button" class="sr-pb" data-spid="${esc(p.id)}"><span class="im">${thumb(p)}</span><b>${esc(p.name)}</b><small>${esc(p.cat || '')} &middot; ${esc(nameOf(p.st))}</small></button>${heart(p.id)}</div>`,
            )
            .join('')
        : `<div class="sr-e">No pieces match &ldquo;${esc(inp.value)}&rdquo;.<br><small>Try a type like jeans, boots, watch or bag.</small></div>`;
    };

    inp.addEventListener('input', paint);

    // React to the drop-downs
    sr.addEventListener('change', (e) => {
      const t = e.target;
      if (t.matches('[data-tr]')) fRoom = t.value;
      else if (t.matches('[data-tz]')) fSize = t.value;
      else if (t.matches('[data-ts]')) fSort = t.value;
      else return;
      paint();
    });

    // Clicks on the search screen
    sr.addEventListener('click', (e) => {
      if (e.target.closest('[data-ovx]')) {
        closeAll();
        return;
      }

      const c = e.target.closest('[data-sc]');

      if (c) {
        cat = c.dataset.sc;
        paint();
        return;
      }

      if (e.target.closest('[data-tsaved]')) {
        fSaved = !fSaved;
        paint();
        return;
      }

      if (e.target.closest('[data-tclr]')) {
        cat = '';
        fRoom = '';
        fSize = '';
        fSaved = false;
        fSort = 'feat';
        inp.value = '';
        paint();
        return;
      }

      const r = e.target.closest('[data-srroom]');

      if (r) {
        const id = r.dataset.srroom;
        closeAll();
        setTimeout(() => window.__dw && window.__dw.goRoom(id), 250);
        return;
      }

      const p = e.target.closest('[data-spid]');

      if (p) {
        openProduct(p.dataset.spid);
      }
    });

    sr._paint = paint;

    // Clear the search and its filters
    sr._reset = () => {
      cat = '';
      fRoom = '';
      fSize = '';
      fSort = 'feat';
      fSaved = false;
      inp.value = '';
      paint();
    };

    isolate(sr);
  }

  function isolate(el) {
    ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'keyup'].forEach((t) =>
      el.addEventListener(t, (e) => e.stopPropagation(), { passive: true }),
    );
  }

  // Build the wishlist screen
  function buildWish() {
    if (wl) return;

    document.body.insertAdjacentHTML(
      'beforeend',
      `<section id="wl" role="dialog" aria-label="Wishlist" aria-hidden="true"><div class="ov-bar"><b class="ov-t">Wishlist</b><button type="button" class="ov-x" data-ovx aria-label="Close wishlist">&times;</button></div><div class="ov-b"><p class="wl-lead"></p><div class="sr-g wl-g"></div><div class="wl-act"></div></div></section>`,
    );

    wl = $('#wl');

    // Clicks on the wishlist screen: close, share, import and copy
    wl.addEventListener('click', (e) => {
      if (e.target.closest('[data-ovx]')) {
        closeAll();
        return;
      }

      if (e.target.closest('[data-wlstore]')) {
        closeAll();
        setTimeout(() => window.__dw && window.__dw.goRoom('space'), 250);
        return;
      }

      if (e.target.closest('[data-wlclear]')) {
        wish = [];
        saveWish();
        renderWish();
        toast('Wishlist cleared');
        return;
      }

      if (e.target.closest('[data-wlshare]')) {
        copyText(shareLink(wish), 'Share link copied');
        return;
      }

      if (e.target.closest('[data-wlcode]')) {
        copyText(shareCode(wish), 'Share code copied');
        return;
      }

      // Share using the device's own share menu
      if (e.target.closest('[data-wlnative]')) {
        const d = {
          title: 'My Restore Point wishlist',
          text: 'My Restore Point wishlist',
          url: shareLink(wish),
        };

        try {
          navigator.share(d).catch(() => {});
        } catch {
          copyText(shareLink(wish), 'Share link copied');
        }

        return;
      }

      // Open someone else's wishlist from a link or code
      if (e.target.closest('[data-wlimp]')) {
        const ids = parseShare(wl.querySelector('[data-wlin]').value);

        if (!ids.length) {
          toast('No pieces found in that link or code');
          return;
        }

        shared = ids;
        renderWish();
        return;
      }

      // Save every piece from a shared list
      if (e.target.closest('[data-wlsaveall]')) {
        let n = 0;

        (shared || []).forEach((id) => {
          if (!has(id)) {
            wish.push(id);
            n++;
          }
        });

        saveWish();
        shared = null;
        renderWish();
        toast(n ? `Added ${n} to your wishlist` : 'Already on your wishlist');
        return;
      }

      if (e.target.closest('[data-wlmine]')) {
        shared = null;
        renderWish();
        return;
      }

      // Copy the wishlist as plain text
      if (e.target.closest('[data-wlcopy]')) {
        const txt = wish
          .map((id) => {
            const p = byId(id);
            return p ? `${p.name} (${p.cat})` : '';
          })
          .filter(Boolean)
          .join('\n');

        try {
          navigator.clipboard.writeText('My Restore Point wishlist:\n' + txt).then(
            () => toast('List copied'),
            () => toast('Could not copy'),
          );
        } catch {
          toast('Could not copy');
        }

        return;
      }

      const p = e.target.closest('[data-spid]');

      if (p) {
        openProduct(p.dataset.spid);
      }
    });

    isolate(wl);
  }

  // Draw either your own wishlist or a shared one
  function renderWish() {
    const mine = !shared;
    const items = (shared || wish).map(byId).filter(Boolean);

    wl.querySelector('.wl-lead').textContent = mine
      ? items.length
        ? `${items.length} saved piece${items.length > 1 ? 's' : ''}. Saved on this device. They will follow your account once sign-in is live.`
        : 'Nothing saved yet. Tap the heart on any piece to keep it here.'
      : `A shared wishlist with ${items.length} piece${items.length === 1 ? '' : 's'}. Save them to your own list to keep them.`;

    wl.querySelector('.wl-g').innerHTML = items
      .map(
        (p) =>
          `<div class="sr-p"><button type="button" class="sr-pb" data-spid="${esc(p.id)}"><span class="im">${thumb(p)}</span><b>${esc(p.name)}</b><small>${esc(p.cat || '')} &middot; ${esc(nameOf(p.st))}</small></button>${heart(p.id)}</div>`,
      )
      .join('');

    const canShare = typeof navigator.share === 'function';

    wl.querySelector('.wl-act').innerHTML = !mine
      ? '<button type="button" data-wlsaveall>Save all to my wishlist</button><button type="button" class="g" data-wlmine>Back to my wishlist</button>'
      : items.length
        ? `<button type="button" data-wlshare>Copy share link</button>${canShare ? '<button type="button" data-wlnative>Share\u2026</button>' : ''}<button type="button" class="g" data-wlcode>Copy code</button><button type="button" class="g" data-wlcopy>Copy as text</button><button type="button" class="g" data-wlclear>Clear all</button>`
        : '<button type="button" data-wlstore>Browse the store</button>';

    let imp = wl.querySelector('.wl-imp');

    if (!imp) {
      wl.querySelector('.ov-b').insertAdjacentHTML(
        'beforeend',
        '<div class="wl-imp"><label>Got a friend\u2019s wishlist link or code?<span><input type="text" data-wlin placeholder="Paste it here" autocomplete="off"><button type="button" data-wlimp>View</button></span></label></div>',
      );
    }
  }

  /* ---------------- size guide ---------------- */
  const IN = (v) => Math.round((v / 2.54) * 10) / 10;

  const CH = {
    tops: {
      title: 'Tops and jackets',
      cols: ['Size', 'UK', 'Bust', 'Waist', 'Hips'],
      rows: [
        ['S', '6\u20138', [80, 86], [62, 68], [88, 94]],
        ['M', '10\u201312', [87, 93], [69, 75], [95, 101]],
        ['L', '14\u201316', [94, 102], [76, 84], [102, 110]],
        ['XL', '18', [103, 110], [85, 92], [111, 118]],
      ],
      key: 2,
      keyLabel: 'bust',
      tip: 'Measure around the fullest part of your chest, keeping the tape level under your arms. For a looser, oversized fit go up one size.',
    },
    bottoms: {
      title: 'Trousers, denim and skirts',
      cols: ['Size', 'UK', 'Waist', 'Hips', 'Inseam'],
      rows: [
        ['S', '6\u20138', [62, 68], [88, 94], [76, 76]],
        ['M', '10\u201312', [69, 75], [95, 101], [77, 77]],
        ['L', '14\u201316', [76, 84], [102, 110], [78, 78]],
        ['XL', '18', [85, 92], [111, 118], [79, 79]],
      ],
      key: 2,
      keyLabel: 'waist',
      tip: 'Measure around your natural waist, the narrowest part of your torso. Low-rise pieces sit on the hips, so check the hips column too. Inseam is for full-length styles.',
    },
    shoes: {
      title: 'Footwear',
      cols: ['UK', 'EU', 'US', 'Foot length'],
      rows: [
        ['4', '37', '6', [23, 23]],
        ['5', '38', '7', [23.7, 23.7]],
        ['6', '39', '8', [24.3, 24.3]],
        ['7', '40', '9', [25, 25]],
      ],
      key: 3,
      keyLabel: 'foot length',
      tip: 'Stand on a sheet of paper and mark your longest toe and heel. If you are between sizes, go up, especially for fur-lined boots.',
    },
    head: {
      title: 'Headwear',
      cols: ['Size', 'Head circumference'],
      rows: [['One size', [54, 58]]],
      key: 1,
      keyLabel: 'head',
      tip: 'Measure around your head just above the eyebrows and ears. Knit beanies stretch to fit most heads.',
    },
    one: {
      title: 'One size',
      cols: ['Size'],
      rows: [['One size']],
      key: null,
      tip: 'Bags, accessories, watches, tech and decor come in a single size. Measurements for each piece will be listed on its product page.',
    },
  };

  // Pick the size chart that suits a category
  function chartFor(cat) {
    cat = cat || '';
    if (/Tops|Jackets/.test(cat)) return 'tops';
    if (/Trousers|Denim|Skirts/.test(cat)) return 'bottoms';
    if (/Footwear/.test(cat)) return 'shoes';
    if (/Headwear/.test(cat)) return 'head';
    return 'one';
  }

  let sgKey = 'tops',
    sgUnit = 'cm',
    sgVal = '';

  function rng(v) {
    if (!Array.isArray(v)) return v;
    const f = (n) => (sgUnit === 'in' ? IN(n) : n);
    return v[0] === v[1] ? `${f(v[0])}${sgUnit}` : `${f(v[0])}\u2013${f(v[1])}${sgUnit}`;
  }

  // Draw the size chart table and its tabs
  function sgRender() {
    const c = CH[sgKey];
    if (!c) return;

    const tabs = ['tops', 'bottoms', 'shoes', 'head', 'one']
      .map(
        (k) =>
          `<button type="button" data-sgk="${k}" class="${k === sgKey ? 'on' : ''}">${esc(CH[k].title.split(',')[0].replace(' and jackets', 's').replace('Tops', 'Tops'))}</button>`,
      )
      .join('');

    const v = parseFloat(sgVal);
    let hit = -1;

    if (c.key !== null && v > 0) {
      const cm = sgUnit === 'in' ? v * 2.54 : v;
      let best = 1e9;

      c.rows.forEach((r, i) => {
        const a = r[c.key];

        const lo = a[0],
          hi = a[1];

        const d = cm < lo ? lo - cm : cm > hi ? cm - hi : 0;
        const dd = d + Math.abs(cm - (lo + hi) / 2) / 1000;

        if (dd < best) {
          best = dd;
          hit = i;
        }
      });
    }

    const rec =
      hit >= 0
        ? `<p class="sg-rec">Closest size: <b>${esc(c.rows[hit][0])}${sgKey === 'shoes' ? ' (UK)' : ''}</b>. If you are between two sizes, size up.</p>`
        : '';

    const body = c.rows
      .map(
        (r, i) =>
          `<tr class="${i === hit ? 'hit' : ''}">${r.map((cell, j) => (j === 0 ? `<th>${esc(cell)}</th>` : `<td>${typeof cell === 'string' ? esc(cell) : rng(cell)}</td>`)).join('')}</tr>`,
      )
      .join('');

    const finder =
      c.key !== null
        ? `<label class="sg-f"><span>Your ${esc(c.keyLabel)} (${sgUnit})</span><input type="number" inputmode="decimal" step="0.1" min="0" value="${esc(sgVal)}" data-sgv placeholder="${sgUnit === 'cm' ? 'e.g. 70' : 'e.g. 27.5'}"></label>`
        : '';

    sg.querySelector('.sg-body').innerHTML =
      `<div class="sg-tabs">${tabs}</div><div class="sg-unit"><button type="button" data-sgu="cm" class="${sgUnit === 'cm' ? 'on' : ''}">cm</button><button type="button" data-sgu="in" class="${sgUnit === 'in' ? 'on' : ''}">inches</button></div><h3>${esc(c.title)}</h3>${finder}${rec}<div class="sg-tw"><table><thead><tr>${c.cols.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div><p class="sg-tip"><b>How to measure.</b> ${esc(c.tip)}</p><p class="sg-note">Sample guide for this prototype. Each piece's real measurements come from its product listing before launch, and that data will replace these tables.</p>`;
  }

  // Open the size guide, building it the first time
  function openSize(cat) {
    if (!sg) {
      document.body.insertAdjacentHTML(
        'beforeend',
        '<section id="sg" role="dialog" aria-label="Size guide" aria-hidden="true"><div class="sg-card"><div class="sg-head"><b>Size guide</b><button type="button" class="ov-x" data-sgx aria-label="Close size guide">&times;</button></div><div class="sg-body"></div></div></section>',
      );

      sg = $('#sg');
      isolate(sg);

      sg.addEventListener('click', (e) => {
        if (e.target === sg || e.target.closest('[data-sgx]')) {
          closeSize();
          return;
        }

        const k = e.target.closest('[data-sgk]');

        if (k) {
          sgKey = k.dataset.sgk;
          sgVal = '';
          sgRender();
          return;
        }

        const u = e.target.closest('[data-sgu]');

        if (u) {
          const nu = u.dataset.sgu;

          if (nu !== sgUnit) {
            const n = parseFloat(sgVal);
            if (n > 0) sgVal = String(nu === 'in' ? IN(n) : Math.round(n * 2.54 * 10) / 10);
            sgUnit = nu;
            sgRender();
          }
        }
      });

      sg.addEventListener('input', (e) => {
        if (e.target.matches('[data-sgv]')) {
          sgVal = e.target.value;
          const f = e.target;
          const pos = f.selectionStart;
          sgRender();
          const nf = sg.querySelector('[data-sgv]');

          if (nf) {
            nf.focus();

            try {
              nf.setSelectionRange(pos, pos);
            } catch {
              /* ignore */
            }
          }
        }
      });
    }

    sgKey = chartFor(cat);
    sgVal = '';
    sgRender();
    document.body.classList.add('sg-open');
    sg.setAttribute('aria-hidden', 'false');
  }

  function closeSize() {
    document.body.classList.remove('sg-open');
    sg && sg.setAttribute('aria-hidden', 'true');
  }

  /* ---------------- open / close ---------------- */
  function closeAll() {
    ['sr-open', 'wl-open', 'menu-open'].forEach((c) => document.body.classList.remove(c));
    [sr, wl].forEach((e) => e && e.setAttribute('aria-hidden', 'true'));
    document.body.classList.remove('nav-open');
  }

  // Open search, closing anything else first
  function openSearch() {
    closeAll();
    buildSearch();
    window.__dw && window.__dw.close && window.__dw.close();
    if (window.__lb) window.__lb.shut && window.__lb.shut();
    sr._reset();
    document.body.classList.add('sr-open');
    sr.setAttribute('aria-hidden', 'false');

    setTimeout(() => {
      const i = $('#sr-in');
      i && i.focus();
    }, 60);
  }

  // Open the wishlist, closing anything else first
  function openWish(ids) {
    closeAll();
    shared = Array.isArray(ids) && ids.length ? ids : null;
    buildWish();
    window.__dw && window.__dw.close && window.__dw.close();
    renderWish();
    document.body.classList.add('wl-open');
    wl.setAttribute('aria-hidden', 'false');
  }

  /* ---------------- nav: search, wishlist, phone menu ---------------- */
  function navInit() {
    const nav = $('#topnav');
    if (!nav) return;

    if (!nav.querySelector('[data-search]')) {
      const bag = [...nav.querySelectorAll('a')].find((a) => /^Bag/.test(a.textContent.trim()));
      const s = document.createElement('a');
      s.href = '#';
      s.setAttribute('data-search', '');
      s.textContent = 'Search';
      const w = document.createElement('a');
      w.href = '#';
      w.setAttribute('data-wishnav', '');
      w.innerHTML = 'Wishlist<span data-wlcount></span>';

      if (bag) {
        bag.before(s);
        bag.before(w);
      } else {
        nav.appendChild(s);
        nav.appendChild(w);
      }

      paintWish();
    }

    if (!$('#nav-burger')) {
      document.body.insertAdjacentHTML(
        'beforeend',
        '<button type="button" id="nav-burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>',
      );
    }

    if (!nav.querySelector('[data-menuacct]')) {
      const a = document.createElement('a');
      a.href = '#';
      a.setAttribute('data-menuacct', '');
      nav.appendChild(a);
    }

    if (!nav.querySelector('[data-menucred]')) {
      const c = document.createElement('div');
      c.setAttribute('data-menucred', '');
      nav.appendChild(c);
    }

    const acc = $('#acct'),
      ma = nav.querySelector('[data-menuacct]');

    if (acc && ma) ma.textContent = acc.textContent;

    const cr = $('#credits'),
      mc = nav.querySelector('[data-menucred]');

    if (cr && mc && !mc.textContent) mc.textContent = cr.textContent;
  }

  // Site-wide click handling for hearts, search, wishlist and size guide
  document.addEventListener(
    'click',
    (e) => {
      const t = e.target;
      if (!t.closest) return;
      const w = t.closest('[data-wish]');

      if (w) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        toggleWish(w.dataset.wish);
        return;
      }

      const s = t.closest('[data-search]');

      if (s) {
        e.preventDefault();
        e.stopPropagation();
        openSearch();
        return;
      }

      const wn = t.closest('[data-wishnav]');

      if (wn) {
        e.preventDefault();
        e.stopPropagation();
        openWish();
        return;
      }

      const ma = t.closest('[data-menuacct]');

      if (ma) {
        e.preventDefault();
        e.stopPropagation();
        document.body.classList.remove('nav-open');
        const a = $('#acct');
        a && a.click();
        return;
      }

      const bg = t.closest('#nav-burger');

      if (bg) {
        e.preventDefault();
        e.stopPropagation();
        const o = !document.body.classList.contains('nav-open');
        document.body.classList.toggle('nav-open', o);
        bg.setAttribute('aria-expanded', o ? 'true' : 'false');
        return;
      }

      const sgo = t.closest('[data-sgopen]');

      if (sgo) {
        e.preventDefault();
        e.stopPropagation();
        openSize(sgo.dataset.sgopen);
        return;
      }

      if (t.closest('#topnav a') && document.body.classList.contains('nav-open')) {
        document.body.classList.remove('nav-open');
        $('#nav-burger') && $('#nav-burger').setAttribute('aria-expanded', 'false');
      } else if (document.body.classList.contains('nav-open') && !t.closest('#topnav')) {
        document.body.classList.remove('nav-open');
        $('#nav-burger') && $('#nav-burger').setAttribute('aria-expanded', 'false');
      }
    },
    true,
  );

  /* keys: "/" or Ctrl+K opens search; Escape closes our layers first */
  addEventListener(
    'keydown',
    (e) => {
      const typing = e.target && e.target.closest && e.target.closest('input,textarea,#chat,#cw');

      if (
        !typing &&
        (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) &&
        !document.body.classList.contains('pz')
      ) {
        e.preventDefault();
        e.stopImmediatePropagation();
        openSearch();
        return;
      }

      const b = document.body.classList;

      if (
        e.key === 'Escape' &&
        (b.contains('sg-open') ||
          b.contains('sr-open') ||
          b.contains('wl-open') ||
          b.contains('nav-open'))
      ) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (b.contains('sg-open')) closeSize();
        else closeAll();
        return;
      }

      if (
        (b.contains('sr-open') || b.contains('wl-open') || b.contains('sg-open')) &&
        e.key !== 'Tab'
      ) {
        if (!(e.target && e.target.closest && e.target.closest('#sr,#wl,#sg')))
          e.stopImmediatePropagation();
      }
    },
    true,
  );

  // Scrolling inside an overlay must not move the 3D scene
  ['wheel'].forEach((t) =>
    addEventListener(
      t,
      (e) => {
        const b = document.body.classList;
        if (b.contains('sr-open') || b.contains('wl-open') || b.contains('sg-open'))
          e.stopPropagation();
      },
      { capture: true, passive: true },
    ),
  );

  /* ---------------- product card: heart + size guide link ---------------- */
  function decorateCard() {
    const pc = $('#pcard');
    if (!pc || !pc.classList.contains('pp')) return;
    const m = /SKU\s+([A-Za-z0-9_-]+)/.exec(pc.textContent);
    const id = m && m[1];
    const p = id && byId(id);
    if (!p) return;

    if (!pc.querySelector('.pp-wish')) {
      const h = pc.querySelector('h4');

      if (h) {
        h.insertAdjacentHTML(
          'afterend',
          `<button type="button" class="pp-wish" data-wish="${esc(id)}" aria-pressed="${has(id)}" title="Save to wishlist"></button>`,
        );

        paintCardHeart();
      }
    }

    const sz = [...pc.querySelectorAll('.pp-r')].find((r) =>
      /^\s*Size/.test(r.querySelector('span') && r.querySelector('span').textContent),
    );

    if (sz && !sz.querySelector('[data-sgopen]')) {
      const one = /One size/.test(sz.textContent);

      sz.querySelector('div').insertAdjacentHTML(
        'beforeend',
        `<button type="button" class="pp-sg" data-sgopen="${esc(p.cat || '')}">${one ? 'Sizing info' : 'Size guide'}</button>`,
      );
    }
  }

  const pcObs = () => {
    const pc = $('#pcard');
    if (!pc || pc._obs) return;
    pc._obs = true;
    new MutationObserver(() => decorateCard()).observe(pc, { childList: true });
  };

  /* heart label on the card button needs a custom repaint (it shows text, not just a glyph) */
  function paintCardHeart() {
    const b = document.querySelector('#pcard .pp-wish');
    if (!b) return;
    const on = has(b.dataset.wish);
    b.classList.toggle('on', on);
    b.innerHTML = `<span>${on ? '\u2665' : '\u2661'}</span> ${on ? 'Saved' : 'Save'}`;
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  /* ---------------- hearts on shop-drawer tiles ---------------- */
  function decorateDrawer() {
    $$('#dw .dw-p:not([data-wl])').forEach((t) => {
      t.dataset.wl = '1';
      const id = t.dataset.pid;
      if (!id) return;
      t.insertAdjacentHTML('beforeend', heart(id));
    });
  }

  /* ---------------- boot: skip button ---------------- */
  function bootFlag() {
    const chk = () => {
      const b = $('#boot');
      let on = false;

      if (b) {
        const cs = getComputedStyle(b);

        on =
          cs.display !== 'none' &&
          cs.visibility !== 'hidden' &&
          parseFloat(cs.opacity) > 0.05 &&
          !b.classList.contains('gone');
      }

      document.body.classList.toggle('rp-boot', on);
    };

    chk();
    setInterval(chk, 250);
  }

  /* ---------------- gallery counter ---------------- */
  setInterval(() => {
    navInit();
    pcObs();
    decorateCard();
    decorateDrawer();
    bootFlag();
    paintCardHeart();

    const cr = $('#credits'),
      mc = $('#topnav [data-menucred]');

    if (cr && mc && cr.textContent && mc.textContent !== cr.textContent)
      mc.textContent = cr.textContent;

    const acc = $('#acct'),
      ma = $('#topnav [data-menuacct]');

    if (acc && ma && ma.textContent !== acc.textContent) ma.textContent = acc.textContent;
  }, 400);

  // Close every overlay (used by the tour and the home link)
  window.__rpCloseAll = () => {
    closeAll();
    closeSize();

    try {
      window.__lb && window.__lb.shut && window.__lb.shut();
    } catch {
      /* ignore */
    }

    try {
      window.__dw && window.__dw.close && window.__dw.close();
    } catch {
      /* ignore */
    }
  };

  // Escape closes whichever overlay is open
  window.__rpEsc = (e) => {
    if (e.key !== 'Escape') return false;
    const b = document.body.classList;
    if (!(
      b.contains('sg-open') ||
      b.contains('sr-open') ||
      b.contains('wl-open') ||
      b.contains('nav-open')
    ))
      return false;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (b.contains('sg-open')) closeSize();
    else closeAll();
    return true;
  };

  paintWish();

  // Functions the rest of the site can call
  window.__rpf = {
    openSearch,
    openWish,
    openSize,
    toggleWish,
    openProduct,
    toast,
    thumb,
    heart,
    closeAll,
    wish: () => wish.slice(),
    parseShare,
  };

  // Open a shared wishlist if the address contains one
  {
    const ids = parseShare(location.hash);

    if (ids.length) {
      const t = setInterval(() => {
        if (
          document.body.classList.contains('live') &&
          !document.body.classList.contains('rp-boot')
        ) {
          clearInterval(t);

          try {
            history.replaceState(null, '', location.href.split('#')[0]);
          } catch {
            /* ignore */
          }

          setTimeout(() => openWish(ids), 1200);
        }
      }, 500);
    }
  }
})();

/* ---------- Version C add-on 4: bag, complete the look, info pages ---------- */
(function () {
  const RP = () => window.__rp || {};
  const prods = () => RP().prods || [];
  const byId = (id) => prods().find((p) => p.id === id);

  const esc = (s) =>
    String(s ?? '').replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );

  const $ = (s, r) => (r || document).querySelector(s);
  const B = document.body;

  // Local storage that fails quietly, used by the bag
  const LS = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {
        /* ignore */
      }
    },
  };

  const F = () => window.__rpf || {};
  const toast = (m) => F().toast && F().toast(m);
  const EMAIL = 'hello@restorepoint.example';

  /* ---------------- bag state ---------------- */
  let bag = [];

  try {
    bag = JSON.parse(LS.get('rp-bag') || '[]').filter((i) => i && i.id && i.qty > 0);
  } catch {
    bag = [];
  }

  const key = (i) => [i.id, i.size || '', i.col || ''].join('|');

  function saveBag() {
    LS.set('rp-bag', JSON.stringify(bag));
    paintCount();
    if (B.classList.contains('bag-open')) renderBag();
  }

  const count = () => bag.reduce((a, i) => a + i.qty, 0);

  function paintCount() {
    const n = count();
    document.querySelectorAll('[data-bagcount]').forEach((e) => (e.textContent = n));
  }

  // Add the chosen size and colour to the bag
  function addToBag(id) {
    const card = $('#pcard');
    const size = card && $('.pp-sz .on', card) ? $('.pp-sz .on', card).textContent.trim() : '';
    const cb = card && $('.pp-sw .on', card);
    const col = cb ? cb.dataset.pcol || 'Default' : 'Default';
    const it = { id, size, col, qty: 1 };
    const ex = bag.find((x) => key(x) === key(it));
    if (ex) ex.qty = Math.min(9, ex.qty + 1);
    else bag.push(it);
    saveBag();
    const p = byId(id);
    toast((p ? p.name : 'Item') + ' added to your bag');
    const btn = card && $('.pp-add', card);

    if (btn) {
      btn.classList.add('ok');
      btn.textContent = 'Added \u2713  View bag';

      setTimeout(() => {
        btn.classList.remove('ok');
        btn.textContent = 'Add to bag';
      }, 2200);
    }
  }

  function dot(c) {
    return c && c !== 'Default' ? `<i class="bx-dot" style="background:${esc(c)}"></i>` : '';
  }

  // Create the bag panel
  function buildBag() {
    if ($('#bag')) return;

    B.insertAdjacentHTML(
      'beforeend',
      `<div id="bag-scrim"></div><aside id="bag" aria-label="Your bag" role="dialog"><div class="bx-h"><b>Your bag <span data-bagcount>0</span></b><button type="button" class="ov-x" data-bagclose aria-label="Close bag">&times;</button></div><div class="bx-b"></div><div class="bx-f"></div></aside>`,
    );

    $('#bag-scrim').addEventListener('click', closeBag);
  }

  // Draw the bag lines and the total
  function renderBag() {
    const b = $('#bag .bx-b'),
      f = $('#bag .bx-f');

    if (!b) return;
    bag = bag.filter((i) => byId(i.id));

    if (!bag.length) {
      b.innerHTML =
        '<div class="bx-e"><p>Your bag is empty.</p><button type="button" data-bagstore>Browse the store</button><button type="button" class="g" data-bagwish>See saved pieces</button></div>';

      f.innerHTML =
        '<div class="bx-note">Prices and delivery are confirmed at checkout. <a href="#" data-pg="shipping">Shipping &amp; returns</a></div>';

      paintCount();
      return;
    }

    const thumb = F().thumb || (() => '');

    b.innerHTML = bag
      .map((i, ix) => {
        const p = byId(i.id);
        return `<div class="bx-i"><button type="button" class="bx-im" data-bagopen="${esc(i.id)}" aria-label="Open ${esc(p.name)}">${thumb(p)}</button><div class="bx-d"><b>${esc(p.name)}</b><small>${esc(p.cat || '')}${i.size ? ' &middot; ' + esc(i.size) : ''} ${dot(i.col)}</small><div class="bx-q"><button type="button" data-bagq="${ix}" data-d="-1" aria-label="Fewer">&minus;</button><span>${i.qty}</span><button type="button" data-bagq="${ix}" data-d="1" aria-label="More">+</button><button type="button" class="bx-rm" data-bagrm="${ix}">Remove</button></div></div><div class="bx-p">&pound; TBC</div></div>`;
      })
      .join('');

    f.innerHTML = `<div class="bx-sub"><span>Subtotal</span><b>&pound; TBC</b></div><div class="bx-note">Prices, delivery and tax are confirmed at checkout. <a href="#" data-pg="shipping">Shipping &amp; returns</a></div><button type="button" class="bx-co" disabled>Checkout opens at launch</button><button type="button" class="g" data-bagstore>Keep browsing</button>`;
    paintCount();
  }

  function openBag() {
    buildBag();
    F().closeAll && F().closeAll();
    closePg();
    renderBag();
    B.classList.add('bag-open');
  }

  function closeBag() {
    if (B.classList.contains('bag-open')) B.classList.remove('bag-open');
  }

  /* ---------------- info pages ---------------- */
  const DRAFT =
    '<p class="pg-draft">Draft text for the prototype. It will be reviewed before launch.</p>';

  const MAIL = `<a href="mailto:${EMAIL}">${EMAIL}</a> <em>(placeholder address)</em>`;

  // Text for the information pages
  const PAGES = {
    about: {
      t: 'About',
      h: `<p>Restore Point is a Y2K clothing label for people who miss the early 2000s. Frosted glass, chrome and low-rise colour, collected in one wardrobe.</p><p>The shop is a set of rooms. Scroll to step inside one, tap a piece to look closer, and save the ones you like to your wishlist.</p><p>This is an early prototype. Prices, stock and checkout are not live yet, and the pieces shown are placeholders.</p><p>Questions? <a href="#" data-pg="contact">Get in touch</a>.</p>`,
    },
    shipping: {
      t: 'Shipping',
      h: `${DRAFT}<h4>UK delivery</h4><p>Orders are sent by Royal Mail, usually within 2\u20134 working days of ordering. Flat-rate UK shipping applies; the exact amount is shown at checkout.</p><h4>Tracking</h4><p>You will get an email with tracking details once your order is sent.</p><h4>Outside the UK</h4><p>International delivery is not available yet.</p>`,
    },
    returns: {
      t: 'Returns',
      h: `${DRAFT}<h4>14 days to change your mind</h4><p>You can return unused items in their original condition and packaging within 14 days of receiving them.</p><h4>How to return</h4><p>Email ${MAIL} with your order number. We will reply with the return details. Refunds go back to your original payment method once the parcel arrives and is checked.</p><h4>Faulty items</h4><p>If something arrives faulty or not as described, contact us and we will put it right.</p>`,
    },
    privacy: {
      t: 'Privacy',
      h: `${DRAFT}<p>This prototype keeps your wishlist, bag and preferences on your own device only (in your browser storage). Nothing is sent to a server.</p><p>When accounts and checkout go live, this page will explain what we collect, why, and how to ask for it to be deleted. Contact: ${MAIL}</p>`,
    },
    terms: {
      t: 'Terms',
      h: `${DRAFT}<p>By using this site you agree to use it lawfully. Product images, names and descriptions are placeholders until launch. Prices and availability may change before an order is confirmed.</p><p>Full terms of sale will be published here before orders open. Contact: ${MAIL}</p>`,
    },
    contact: {
      t: 'Contact',
      h: `<p>For questions about sizing, orders or returns, email ${MAIL}</p><p class="pg-draft">The address above is a placeholder and does not receive mail yet.</p>`,
    },
  };

  const ORDER = ['about', 'shipping', 'returns', 'privacy', 'terms', 'contact'];

  function buildPg() {
    if ($('#pg')) return;

    B.insertAdjacentHTML(
      'beforeend',
      '<div id="pg" role="dialog" aria-label="Information"><div class="ov-bar"><span class="ov-t" data-pgt></span><button type="button" class="ov-x" data-pgclose aria-label="Close">&times;</button></div><div class="ov-b"><div class="pg-tabs"></div><div class="pg-c"></div></div></div>',
    );
  }

  // Open an information page
  function openPg(k) {
    if (!PAGES[k]) k = 'about';
    buildPg();
    F().closeAll && F().closeAll();
    closeBag();
    const pg = $('#pg');
    pg.querySelector('[data-pgt]').textContent = PAGES[k].t;

    pg.querySelector('.pg-tabs').innerHTML = ORDER.map(
      (x) =>
        `<button type="button" data-pg="${x}"${x === k ? ' class="on"' : ''}>${PAGES[x].t}</button>`,
    ).join('');

    pg.querySelector('.pg-c').innerHTML = PAGES[k].h;
    pg.querySelector('.ov-b').scrollTop = 0;
    B.classList.add('pg-open');
  }

  function closePg() {
    if (B.classList.contains('pg-open')) B.classList.remove('pg-open');
  }

  /* ---------------- complete the look ---------------- */
  const PAIR = [
    [/top|tee|shirt|knit|hood/i, ['trouser', 'denim', 'skirt', 'footwear', 'bag']],
    [/jacket|coat/i, ['top', 'trouser', 'denim', 'footwear']],
    [/trouser|denim|jean|pant|short/i, ['top', 'jacket', 'footwear', 'bag']],
    [/skirt|dress/i, ['top', 'jacket', 'footwear', 'bag']],
    [/foot|shoe|boot|trainer/i, ['top', 'trouser', 'denim', 'bag']],
  ];

  const hash = (s) => {
    let h = 0;
    for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h;
  };

  // Suggest other pieces that complete the look
  function lookFor(id) {
    const p = byId(id);
    if (!p) return [];
    const all = prods().filter((x) => x.id !== id);

    const rule = (PAIR.find((r) => r[0].test(p.cat || '')) || [
      0,
      ['top', 'trouser', 'denim', 'footwear'],
    ])[1];

    const out = [];

    rule.forEach((w) => {
      if (out.length >= 3) return;
      const pool = all.filter((x) => (x.cat || '').toLowerCase().includes(w) && !out.includes(x));
      if (!pool.length) return;
      const same = pool.filter((x) => x.st === p.st);
      const src = same.length ? same : pool;
      out.push(src[hash(id + w) % src.length]);
    });

    if (out.length < 3) {
      const fill = all.filter((x) => x.st === p.st && !out.includes(x));
      let k = hash(id);

      while (out.length < 3 && fill.length) {
        out.push(fill.splice(k % fill.length, 1)[0]);
        k++;
      }
    }

    return out.slice(0, 3);
  }

  // Add bag button and suggestions to the product card
  function decorate() {
    const c = $('#pcard.pp');
    if (!c) return;
    const add = $('.pp-add', c);
    if (!add) return;
    const id = add.dataset.addbag;
    if (!id) return;
    let l = $('.pp-look', c);
    if (l && l.dataset.for === id) return;
    if (l) l.remove();
    const items = lookFor(id);
    if (!items.length) return;
    const th = F().thumb || (() => '');

    add.insertAdjacentHTML(
      'afterend',
      `<div class="pp-look" data-for="${esc(id)}"><span>Complete the look</span><div>${items.map((p) => `<button type="button" data-lookopen="${esc(p.id)}"><i>${th(p)}</i><b>${esc(p.name)}</b></button>`).join('')}</div></div>`,
    );

    const more = $('.pp-more', c);

    if (more) {
      const d = [...more.querySelectorAll('.pp-r')].find((r) => /Delivery/i.test(r.textContent));

      if (d && !d.dataset.lnk) {
        d.dataset.lnk = 1;

        d.insertAdjacentHTML(
          'beforeend',
          ' <a href="#" data-pg="shipping" class="pp-lnk">Shipping &amp; returns</a>',
        );
      }
    }
  }

  /* ---------------- nav + footer links ---------------- */
  function navFix() {
    const nav = document.getElementById('topnav');
    if (!nav) return;

    if (!nav.querySelector('[data-bagnav]')) {
      const a = [...nav.querySelectorAll('a')].find((x) => /^Bag/.test(x.textContent.trim()));

      if (a) {
        a.setAttribute('data-bagnav', '');
        a.innerHTML = 'Bag (<span data-bagcount>0</span>)';
      }
    }

    if (!nav.querySelector('.nav-info')) {
      nav.insertAdjacentHTML(
        'beforeend',
        '<div class="nav-info">' +
          ORDER.filter((k) => k !== 'about')
            .map((k) => `<a href="#" data-pg="${k}">${PAGES[k].t}</a>`)
            .join('') +
          '</div>',
      );
    }

    paintCount();
  }

  // Footer links to the information pages
  function footer() {
    if ($('#rp-foot')) return;

    B.insertAdjacentHTML(
      'beforeend',
      '<nav id="rp-foot" aria-label="Information">' +
        ORDER.map((k) => `<a href="#" data-pg="${k}">${PAGES[k].t}</a>`).join('') +
        '</nav>',
    );
  }

  // Body classes that mean an overlay is open
  const OV = [
    'pz',
    'clo',
    'cat',
    'dw-open',
    'lb-open',
    'sr-open',
    'wl-open',
    'sg-open',
    'nav-open',
    'bag-open',
    'pg-open',
    'mdl-open',
  ];

  // Show the footer only on the home screen
  function homeNow() {
    const c = $('#counter');

    const atHome =
      c &&
      /^\s*00\b/.test(c.textContent) &&
      B.classList.contains('live') &&
      !B.classList.contains('rp-boot');

    const ov = OV.some((k) => B.classList.contains(k)) || B.classList.contains('inroom');
    const want = !!atHome && !ov;
    if (B.classList.contains('rp-home') !== want) B.classList.toggle('rp-home', want);
  }

  /* ---------------- events ---------------- */
  document.addEventListener(
    'click',
    (e) => {
      const t = e.target;
      if (!t.closest) return;
      let x;

      // Add to bag button
      if ((x = t.closest('[data-addbag]'))) {
        e.preventDefault();
        e.stopPropagation();

        if (x.classList.contains('ok')) {
          openBag();
          return;
        }

        addToBag(x.dataset.addbag);
        return;
      }

      if (t.closest('[data-bagnav]')) {
        e.preventDefault();
        e.stopPropagation();
        B.classList.remove('nav-open');
        openBag();
        return;
      }

      if (t.closest('[data-bagclose]')) {
        closeBag();
        return;
      }

      if ((x = t.closest('[data-pg]'))) {
        e.preventDefault();
        e.stopPropagation();
        B.classList.remove('nav-open');
        openPg(x.dataset.pg);
        return;
      }

      if (t.closest('[data-pgclose]')) {
        closePg();
        return;
      }

      // Quantity buttons, limited to between 1 and 9
      if ((x = t.closest('[data-bagq]'))) {
        const i = bag[+x.dataset.bagq];

        if (i) {
          i.qty += +x.dataset.d;
          if (i.qty < 1) bag.splice(+x.dataset.bagq, 1);
          else if (i.qty > 9) i.qty = 9;
          saveBag();
        }

        return;
      }

      if ((x = t.closest('[data-bagrm]'))) {
        bag.splice(+x.dataset.bagrm, 1);
        saveBag();
        return;
      }

      if (t.closest('[data-bagstore]')) {
        closeBag();
        setTimeout(() => window.__dw && window.__dw.goRoom('space'), 250);
        return;
      }

      if (t.closest('[data-bagwish]')) {
        closeBag();
        F().openWish && F().openWish();
        return;
      }

      if ((x = t.closest('[data-bagopen]'))) {
        const id = x.dataset.bagopen;
        closeBag();
        F().openProduct && F().openProduct(id);
        return;
      }

      if ((x = t.closest('[data-lookopen]'))) {
        e.preventDefault();
        e.stopPropagation();
        F().openProduct && F().openProduct(x.dataset.lookopen);
        return;
      }
    },
    true,
  );

  const prevEsc = window.__rpEsc;

  // Escape closes the bag or information page first
  window.__rpEsc = function (n) {
    if (B.classList.contains('bag-open')) {
      closeBag();
      n.preventDefault && n.preventDefault();
      return true;
    }

    if (B.classList.contains('pg-open')) {
      closePg();
      n.preventDefault && n.preventDefault();
      return true;
    }

    return prevEsc ? prevEsc(n) : false;
  };

  const prevAll = window.__rpCloseAll;

  window.__rpCloseAll = function () {
    closeBag();
    closePg();
    return prevAll && prevAll();
  };

  /* close the bag/pages when another overlay opens */
  new MutationObserver(() => {
    if (
      ['sr-open', 'wl-open', 'sg-open', 'cat', 'clo', 'dw-open', 'lb-open'].some((k) =>
        B.classList.contains(k),
      )
    ) {
      closeBag();
      closePg();
    }
  }).observe(B, { attributes: true, attributeFilter: ['class'] });

  window.__rpShop = { openBag, openPg, addToBag, lookFor, bag: () => bag.slice() };
  navFix();
  footer();
  paintCount();
  new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true });

  setInterval(() => {
    navFix();
    decorate();
    homeNow();
  }, 400);
})();

/* Lookbook > Models: roster grid + full character profiles */
(function () {
  'use strict';
  const B = document.body;
  const $ = (s, r) => (r || document).querySelector(s);

  const esc = (s) =>
    String(s).replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );

  /* fields flagged d:1 are working proposals in the roster doc, shown as-is and marked */
  const C = [
    {
      id: 'jay',
      n: 'Jay',
      full: 'Jay Pierre Reuter',
      from: 'Luxembourg',
      city: 'Luxembourg City',
      langs: 'Luxembourgish, French, German, English',
      role: 'The excuse-maker',
      look: 'Short, messy, jet-black hair and sharp features. A heather-grey Henley with the sleeves pushed up, very baggy dark indigo jeans, a studded black belt, a wallet chain, chunky black trainers and a thin chain necklace. Grey and navy.',
      voice: 'Young man, quick and defensive, trying to sound relaxed.',
      pers: 'Smooth until questioned.',
      wants: 'To seem effortlessly cool.',
      flaw: 'Defends obvious lies.',
      engine: 'A small fib grows with every question.',
      say: 'Define \u201cmy fault\u201d.',
      cult: 'Switches between three languages mid-excuse.',
      hobby: 'Fashion and styling outfits',
      shop: ['Tops', 'Baggy jeans', 'Belts', 'Chains'],
      pair: 'mia',
      pairT: 'Excuses against evidence',
    },
    {
      id: 'mia',
      n: 'Mia',
      full: 'Han Mi-a (\ud55c\ubbf8\uc544)',
      from: 'South Korea',
      city: 'Seoul',
      langs: 'Korean, English',
      role: 'The evidence keeper',
      look: 'Long brown hair with face-framing pieces and two silver butterfly clips. A charcoal cropped zip hoodie with a fur-trimmed hood over a baby-pink top with a silver star charm, low-rise dark bootcut jeans with a chain belt, black buckled boots and silver hoops. Charcoal, baby pink and chrome.',
      voice: 'Young woman, crisp, dry and controlled.',
      pers: 'Composed, observant and dry.',
      wants: 'Order.',
      flaw: 'Keeps evidence and can\u2019t let a win go.',
      engine: 'Produces proof at the worst moment.',
      say: 'I have a photo.',
      cult: 'Critiques everyone\u2019s instant noodle timing.',
      hobby: 'Photography',
      shop: ['Compact digital cameras'],
      pair: 'jay',
      pairT: 'Evidence against excuses',
      pair2: 'dewi',
      pair2T: 'Secrets against proof',
    },
    {
      id: 'sol',
      n: 'Sol',
      full: 'Solal \u00c9tienne Gagnon',
      from: 'Canada',
      city: 'Montreal',
      langs: 'French, English',
      role: 'The secret planner',
      look: 'Tousled brown hair, headphones round the neck and a plain mug in hand. A burgundy knit jumper over a cream collar, cream cargo trousers, burgundy trainers, a canvas satchel and a chunky watch.',
      voice: 'Young man, low, slow, very calm.',
      pers: 'Calm and courteous.',
      wants: 'An efficient flat.',
      flaw: 'Huge secret projects; never admits a plan has gone too far.',
      engine: 'Stays polite while things get absurd.',
      say: 'Bon. Noted.',
      cult: 'Qu\u00e9b\u00e9cois: drops French words into calm announcements.',
      hobby: 'PC building',
      shop: ['Translucent keyboards', 'Mice', 'Speakers'],
      pair: 'kadri',
      pairT: 'Two quiet people, very different plans',
    },
    {
      id: 'kezia',
      n: 'Kezia',
      full: 'Kezia Marie Baptiste',
      from: 'Trinidad and Tobago',
      city: 'Port of Spain',
      langs: 'English, Trinidadian English Creole',
      role: 'The storyteller',
      look: 'Long braids threaded with colourful beads, tinted shades pushed up on her head and hoop earrings. A bright orange zip hoodie over a white tank, a studded belt, flared dark denim and chunky white trainers, with a camcorder in hand.',
      voice: 'Young woman, lively, rhythmic, expressive.',
      pers: 'Magnetic; turns a shop run into an epic.',
      wants: 'An audience.',
      flaw: 'Exaggerates until someone checks.',
      engine: 'The flashback never matches what happened.',
      say: 'So, picture this.',
      cult: 'Calls hanging out \u201climing\u201d.',
      hobby: 'Filming home videos',
      shop: ['Camcorders'],
      pair: 'salma',
      pairT: 'Tall tales against investigation',
    },
    {
      id: 'bia',
      n: 'Bia',
      full: 'Beatriz Souza Oliveira',
      from: 'Brazil',
      city: 'Belo Horizonte',
      langs: 'Portuguese, English',
      role: 'The optimist',
      look: 'Big curly dark hair, gold hoops and a big smile. A yellow baby tee, layers of beaded necklaces and waist beads, stacked bracelets, camo cargo trousers with a chain, a woven shoulder bag and flip-flops.',
      voice: 'Young woman, bright, quick, affectionate.',
      pers: 'Warm and trusting.',
      wants: 'Everyone to feel welcome.',
      flaw: 'Says yes before asking what\u2019s involved.',
      engine: 'Brings a stray animal or stranger home.',
      say: 'He seems lovely!',
      cult: 'Apologises with homemade p\u00e3o de queijo.',
      hobby: 'Jewellery making',
      shop: ['Beaded jewellery', 'Phone charms'],
      pair: 'rafi',
      pairT: 'Sunshine against drama',
    },
    {
      id: 'salma',
      n: 'Salma',
      full: 'Salma Bennani',
      from: 'Morocco',
      city: 'Casablanca',
      langs: 'Moroccan Arabic (Darija), French, English',
      role: 'The detective',
      look: 'Dark hair pulled up with a hair stick and tinted rectangular glasses, a spare pair of shades in hand. A black and cream track jacket over a white tee, a chain belt, flared black trousers, chunky black shoes and a watch.',
      voice: 'Young woman, measured, pointed.',
      pers: 'Nosy and sharp.',
      wants: 'To solve the mystery first.',
      flaw: 'Usually suspects the wrong person.',
      engine: 'Builds a confident case on one clue.',
      say: 'Sit. I have questions.',
      cult: 'Pours mint tea before an accusation.',
      hobby: 'Collecting tinted glasses',
      shop: ['Y2K sunglasses', 'Glasses cases'],
      pair: 'kezia',
      pairT: 'Investigation against tall tales',
    },
    {
      id: 'hina',
      n: 'Hina',
      full: 'Hina Fatima Qureshi',
      from: 'Pakistan',
      city: 'Lahore',
      langs: 'Urdu, Punjabi, English',
      role: 'The big sister',
      look: 'A long dark braid, gold hair clips and gold jhumka earrings. A plum embroidered top, bootcut denim, stacks of gold bangles, silver flats and a small embroidered potli bag, with a flip phone in hand.',
      voice: 'Young woman, direct, warm, commanding.',
      pers: 'Fearless; feeds everyone and takes charge.',
      wants: 'Her people sorted.',
      flaw: 'Helps uninvited, with conditions.',
      engine: 'A meal turns into a list of jobs.',
      say: 'Eat first. Then fix it.',
      cult: 'Feeds you, then asks the favour.',
      hobby: 'Nail art and mehndi',
      shop: ['Press-on nails', 'Hair clips'],
      pair: 'qais',
      pairT: 'A battle over who hosts',
    },
    {
      id: 'kadri',
      n: 'Kadri',
      full: 'Kadri Tamm',
      from: 'Estonia',
      city: 'Tartu',
      langs: 'Estonian, English',
      role: 'The fixer who is usually right',
      look: 'Short blonde hair with a fringe, goggles pushed up on her head and a hair clip. A silver puffer gilet over a slate-blue top, blue utility cargo trousers with a tool pouch and a coil of cable, tan boots and a flip phone in hand.',
      voice: 'Young woman, flat, brief, deadpan.',
      pers: 'Quiet and practical.',
      wants: 'No fuss.',
      flaw: 'Forgets to explain drastic solutions.',
      engine: 'Solves the problem in the most alarming correct way.',
      say: 'Done.',
      cult: 'Thinks a sauna fixes anything.',
      hobby: 'Repairing old gadgets',
      shop: ['Refurbished flip phones'],
      pair: 'sol',
      pairT: 'Quiet plans collide',
    },
    {
      id: 'dewi',
      n: 'Dewi',
      full: 'Dewi Anggraini Wibowo',
      from: 'Indonesia',
      city: 'Yogyakarta',
      langs: 'Indonesian, Javanese, English',
      role: 'The peacekeeper',
      look: 'Black hair in low pigtails with butterfly clips and a pearl necklace. A pastel lilac cardigan over a white cami, a frilled denim mini skirt, white knee socks and lilac platform shoes, with a mini shoulder bag and a sketchbook.',
      voice: 'Young woman, soft, innocent-sounding.',
      pers: 'Sweet; secretly enjoys chaos.',
      wants: 'Harmony, with some entertainment.',
      flaw: 'Passes \u201chelpful\u201d information to both sides.',
      engine: 'Starts the argument she offers to settle.',
      say: 'I probably shouldn\u2019t say.',
      cult: 'Carries her own sambal everywhere.',
      hobby: 'Drawing comics and making art',
      shop: ['Original art prints', 'Sticker packs'],
      pair: 'mia',
      pairT: 'Secrets against proof',
    },
    {
      id: 'kwame',
      n: 'Kwame',
      full: 'Kwame Owusu Mensah',
      from: 'Ghana',
      city: 'Kumasi',
      langs: 'Twi, English',
      role: 'The organiser',
      look: 'Short hair, a big grin, headphones round the neck and layered silver chains. An oversized dark-green sports jersey (no real badges) over a white tee, wristbands, black track trousers with white stripes, a cross-body bag and chunky trainers, with a purple handheld console in hand.',
      voice: 'Young man, big, upbeat, persuasive.',
      pers: 'Energetic and competitive.',
      wants: 'To win.',
      flaw: 'Changes rules when losing.',
      engine: 'Turns a chore into a league.',
      say: 'New rule.',
      cult: 'Defends Ghanaian jollof against anyone.',
      hobby: 'Gaming',
      shop: ['Retro consoles', 'Handhelds', 'Games'],
      pair: 'mateo',
      pairT: 'Rules against improvisation',
    },
    {
      id: 'qais',
      n: 'Qais',
      full: 'Qais bin Salim Al Kathiri',
      from: 'Oman',
      city: 'Salalah',
      langs: 'Arabic, English',
      role: 'The host',
      look: 'Short dark hair and a warm smile, with a glass of tea in hand. A cream zip-up knit with a brown collar over a white tee, relaxed dark trousers, a chrome watch, tan boots, a tiny lava-lamp keyring and a strand of fairy lights wound round his wrist.',
      voice: 'Young man, gentle, courteous, unhurried.',
      pers: 'Gracious and over-generous.',
      wants: 'Guests to feel looked after.',
      flaw: 'Can\u2019t say no, even with an empty fridge.',
      engine: 'The more guests arrive, the wilder the rescue.',
      say: 'Stay for one more.',
      cult: 'Burns frankincense in a crisis; misses Salalah\u2019s monsoon season; shares Omani halwa.',
      hobby: 'Styling the room for guests',
      shop: ['Lava lamps', 'Fairy lights', 'Room decor'],
      pair: 'hina',
      pairT: 'A battle over who hosts',
    },
    {
      id: 'rafi',
      n: 'Rafi',
      full: 'Rafiul Karim Chowdhury',
      from: 'Bangladesh',
      city: 'Dhaka',
      langs: 'Bengali, English',
      role: 'The romantic',
      look: 'Dark wavy hair, headphones round the neck and a shell necklace. An open olive-striped short-sleeve shirt over a white tee, baggy mid-wash jeans with a wallet chain, white trainers and a portable CD player, with a spare disc in hand.',
      voice: 'Young man, expressive, theatrical.',
      pers: 'Dramatic and heartfelt.',
      wants: 'A grand love story.',
      flaw: 'Misses obvious signals.',
      engine: 'Treats a small problem as tragedy.',
      say: 'This changes everything.',
      cult: 'Quotes Bengali poetry over a missed bus.',
      hobby: 'Music: mix CDs and song lyrics',
      shop: ['Portable CD players', 'MP3 players', 'Wired headphones'],
      pair: 'bia',
      pairT: 'Drama against sunshine',
    },
    {
      id: 'mateo',
      n: 'Mateo',
      full: 'Mateo Alejandro Hern\u00e1ndez Ruiz',
      from: 'Mexico',
      city: 'Mexico City',
      langs: 'Spanish, English',
      role: 'The DIY man',
      look: 'Dark hair under a backwards cap and a confident grin. A dark-red ringer tee with a cream trim and a bold abstract graphic, distressed carpenter jeans, a tool belt with pens and keys, a wrist band and worn trainers, with a customised skateboard under his arm.',
      voice: 'Young man, relaxed, reassuring.',
      pers: 'Confident and willing.',
      wants: 'To be the one who fixes it.',
      flaw: 'Makes every repair worse.',
      engine: 'Each fix creates a bigger problem.',
      say: 'Five-minute job.',
      cult: 'Apologises with chilaquiles.',
      hobby: 'Skateboarding and customising his board',
      shop: ['Skate decks', 'Caps', 'Bags'],
      pair: 'kwame',
      pairT: 'Improvisation against rules',
    },
  ];

  // Order the models appear in the roster
  const ORDER = [
    'jay',
    'mia',
    'sol',
    'kezia',
    'kwame',
    'bia',
    'qais',
    'salma',
    'rafi',
    'hina',
    'mateo',
    'kadri',
    'dewi',
  ];

  const BY = {};
  C.forEach((c) => (BY[c.id] = c));
  C.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  const IMG = (id) => 'm/' + id + '.webp';
  const P = () => '<span class="md-d" title="Working proposal, not confirmed yet">\u2731</span>';

  // Build the models screen
  function build() {
    if ($('#mdl')) return;

    const tiles = C.map(
      (c) =>
        `<button type="button" class="md-t" data-mdp="${c.id}" aria-label="${esc(c.n)}, ${esc(c.role)}"><span class="md-ph"><img alt="${esc(c.n)}, AI generated character" src="${IMG(c.id)}"></span><b>${esc(c.n)}</b><small>${esc(c.role)}</small><i>${esc(c.from)}</i></button>`,
    ).join('');

    B.insertAdjacentHTML(
      'beforeend',
      `<div id="mdl" role="dialog" aria-label="Models" aria-hidden="true">
 <div class="md-bar"><button type="button" class="md-back" data-mdback aria-label="Back">\u2039 <span data-mdbl>Lookbook</span></button><span class="md-t1" data-mdtt>Models</span><button type="button" class="md-x" data-mdx aria-label="Close">&times;</button></div>
 <div class="md-v md-roster"><div class="md-wrap"><p class="md-lead">Meet the crew. Thirteen friends from thirteen countries, all studying in the same UK city. Pick anyone to read their full profile.</p><div class="md-g">${tiles}</div><p class="md-note">Characters are fictional and AI generated. \u2731 marks working details that are not confirmed yet.</p></div></div>
 <div class="md-v md-prof" hidden></div></div>`,
    );

    const m = $('#mdl');

    ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'mousedown'].forEach((t) =>
      m.addEventListener(t, (e) => e.stopPropagation(), { passive: true }),
    );
  }

  let cur = null;

  // Switch between the roster and one model profile
  function setView(id) {
    const ro = $('#mdl .md-roster'),
      pr = $('#mdl .md-prof');

    const bl = $('#mdl [data-mdbl]'),
      tt = $('#mdl [data-mdtt]');

    if (!id) {
      ro.hidden = false;
      pr.hidden = true;
      bl.textContent = 'Lookbook';
      tt.textContent = 'Models';
      cur = null;
      ro.scrollTop = 0;
      return;
    }

    const c = BY[id];
    if (!c) return;
    cur = id;

    const i = C.indexOf(c),
      nx = C[(i + 1) % C.length],
      pv = C[(i + C.length - 1) % C.length];

    const pr1 = BY[c.pair],
      pr2 = c.pair2 && BY[c.pair2];

    const pairBtn = (p, t) =>
      `<button type="button" class="md-pair" data-mdp="${p.id}"><img alt="" src="${IMG(p.id)}"><span><b>${esc(p.n)}</b><small>${esc(t)}</small></span></button>`;

    pr.innerHTML = `<div class="md-pw"><div class="md-pic"><img alt="${esc(c.n)}, AI generated character" src="${IMG(c.id)}"><em>AI generated character</em></div>
 <div class="md-info"><div class="md-hd"><small>${String(i + 1).padStart(2, '0')} / ${C.length}</small><h2>${esc(c.n)}</h2><p>${esc(c.full)}</p><p class="md-sub">${esc(c.role)} ${P()} \u00b7 ${esc(c.from)}</p><blockquote>\u201c${esc(c.say)}\u201d</blockquote></div>
 <section><h3>Looks and style</h3><p>${esc(c.look)}</p><dl><dt>Voice ${P()}</dt><dd>${esc(c.voice)}</dd></dl></section>
 <section><h3>Personality and saying</h3><p class="md-big">${esc(c.pers)}</p><dl><dt>Wants ${P()}</dt><dd>${esc(c.wants)}</dd><dt>Flaw</dt><dd>${esc(c.flaw)}</dd><dt>Comedy engine ${P()}</dt><dd>${esc(c.engine)}</dd></dl></section>
 <section><h3>Hobby and shop link</h3><p class="md-big">${esc(c.hobby)} ${P()}</p><div class="md-chips">${c.shop.map((s) => `<span>${esc(s)}</span>`).join('')}</div><p class="md-fine">Possible products ${P()}. Not confirmed stock.</p><button type="button" class="md-shop" data-mdshop>Browse The Store</button></section>
 <section><h3>Pairings and facts</h3><div class="md-pairs">${pairBtn(pr1, c.pairT)}${pr2 ? pairBtn(pr2, c.pair2T) : ''}</div><dl><dt>Cultural detail</dt><dd>${esc(c.cult)}</dd><dt>From</dt><dd>${esc(c.from)}</dd><dt>Home city ${P()}</dt><dd>${esc(c.city)}</dd><dt>Languages ${P()}</dt><dd>${esc(c.langs)}</dd></dl></section>
 <div class="md-nav"><button type="button" data-mdp="${pv.id}">\u2039 ${esc(pv.n)}</button><button type="button" data-mdp="${nx.id}">${esc(nx.n)} \u203a</button></div></div></div>`;

    $('#mdl .md-roster').hidden = true;
    pr.hidden = false;
    pr.scrollTop = 0;
    bl.textContent = 'Models';
    tt.textContent = c.n;
  }

  function open(id) {
    build();
    B.classList.add('mdl-open');
    $('#mdl').setAttribute('aria-hidden', 'false');
    setView(id || null);
  }

  function close() {
    if (!B.classList.contains('mdl-open')) return;
    B.classList.remove('mdl-open');
    const m = $('#mdl');
    m && m.setAttribute('aria-hidden', 'true');
    cur = null;
  }

  function back() {
    if (cur) setView(null);
    else close();
  }

  // Clicks on the models screen
  document.addEventListener(
    'click',
    (e) => {
      const t = e.target;
      if (!t.closest) return;
      let x;

      /* Models tab in the Lookbook room tile / overlay */
      if ((x = t.closest('[data-lbt="models"]'))) {
        e.preventDefault();
        e.stopPropagation();
        const m = x.closest('.lbm');

        if (m) {
          m.querySelectorAll('[data-lbt]').forEach((b) =>
            b.classList.toggle('on', b.dataset.lbt === 'rooms'),
          );

          m.querySelectorAll('.lbm-pane').forEach((q) => (q.hidden = q.dataset.p !== 'rooms'));
        }

        open();
        return;
      }

      if (t.closest('[data-lbtab="models"]')) {
        e.preventDefault();
        e.stopPropagation();
        open();
        return;
      }

      if (t.closest('[data-mdx]')) {
        close();
        return;
      }

      if (t.closest('[data-mdback]')) {
        back();
        return;
      }

      if ((x = t.closest('[data-mdp]'))) {
        e.preventDefault();
        setView(x.dataset.mdp);
        return;
      }

      if (t.closest('[data-mdshop]')) {
        close();

        try {
          window.__lb && window.__lb.shut && 0;
        } catch {
          /* ignore */
        }

        setTimeout(() => {
          window.__dw && window.__dw.goRoom('space');
        }, 200);

        return;
      }
    },
    true,
  );

  // Arrow keys move between models
  addEventListener('keydown', (e) => {
    if (!B.classList.contains('mdl-open') || !cur) return;
    const i = C.findIndex((c) => c.id === cur);

    if (e.key === 'ArrowRight') {
      setView(C[(i + 1) % C.length].id);
    } else if (e.key === 'ArrowLeft') {
      setView(C[(i + C.length - 1) % C.length].id);
    }
  });

  const prevEsc = window.__rpEsc;

  // Escape steps back from a profile before anything else closes
  window.__rpEsc = function (n) {
    if (B.classList.contains('mdl-open')) {
      back();
      n.preventDefault && n.preventDefault();
      n.stopImmediatePropagation && n.stopImmediatePropagation();
      return true;
    }

    return prevEsc ? prevEsc(n) : false;
  };

  const prevAll = window.__rpCloseAll;

  window.__rpCloseAll = function () {
    close();
    return prevAll && prevAll();
  };

  window.__rpModels = { open, close, roster: C };

  /* build now so the portraits are already loaded (no lazy loading) */
  const iv = setInterval(() => {
    if (document.body) {
      build();
      clearInterval(iv);
    }
  }, 200);
})();
