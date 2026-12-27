(() => {
  const form = document.getElementById('cform');
  if (!form) return;
  const KEY = 'shraddhanjali', C = CONFIG.contact;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const el = (tag, cls) => Object.assign(document.createElement(tag), { className: cls || '' });
  document.head.insertAdjacentHTML('beforeend', `<style>
  .varsha{position:fixed;inset:0;width:100%;height:100%;z-index:450;pointer-events:none}
  .smriti{position:relative;width:min(100%,340px);margin:24px 0 70px}
  .smriti img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:180px 180px 20px 20px;border:3px solid var(--glow);background:#15110e;display:block}
  .smriti canvas{position:absolute;left:0;top:0;width:100%;pointer-events:none}
  .diya{position:absolute;left:50%;bottom:-62px;width:120px;margin-left:-60px;overflow:visible;filter:drop-shadow(0 0 24px #ff9d2e)}
  .lau{transform-origin:60px 52px;animation:lau .5s ease-in-out infinite alternate}
  @keyframes lau{from{transform:scale(1,1) rotate(-3deg)}to{transform:scale(.9,1.14) rotate(3deg)}}
  .suchi{list-style:none;margin-top:14px;max-height:220px;overflow:auto}
  .suchi li{padding:10px 0;border-bottom:1px solid rgba(255,255,255,.12);font-size:14px;overflow-wrap:anywhere}
  </style>`);

  /* phool banana: genda aur gulab */
  function flower(colors, petals) {
    const c = el('canvas'); c.width = c.height = 160;
    const x = c.getContext('2d'); x.translate(80, 80);
    colors.forEach((col, ring) => {
      const R = 74 - ring * 13, n = petals - ring * 2;
      for (let i = 0; i < n; i++) {
        x.save(); x.rotate(i / n * 6.283 + ring * .4 + rnd(-.1, .1));
        const g = x.createLinearGradient(0, 0, R, 0);
        g.addColorStop(0, '#5a1c00'); g.addColorStop(.45, col); g.addColorStop(1, col);
        x.fillStyle = g; x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 6;
        x.beginPath(); x.moveTo(0, 0);
        x.bezierCurveTo(R * .4, -R * .42, R, -R * .36, R * .92, -R * .08);
        x.quadraticCurveTo(R * 1.04, 0, R * .92, R * .08);
        x.bezierCurveTo(R, R * .36, R * .4, R * .42, 0, 0);
        x.fill(); x.restore();
      }
    });
    return c;
  }
  let sprites = [
    flower(['#f28a00', '#ff9d0a', '#ffb01f', '#ffbf33', '#ffca45'], 17),
    flower(['#e8b400', '#f6c90e', '#ffd91f', '#ffe040', '#ffe866'], 17),
    flower(['#9e0a1f', '#b80f28', '#cc1632', '#de2440', '#ee3a52'], 11),
    flower(['#d9d4c7', '#eae6da', '#f5f2e9', '#fffdf6', '#ffffff'], 13)
  ];

  /* 2. photo, mala aur jalta deepak */
  const box = el('div', 'smriti');
  box.innerHTML = `<img alt=""><canvas width="340" height="425"></canvas>
  <svg class="diya" viewBox="0 0 120 100"><g class="lau"><path d="M60 4C78 28 76 52 60 54C44 52 42 28 60 4Z" fill="#ff8a00"/><path d="M60 22C70 36 68 50 60 52C52 50 50 36 60 22Z" fill="#ffe45c"/></g>
  <path d="M8 56Q60 66 112 56Q104 96 60 98Q16 96 8 56Z" fill="#a4501f"/><ellipse cx="60" cy="58" rx="52" ry="7" fill="#d9813d"/></svg>`;
  box.querySelector('img').src = document.getElementById('photo').src;
  box.querySelector('img').alt = CONFIG.name;
  document.getElementById('cText').after(box);
  function drawMala() {
    const c = box.querySelector('canvas'), x = c.getContext('2d');
    x.clearRect(0, 0, 340, 425);
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      x.drawImage(sprites[i % 2], 10 + t * 300, 150 + Math.sin(t * Math.PI) * 180, 34, 34);
    }
  }

  /* 3. phool varsha */
  function varsha() {
    const c = el('canvas', 'varsha'); document.body.appendChild(c);
    const w = c.width = innerWidth, h = c.height = innerHeight, x = c.getContext('2d');
    const P = Array.from({ length: 110 }, () => ({ x: rnd(0, w), y: rnd(-h, 0), v: rnd(2, 5), s: rnd(22, 52), a: rnd(0, 6), t: Math.floor(rnd(0, 4)) }));
    const t0 = performance.now();
    (function step(now) {
      x.clearRect(0, 0, w, h);
      P.forEach(p => {
        p.y += p.v; p.a += .03;
        x.save(); x.translate(p.x + Math.sin(p.a) * 30, p.y); x.rotate(p.a);
        x.drawImage(sprites[p.t], -p.s / 2, -p.s / 2, p.s, p.s); x.restore();
      });
      if (now - t0 < 6000) requestAnimationFrame(step); else c.remove();
    })(t0);
  }

  /* 4. record */
  const list = el('ul', 'suchi'); form.appendChild(list);
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  function render() {
    list.replaceChildren(...read().reverse().map(r => {
      const li = el('li');
      li.textContent = `🌼 ${r.name} (${r.date})${r.message ? ': ' + r.message : ''}`;
      return li;
    }));
  }
  form.elements.email.placeholder = 'Email (zaruri nahi)';

  document.addEventListener('submit', async e => {
    if (e.target !== form) return;
    e.preventDefault(); e.stopPropagation();   /* purana email wala code rok do */
    const fd = new FormData(form), msg = document.getElementById('fmsg');
    const name = fd.get('name').trim();
    msg.style.color = '#ff7a6b';
    if (fd.get('_gotcha')) return;
    if (!name) { msg.textContent = 'Kripya apna naam likhiye.'; return; }
    varsha();
    const rec = { name, message: fd.get('message').trim(), date: new Date().toLocaleDateString('en-IN') };
    let saved = true;
    try { localStorage.setItem(KEY, JSON.stringify([...read(), rec])); } catch { saved = false; }
    render();
    msg.style.color = 'var(--muted)';
    if (!C.endpoint) {
      msg.textContent = saved ? 'Shraddhanjali is phone/computer par darj ho gayi. 🙏' : 'Is browser mein record save nahi ho saka.';
      form.reset(); return;
    }
    if (C.accessKey) fd.append('access_key', C.accessKey);
    if (!fd.get('email')) fd.delete('email');
    try {
      const r = await fetch(C.endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!r.ok) throw 0;
      msg.textContent = 'Aapki shraddhanjali parivaar tak pahunch gayi. 🙏'; form.reset();
    } catch { msg.style.color = '#ff7a6b'; msg.textContent = 'Bhej nahi paaye, kripya dobara koshish karein.'; }
  }, true);

  const ready = () => { drawMala(); };
  ready(); render();
  /* asli phool ki photo (transparent PNG) ho to wahi use hogi */
  const real = new Image();
  real.onload = () => { sprites = [real, real, real, real]; ready(); };
  real.src = 'image/phool.png';
})();
