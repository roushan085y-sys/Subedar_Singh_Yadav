(() => {
  /* ✏️ Cloudinary ke video link yahan paste karo, har link quotes me aur aakhir me comma */
  const VIDEOS = [
    'https://res.cloudinary.com/doczpattu/video/upload/v1798378960/WhatsApp_Video_2026-12-27_at_5.45.58_PM_qohrqu.mp4',

    'https://res.cloudinary.com/doczpattu/video/upload/v1798293071/WhatsApp_Video_2026-12-26_at_7.16.49_PM_zpsgmz.mp4',
    'https://res.cloudinary.com/doczpattu/video/upload/v1798293072/WhatsApp_Video_2026-12-26_at_7.16.29_PM_wmwg8n.mp4',
    'https://res.cloudinary.com/doczpattu/video/upload/v1798378949/Snapchat-2304442_nbqdue.mp4',
    'https://res.cloudinary.com/doczpattu/video/upload/v1798378942/Snapchat-1750980546_nrkgqu.mp4',
    'https://res.cloudinary.com/doczpattu/video/upload/v1798378942/Snapchat-584346412_psx3yc.mp4',
    'https://res.cloudinary.com/doczpattu/video/upload/v1798378942/Snapchat-2124781629_ggrm61.mp4',
    'https://res.cloudinary.com/doczpattu/video/upload/v1798378984/Snapchat-1801883643_jltvmo.mp4',
    'https://res.cloudinary.com/doczpattu/video/upload/v1798379002/Snapchat-577039208_sy3kch.mp4',
    // 'https://res.cloudinary.com/aapka-naam/video/upload/video1.mp4',
  ];
  /* Cloudinary link ko apne aap halka aur tez banata hai */
  const fast = u => u.includes('res.cloudinary.com') ? u.replace('/upload/', '/upload/f_auto,q_auto/') : u;
  /* YouTube video ho to uski ID yahan likho, e.g. ['dQw4w9WgXcQ'] */
  const YOUTUBE = [];
  const page = document.getElementById('videoPage');     /* videos.html par milta hai */
  const home = document.getElementById('vgrid');
  const grid = page || home;
  if (!grid) return;

  document.head.insertAdjacentHTML('beforeend', `<style>
  .vlist{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:22px;margin-top:clamp(36px,5vw,60px)}
  .vlist video,.vlist iframe{display:block;width:100%;aspect-ratio:16/9;background:#000;border:1px solid rgba(255,255,255,.14);border-radius:20px;animation:vup .8s backwards}
  @keyframes vup{from{opacity:0;transform:translateY(30px)}}
  </style>`);
  grid.className = 'vlist';
  grid.innerHTML = '';

  const more = document.createElement('a');
  more.className = 'btn-solid';
  more.href = 'videos.html';
  more.textContent = 'Saari videos dekhein →';
  more.style.marginTop = '30px';
  more.hidden = true;
  if (!page) grid.after(more);

  let count = 0;
  function add(tag, src) {
    count++;
    if (!page && count > 2) { more.hidden = false; return; }
    const v = document.createElement(tag);
    v.src = src;
    if (tag === 'video') { v.controls = true; v.playsInline = true; v.preload = 'metadata'; }
    else { v.allow = 'fullscreen'; v.title = 'Video ' + count; }
    grid.appendChild(v);
  }

  /* ek video chale to baaki ruk jaayein */
  grid.addEventListener('play', e => grid.querySelectorAll('video').forEach(v => v !== e.target && v.pause()), true);

  /* video/1.mp4, 2.mp4, 3.mp4... apne aap load hoti hain */
  function find(n) {
    if (!page && count > 2) return;
    const probe = document.createElement('video');
    probe.preload = 'metadata';
    probe.onloadedmetadata = () => { add('video', `video/${n}.mp4#t=0.1`); find(n + 1); };
    probe.onerror = () => {
      YOUTUBE.forEach(id => add('iframe', `https://www.youtube.com/embed/${id}`));
      if (!count) grid.textContent = 'video folder mein 1.mp4, 2.mp4... naam se video rakhiye.';
    };
    probe.src = `video/${n}.mp4`;
  }
  if (!VIDEOS.length) return find(1);
  VIDEOS.forEach(u => u.includes('/embed') ? add('iframe', u) : add('video', fast(u) + '#t=0.1'));
  YOUTUBE.forEach(id => add('iframe', `https://www.youtube.com/embed/${id}`));
})();
