/* upload.html se aayi photo/video ko gallery aur videos section me jodta hai.
   Isko gallery.js aur videos.js ke BAAD lagana hai. */
(() => {
  const CLOUD = 'doczpattu', TAG = 'dadaji';
  const PHOTO_HOME = 2;                          /* index page par kitni photo dikhe */
  const photos = document.querySelector('#album .album');
  const videos = document.querySelector('#vgrid, #videoPage');

  const list = async type => {
    try {
      const r = await fetch(`https://res.cloudinary.com/${CLOUD}/${type}/list/${TAG}.json`);
      return r.ok ? (await r.json()).resources.sort((a, b) => a.version - b.version) : [];
    } catch { return []; }
  };
  const url = (type, r, ext) => `https://res.cloudinary.com/${CLOUD}/${type}/upload/f_auto,q_auto/v${r.version}/${encodeURI(r.public_id)}.${ext}`;

  /* index page par sirf shuru wali kuch dikhen, chahe list baad me load ho */
  const limit = (grid, n) => {
    const run = () => [...grid.children].forEach((x, i) => x.hidden = i >= n);
    new MutationObserver(run).observe(grid, { childList: true });
    run();
  };

  if (photos) list('image').then(items => {
    items.forEach(r => {                          /* nayi photo purani ke baad */
      const src = url('image', r, r.format);
      const b = document.createElement('button'), img = new Image();
      b.type = 'button'; img.src = src; img.alt = 'Yaad'; b.appendChild(img);
      b.onclick = () => {
        const view = document.querySelector('dialog');
        view.innerHTML = `<img src="${src}" alt="">`; view.showModal();
      };
      b.dataset.up = '1';
      photos.append(b);
    });
    /* purani photo der se load ho tab bhi upload wali aakhir me hi rahe */
    new MutationObserver(() => {
      const all = [...photos.children], first = all.findIndex(x => x.dataset.up);
      if (first >= 0 && all.slice(first).some(x => !x.dataset.up)) photos.append(...all.filter(x => x.dataset.up));
    }).observe(photos, { childList: true });
    if (!document.getElementById('albumPage')) {
      limit(photos, PHOTO_HOME);
      if (items.length) document.querySelector('#album .more').hidden = false;
    }
  });

  /* upload wali video index page par NAHI aati, sirf videos.html par */
  if (videos) list('video').then(items => {
    if (videos.id === 'vgrid') {
      const more = document.querySelector('a[href="videos.html"].btn-solid');
      if (more && items.length) more.hidden = false;   /* wahan jaane ka button */
      return;
    }
    items.forEach(r => {
      const v = document.createElement('video');
      v.src = url('video', r, 'mp4') + '#t=0.1';
      v.controls = true; v.playsInline = true; v.preload = 'metadata';
      videos.append(v);
    });
  });
})();
