/* upload page wali sunehri theme. Har page par </body> se theek pehle lagayein. */
(() => {
  document.head.insertAdjacentHTML('beforeend', `<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap" rel="stylesheet">
  <style>
  :root{--glow:#d8b75a!important;--bg:#08070a!important}
  body{background:radial-gradient(1000px 520px at 50% -10%,#4a3609aa,transparent),#08070a!important;color:#f6f0e1}
  .next,footer,.pfoot{background:transparent!important}
  main h1:not(.name),h2{font-family:'Cormorant Garamond',serif!important;font-weight:600!important;text-transform:none;color:#f0cf6a!important;text-shadow:0 0 28px rgba(216,183,90,.45)}
  h2{font-size:clamp(32px,5.5vw,68px)!important}
  .btn-solid{background:linear-gradient(135deg,#ffe9a6,#b88a24)!important;color:#1c1503!important}
  .album button,.vlist video,.vlist iframe{border:1px solid rgba(216,183,90,.35)!important;border-radius:22px!important;transition:transform .4s,box-shadow .4s}
  .album button:hover,.vlist video:hover{transform:translateY(-6px);box-shadow:0 26px 50px -30px #d8b75a}
  .taare{position:fixed;inset:0;width:100%;height:100%;z-index:40;pointer-events:none;mix-blend-mode:screen}
  </style>`);

  /* tab me dada ji ki photo (favicon) */
  document.querySelectorAll('link[rel~="icon"]').forEach(l => l.remove());
  document.head.insertAdjacentHTML('beforeend', '<link rel="icon" type="image/png" href="https://res.cloudinary.com/doczpattu/image/upload/c_thumb,g_face,w_128,h_128,z_0.8/r_max/f_png/v1798381489/Elderly_Man_Portrait_Cutout_niexiy.png">');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'taare'; document.body.appendChild(c);
  const x = c.getContext('2d');
  let stars = [];
  const resize = () => {
    c.width = innerWidth; c.height = innerHeight;
    stars = Array.from({ length: 70 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.4 + .3, p: Math.random() * 6 }));
  };
  resize(); addEventListener('resize', resize);
  (function draw(t = 0) {
    x.clearRect(0, 0, c.width, c.height);
    stars.forEach(s => {
      s.y -= s.r * .08; if (s.y < 0) s.y = c.height;
      x.globalAlpha = .2 + .6 * Math.abs(Math.sin(t / 900 + s.p)); x.fillStyle = '#ffe9a6';
      x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill();
    });
    requestAnimationFrame(draw);
  })();
})();
