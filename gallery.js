(() => {
  /* ✏️ Cloudinary ke photo link yahan paste karo, har link quotes me aur aakhir me comma */
  const PHOTOS = [ 
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291867/IMG_20261223_221028_100.jpg_qgryex.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291868/IMG-20251231-WA0058.jpg_mlnulq.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291868/IMG_20261223_221048_825.jpg_gkvejc.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291869/1740116725389.jpg_tc4ixu.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291868/IMG_20261223_221027_865.jpg_yocssz.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291869/IMG-20260209-WA0019.jpg_rwn4w4.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291869/IMG_20261223_221048_076.jpg_goszy2.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291867/IMG_20261223_221048_067.jpg_h3yirh.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291866/IMG_20261223_221048_902.jpg_iqprl7.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291866/IMG_20260209_205818.jpg_t3z3ck.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291866/IMG_20261223_221040_924.jpg_ig3wtp.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291865/IMG_20261223_221041_067.jpg_uul6ov.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291863/Snapchat-42309022.jpg_klnpri.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293015/WhatsApp_Image_2026-12-26_at_7.18.39_PM_zxzlig.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293066/WhatsApp_Image_2026-12-26_at_7.16.17_PM_y09rtj.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293066/WhatsApp_Image_2026-12-26_at_7.16.50_PM_rxelan.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293066/WhatsApp_Image_2026-12-26_at_7.16.17_PM_y09rtj.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293015/WhatsApp_Image_2026-12-26_at_7.18.38_PM_1_qkoq1n.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293014/WhatsApp_Image_2026-12-26_at_7.18.36_PM_1_qof3t9.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293014/WhatsApp_Image_2026-12-26_at_7.18.38_PM_cl8yfq.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293014/WhatsApp_Image_2026-12-26_at_7.18.36_PM_bf9nrn.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293014/WhatsApp_Image_2026-12-26_at_7.18.38_PM_cl8yfq.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798297807/WhatsApp_Image_2026-12-26_at_8.39.02_PM_wvicfs.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293014/WhatsApp_Image_2026-12-26_at_7.18.36_PM_1_qof3t9.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291870/IMG_20250706_174652.jpg_hpcub0.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293014/WhatsApp_Image_2026-12-26_at_7.18.38_PM_2_kuzira.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291867/IMG_20261223_221048_010.jpg_jg0xse.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291867/1740116725479.jpg_o1ipq5.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291866/IMG_20250131_203435.jpg_eb6cv7.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291864/IMG_20261223_221027_742.jpg_zjp7dj.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293014/WhatsApp_Image_2026-12-26_at_7.18.37_PM_2_znpbd8.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798293015/WhatsApp_Image_2026-12-26_at_7.18.37_PM_bnaq2i.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291869/Snapchat-209479017.jpg_gmvcfc.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798291868/IMG_20261223_221027_698.jpg_z39ldi.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798297808/WhatsApp_Image_2026-12-26_at_8.39.01_PM_beiajr.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798378944/WhatsApp_Image_2026-12-27_at_5.45.53_PM_ktnt6n.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798378943/WhatsApp_Image_2026-12-27_at_5.45.56_PM_zhtx12.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798378951/WhatsApp_Image_2026-12-27_at_5.45.45_PM_yxfczn.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798378953/WhatsApp_Image_2026-12-27_at_5.45.57_PM_1_xzosbm.jpg',
    'https://res.cloudinary.com/doczpattu/image/upload/v1798378939/WhatsApp_Image_2026-12-27_at_5.45.57_PM_j0z7vb.jpg',



    // 'https://res.cloudinary.com/aapka-naam/image/upload/photo1.jpg',
    
  ];
  /* Cloudinary link ko apne aap halka aur tez banata hai */
  const fast = u => u.includes('res.cloudinary.com') ? u.replace('/upload/', '/upload/f_auto,q_auto/') : u;
  const next = document.getElementById('reviews');
  const page = document.getElementById('albumPage');   /* gallery.html par milta hai */
  if (!next && !page) return;
  const FIRST = 2;   /* index page par pehle kitni photo dikhe */

  document.head.insertAdjacentHTML('beforeend', `<style>
  .album{columns:3 260px;column-gap:18px;margin-top:clamp(36px,5vw,60px)}
  .album button{display:block;width:100%;margin-bottom:18px;padding:0;border:1px solid rgba(255,255,255,.14);border-radius:18px;overflow:hidden;background:#111;cursor:zoom-in;break-inside:avoid;animation:up .8s backwards}
  .album img{display:block;width:100%;transition:transform .7s,filter .4s;filter:brightness(.9)}
  .album button:hover img{transform:scale(1.06);filter:none}
  .album button[hidden]{display:none}
  .more{margin-top:18px}
  @keyframes up{from{opacity:0;transform:translateY(26px)}}
  dialog{margin:auto;border:0;background:transparent;max-width:94vw}
  dialog::backdrop{background:rgba(0,0,0,.92)}
  dialog img{display:block;max-width:92vw;max-height:88vh;border-radius:14px;cursor:zoom-out}
  </style>`);

  const html = `<section class="next" id="album">
    <h2>Dada ji ki gallery</h2>
    <div class="album"></div>
    <p class="khali" style="color:var(--muted);margin-top:20px" hidden>image/gallery folder mein 1.jpg, 2.jpg... naam se photo rakhiye.</p>
    <a class="btn-solid more" href="gallery.html" hidden>Aur dekhein →</a>
  </section>`;
  if (page) page.innerHTML = html; else next.insertAdjacentHTML('beforebegin', html);
  const sec = document.getElementById('album'), grid = sec.querySelector('.album'), more = sec.querySelector('.more');
  const view = document.createElement('dialog');
  view.onclick = () => view.close();
  document.body.appendChild(view);

  function update() {
    if (page) return;                       /* gallery page par sab dikhe */
    [...grid.children].forEach((x, i) => x.hidden = i >= FIRST);
    more.hidden = !grid.children.length;
  }

  /* 1, 2, 3... number wali photo apne aap load hoti hai; jahan number tootega wahan ruk jayega */
  const show = (src, n, done) => {
    const img = new Image();
    img.onload = () => {
      const b = document.createElement('button');
      b.type = 'button'; img.alt = `Yaad ${n}`; b.appendChild(img); b.style.order = n;
      b.onclick = () => { view.innerHTML = `<img src="${src}" alt="">`; view.showModal(); };
      grid.appendChild(b); update(); if (done) done();
    };
    return img;
  };
  const find = (n, ext = 0) => {
    const types = ['jpg', 'jpeg', 'png', 'webp'];
    if (ext >= types.length) { sec.querySelector('.khali').hidden = n > 1; return; }
    const src = `image/gallery/${n}.${types[ext]}`;
    const img = show(src, n, () => find(n + 1));
    img.onerror = () => find(n, ext + 1);
    img.src = src;
  };
  /* link diye hain to wahi dikhenge, warna image/gallery folder wali photo */
  if (!PHOTOS.length) return find(1);
  const next1 = i => {                      /* ek-ek karke, taaki order wahi rahe */
    if (i >= PHOTOS.length) return;
    const src = fast(PHOTOS[i]), img = show(src, i + 1, () => next1(i + 1));
    img.onerror = () => next1(i + 1);
    img.src = src;
  };
  next1(0);
})();
